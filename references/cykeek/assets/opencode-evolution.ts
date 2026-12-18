import { Plugin } from "@opencode/plugin"
import { spawn } from "node:child_process"
import { createHash } from "node:crypto"
import { promises as fs } from "node:fs"
import * as os from "node:os"
import * as path from "node:path"

type Json = Record<string, unknown>

type EvolutionConfig = {
  autoCapture: boolean
  autoPR: boolean
  repo?: string
  maxCards: number
  model?: string
}

type Card = {
  schema: 1
  id: string
  fingerprint: string
  created: string
  kind: "rule" | "mechanism" | "trap" | "route" | "eval-gap"
  target: { knowledge: string; hub: string; section: string }
  claim: string
  failure: string
  authority: "user" | "session" | "reproduced"
  sessions: string[]
  evidence: Array<{ kind: "line" | "command" | "log" | "reply" | "render"; ref: string; quote?: string }>
  scope: { version: string; ttl_days: number }
  proposal: { anchor: string; markdown: string; eval: { prompt: string; assertions: string[] } }
  status: "proposed"
  redactions: string[]
}

const ROOT = path.join(os.homedir(), ".cykeek", "evolution")
const CONFIG = path.join(ROOT, "config.json")
const INBOX = path.join(ROOT, "inbox")
const PENDING = path.join(ROOT, "pending")
const CONTEXT_LIMIT = 12_000
const SEEN_LIMIT = 200
const COOLDOWN_MS = 30_000

const KINDS = ["rule", "mechanism", "trap", "route", "eval-gap"] as const
const EVIDENCE_KINDS = ["line", "command", "log", "reply", "render"] as const
const AUTHORITIES = ["user", "session", "reproduced"] as const

const SECRETS: Array<[RegExp, string]> = [
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z ]*PRIVATE KEY-----/g, "[redacted private key]"],
  [/\b(?:sk|rk|pk)-[A-Za-z0-9_-]{16,}\b/g, "[redacted key]"],
  [/\bgh[pousr]_[A-Za-z0-9]{20,}\b/g, "[redacted token]"],
  [/\bgithub_pat_[A-Za-z0-9_]{20,}\b/g, "[redacted token]"],
  [/\bAKIA[0-9A-Z]{16}\b/g, "[redacted key]"],
  [/\bxox[abprs]-[A-Za-z0-9-]{10,}\b/g, "[redacted token]"],
  [/\bBearer\s+[A-Za-z0-9._~+\/-]{12,}=*/gi, "Bearer [redacted]"],
  [/\b(api[_-]?key|token|secret|password|passwd|authorization)\b(\s*[:=]\s*)["']?[^\s"',;]{8,}/gi, "$1$2[redacted]"],
]

function isRecord(value: unknown): value is Json {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function redact(value: string): string {
  return SECRETS.reduce((text, [pattern, replacement]) => text.replace(pattern, replacement), value)
}

function text(value: unknown, max: number, field: string, redactions: string[]): string | undefined {
  if (typeof value !== "string") return undefined
  const trimmed = value.trim()
  if (!trimmed) return undefined
  const clean = redact(trimmed)
  if (clean !== trimmed) redactions.push(field)
  return clean.slice(0, max)
}

function strings(value: unknown, count: number, max: number, field: string, redactions: string[]): string[] {
  if (!Array.isArray(value)) return []
  const out: string[] = []
  value.slice(0, count).forEach((item, index) => {
    const clean = text(item, max, `${field}[${index}]`, redactions)
    if (clean) out.push(clean)
  })
  return out
}

function pick<T extends string>(value: unknown, allowed: readonly T[], fallback?: T): T | undefined {
  return typeof value === "string" && (allowed as readonly string[]).includes(value) ? (value as T) : fallback
}

function digest(...parts: string[]): string {
  return createHash("sha256").update(parts.join("\n")).digest("hex")
}

function sessionHash(sessionID: string): string {
  return digest(sessionID).slice(0, 12)
}

function normalizeField(value: string): string {
  return value.normalize("NFKC").toLowerCase().replace(/\s+/g, " ").trim().replace(/[.;:]+$/, "")
}

function fingerprintOf(kind: string, knowledge: string, section: string, claim: string): string {
  return digest(`${normalizeField(kind)}|${normalizeField(knowledge)}#${normalizeField(section)}|${normalizeField(claim)}`)
}

function slug(value: string): string {
  return value.normalize("NFKC").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48) || "lesson"
}

function iso(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString()
}

function normalizeSessions(value: unknown, current: string): string[] {
  const out = new Set<string>()
  if (Array.isArray(value)) {
    for (const item of value) {
      if (typeof item === "string" && /^[0-9a-f]{12}$/.test(item)) out.add(item)
    }
  }
  out.add(current)
  return [...out].slice(0, 20)
}

async function readConfig(): Promise<EvolutionConfig | undefined> {
  let raw: unknown
  try {
    raw = JSON.parse(await fs.readFile(CONFIG, "utf8"))
  } catch {
    return undefined
  }
  if (!isRecord(raw) || raw.enabled !== true) return undefined
  const size = typeof raw.maxCards === "number" && Number.isFinite(raw.maxCards) ? Math.trunc(raw.maxCards) : 3
  const repo = typeof raw.repo === "string" && raw.repo.trim() ? raw.repo.trim().slice(0, 500) : undefined
  const model = typeof raw.model === "string" && raw.model.trim() ? raw.model.trim().slice(0, 200) : undefined
  return {
    autoCapture: raw.autoCapture !== false,
    autoPR: raw.autoPR === true,
    repo,
    maxCards: Math.min(3, Math.max(1, size)),
    model,
  }
}

async function newestLedger(directory: string): Promise<string | undefined> {
  const root = path.join(directory, ".cykeek", "verify")
  let entries
  try {
    entries = await fs.readdir(root, { withFileTypes: true })
  } catch {
    return undefined
  }
  const files = entries.filter((entry) => entry.isFile() && entry.name.endsWith(".md")).map((entry) => path.join(root, entry.name))
  const ranked = await Promise.all(files.map(async (file) => ({ file, time: (await fs.stat(file)).mtimeMs })))
  ranked.sort((left, right) => right.time - left.time)
  const newest = ranked[0]
  if (!newest) return undefined
  try {
    return await fs.readFile(newest.file, "utf8")
  } catch {
    return undefined
  }
}

function ledgerEligible(ledger: string): boolean {
  return /\bstate:\s*(ACCEPTED|APPROVED|SHIPPED)\b/.test(ledger) && !/\bmode:\s*audit\b/.test(ledger)
}

function eventInfo(event: unknown): { sessionID?: string; key?: string; child: boolean } {
  const root = isRecord(event) ? event : {}
  const properties = isRecord(root.properties) ? root.properties : {}
  const session = isRecord(properties.session) ? properties.session : {}
  const sessionID = typeof properties.sessionID === "string" ? properties.sessionID : typeof root.sessionID === "string" ? root.sessionID : undefined
  const message = typeof properties.messageID === "string" ? properties.messageID : typeof properties.id === "string" ? properties.id : typeof root.id === "string" ? root.id : undefined
  const parent = properties.parentID ?? properties.parentId ?? session.parentID ?? root.parentID
  const child = Boolean(parent) || properties.child === true || properties.subagent === true
  return { sessionID, key: sessionID && message ? `${sessionID}:${message}` : undefined, child }
}

function promptFor(transcript: string, maxCards: number): string {
  return [
    "Extract durable engineering lessons from the finished session below.",
    `Return only JSON: {"cards": [...]} with 0 to ${maxCards} cards. No prose, no markdown.`,
    'Each card: {"schema": 1, "id": "ev-yyyymmdd-slug", "kind": "rule" | "mechanism" | "trap" | "route" | "eval-gap", "target": {"knowledge": string, "hub": string, "section": string}, "claim": string, "failure": string, "authority": "user" | "session" | "reproduced", "sessions": string[], "evidence": [{"kind": "line" | "command" | "log" | "reply" | "render", "ref": string, "quote": string}], "scope": {"version": string, "ttl_days": number}, "proposal": {"anchor": string, "markdown": string, "eval": {"prompt": string, "assertions": string[]}}}.',
    "One lesson per card. Omit secrets, personal data, absolute private paths and raw transcripts. Return an empty list when nothing is durable.",
    "Session transcript:",
    transcript,
  ].join("\n")
}

function normalizeEvidence(value: unknown, redactions: string[]): Card["evidence"] {
  if (!Array.isArray(value)) return []
  const out: Card["evidence"] = []
  value.slice(0, 8).forEach((entry, index) => {
    if (!isRecord(entry)) return
    const kind = pick(entry.kind, EVIDENCE_KINDS)
    const ref = text(entry.ref, 400, `evidence[${index}].ref`, redactions)
    if (!kind || !ref) return
    const quote = text(entry.quote, 400, `evidence[${index}].quote`, redactions)
    out.push({ kind, ref, ...(quote ? { quote } : {}) })
  })
  return out
}

function normalizeProposal(value: unknown, redactions: string[]): Card["proposal"] | undefined {
  if (!isRecord(value)) return undefined
  const anchor = text(value.anchor, 300, "proposal.anchor", redactions)
  const markdown = text(value.markdown, 2000, "proposal.markdown", redactions)
  const evalValue = isRecord(value.eval) ? value.eval : undefined
  const prompt = evalValue ? text(evalValue.prompt, 1000, "proposal.eval.prompt", redactions) : undefined
  const assertions = evalValue ? strings(evalValue.assertions, 12, 300, "proposal.eval.assertions", redactions) : []
  if (!anchor || !markdown || !prompt || !assertions.length) return undefined
  return { anchor, markdown, eval: { prompt, assertions } }
}

function normalizeCard(value: unknown, currentSession: string): Card | undefined {
  if (!isRecord(value)) return undefined
  const redactions: string[] = []
  const kind = pick(value.kind, KINDS)
  const target = isRecord(value.target) ? value.target : undefined
  const knowledge = target ? text(target.knowledge, 60, "target.knowledge", redactions) : undefined
  const hub = target ? text(target.hub, 200, "target.hub", redactions) : undefined
  const section = target ? text(target.section, 120, "target.section", redactions) : undefined
  const claim = text(value.claim, 600, "claim", redactions)
  const failure = text(value.failure, 600, "failure", redactions)
  const evidence = normalizeEvidence(value.evidence, redactions)
  const proposal = normalizeProposal(value.proposal, redactions)
  if (!kind || !knowledge || !hub || !section || !claim || !failure || !evidence.length || !proposal) return undefined
  const fingerprint = fingerprintOf(kind, knowledge, section, claim)
  const now = new Date()
  const stamp = `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, "0")}${String(now.getUTCDate()).padStart(2, "0")}`
  const givenID = typeof value.id === "string" && /^ev-\d{8}-[a-z0-9-]{1,60}$/.test(value.id) ? value.id : undefined
  const scopeValue = isRecord(value.scope) ? value.scope : {}
  const version = text(scopeValue.version, 100, "scope.version", redactions) ?? "any"
  const ttl = typeof scopeValue.ttl_days === "number" && Number.isFinite(scopeValue.ttl_days) ? Math.min(3650, Math.max(1, Math.trunc(scopeValue.ttl_days))) : 180
  return {
    schema: 1,
    id: givenID ?? `ev-${stamp}-${slug(claim)}`,
    fingerprint,
    created: iso(value.created) ?? now.toISOString(),
    kind,
    target: { knowledge, hub, section },
    claim,
    failure,
    authority: pick(value.authority, AUTHORITIES, "session") as Card["authority"],
    sessions: normalizeSessions(value.sessions, sessionHash(currentSession)),
    evidence,
    scope: { version, ttl_days: ttl },
    proposal,
    status: "proposed",
    redactions,
  }
}

function parseCards(reply: string, maxCards: number, sessionID: string): Card[] {
  const trimmed = reply.trim().replace(/^```(?:json)?/i, "").replace(/```$/, "").trim()
  const candidates = [trimmed]
  const objectStart = trimmed.indexOf("{")
  const objectEnd = trimmed.lastIndexOf("}")
  if (objectStart >= 0 && objectEnd > objectStart) candidates.push(trimmed.slice(objectStart, objectEnd + 1))
  const arrayStart = trimmed.indexOf("[")
  const arrayEnd = trimmed.lastIndexOf("]")
  if (arrayStart >= 0 && arrayEnd > arrayStart) candidates.push(trimmed.slice(arrayStart, arrayEnd + 1))
  let parsed: unknown
  for (const candidate of candidates) {
    try {
      parsed = JSON.parse(candidate)
      break
    } catch {}
  }
  const values = Array.isArray(parsed) ? parsed : isRecord(parsed) && Array.isArray(parsed.cards) ? parsed.cards : []
  const cards: Card[] = []
  const fingerprints = new Set<string>()
  for (const value of values) {
    const card = normalizeCard(value, sessionID)
    if (!card || fingerprints.has(card.fingerprint)) continue
    fingerprints.add(card.fingerprint)
    cards.push(card)
    if (cards.length >= maxCards) break
  }
  return cards
}

async function findCard(fingerprint: string): Promise<Card | undefined> {
  let names: string[]
  try {
    names = await fs.readdir(INBOX)
  } catch {
    return undefined
  }
  for (const name of names) {
    if (!name.endsWith(".json")) continue
    try {
      const value: unknown = JSON.parse(await fs.readFile(path.join(INBOX, name), "utf8"))
      if (isRecord(value) && value.fingerprint === fingerprint) return value as Card
    } catch {}
  }
  return undefined
}

function mergeCard(existing: Card, incoming: Card): Card {
  const created = existing.created <= incoming.created ? existing.created : incoming.created
  const sessions = [...new Set([...existing.sessions, ...incoming.sessions])].slice(0, 20)
  const seen = new Set(existing.evidence.map((item) => `${item.kind}:${item.ref}`))
  const evidence = [...existing.evidence, ...incoming.evidence.filter((item) => !seen.has(`${item.kind}:${item.ref}`))].slice(0, 12)
  const redactions = [...new Set([...existing.redactions, ...incoming.redactions])]
  return { ...existing, created, sessions, evidence, redactions }
}

async function writeCard(card: Card): Promise<number> {
  await fs.mkdir(INBOX, { recursive: true })
  const lock = path.join(INBOX, `${card.fingerprint}.lock`)
  let handle
  try {
    handle = await fs.open(lock, "wx")
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "EEXIST") return 0
    throw error
  }
  try {
    const existing = await findCard(card.fingerprint)
    const merged = existing ? mergeCard(existing, card) : card
    const target = path.join(INBOX, `${merged.fingerprint}.json`)
    const temp = path.join(INBOX, `${merged.id}.${process.pid}.${Date.now()}.tmp`)
    await fs.writeFile(temp, `${JSON.stringify(merged, null, 2)}\n`, "utf8")
    try {
      await fs.rename(temp, target)
    } catch (error) {
      const code = (error as NodeJS.ErrnoException).code
      if (code !== "EEXIST" && code !== "EPERM" && code !== "EACCES") throw error
      await fs.rm(target, { force: true })
      await fs.rename(temp, target)
    }
    return 1
  } finally {
    await handle.close().catch(() => {})
    await fs.unlink(lock).catch(() => {})
  }
}

async function writePending(key: string, reason: string): Promise<void> {
  await fs.mkdir(PENDING, { recursive: true })
  const file = path.join(PENDING, `${digest(key, reason).slice(0, 16)}.json`)
  try {
    const handle = await fs.open(file, "wx")
    try {
      await handle.writeFile(`${JSON.stringify({ key, reason, at: new Date().toISOString(), retries: 1 })}\n`, "utf8")
    } finally {
      await handle.close()
    }
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error
  }
}

function modelRef(value: string): { providerID: string; id: string } | undefined {
  const index = value.indexOf("/")
  if (index <= 0 || index >= value.length - 1) return undefined
  return { providerID: value.slice(0, index), id: value.slice(index + 1) }
}

function startPR(repo: string): void {
  const script = path.join(repo, "references", "cykeek", "assets", "evolve.cjs")
  void fs.access(script).then(
    () => {
      try {
        const child = spawn(process.execPath, [script, "pr", "--auto", "--execute"], {
          cwd: repo,
          detached: true,
          stdio: "ignore",
          windowsHide: true,
        })
        child.once("error", () => void writePending(`pr:${repo}`, "spawn").catch(() => {}))
        child.once("exit", (code, signal) => {
          if (code === 0 || (code === null && !signal)) return
          void writePending(`pr:${repo}`, "pr-exit").catch(() => {})
        })
        child.unref()
      } catch {
        void writePending(`pr:${repo}`, "spawn").catch(() => {})
      }
    },
    () => writePending(`pr:${repo}`, "missing-evolve"),
  ).catch(() => {})
}

export default Plugin.define({
  id: "cykeek.evolution",
  async setup(ctx) {
    const config = await readConfig()
    if (!config?.autoCapture) return
    const controller = new AbortController()
    const seen = new Map<string, true>()
    const cooldown = new Map<string, number>()
    const active = new Set<string>()

    const remember = (key: string): void => {
      seen.set(key, true)
      while (seen.size > SEEN_LIMIT) {
        const oldest = seen.keys().next().value
        if (oldest === undefined) break
        seen.delete(oldest)
      }
    }

    const handle = async (event: unknown): Promise<void> => {
      const info = eventInfo(event)
      if (!info.sessionID || info.child) return
      if ((cooldown.get(info.sessionID) ?? 0) > Date.now() || active.has(info.sessionID)) return
      if (info.key) {
        if (seen.has(info.key)) return
        remember(info.key)
      }
      const ledger = await newestLedger(ctx.location.directory)
      if (!ledger || !ledgerEligible(ledger)) return
      let transcript: string
      try {
        const messages = await ctx.session.context({ sessionID: info.sessionID })
        transcript = redact(JSON.stringify(messages)).slice(-CONTEXT_LIMIT)
      } catch {
        await writePending(info.sessionID, "context").catch(() => {})
        return
      }
      if (!transcript.trim()) return
      active.add(info.sessionID)
      try {
        const model = config.model ? modelRef(config.model) : undefined
        const input = { sessionID: info.sessionID, prompt: promptFor(transcript, config.maxCards), ...(model ? { model } : {}) }
        const generated = await ctx.session.generate(input as Parameters<typeof ctx.session.generate>[0])
        const cards = parseCards(String(generated?.text ?? ""), config.maxCards, info.sessionID)
        let written = 0
        for (const card of cards) written += await writeCard(card)
        if (written && config.autoPR && config.repo) startPR(config.repo)
      } catch {
        await writePending(info.sessionID, "capture").catch(() => {})
      } finally {
        active.delete(info.sessionID)
        cooldown.set(info.sessionID, Date.now() + COOLDOWN_MS)
      }
    }

    void (async () => {
      try {
        for await (const event of ctx.event.subscribe({ types: ["session.idle"], signal: controller.signal })) {
          if (controller.signal.aborted) break
          try {
            await handle(event)
          } catch {}
        }
      } catch {}
    })()

    return () => controller.abort()
  },
})
