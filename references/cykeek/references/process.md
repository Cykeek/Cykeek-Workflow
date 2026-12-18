# Process — one sequence, eight gates

**Index** — `§ The eight gates` (the spine) · `§ Receipt` (before any act) · `§ Setup` (the pointer, the manifest, the proof) · `§ Discovery and the write path` (what this session can do) · `§ Inner loops` (the plan ladder, the spec, the four-move loop) · `§ Frame and Triage` (problem framing, decomposition) · `§ Dispatch and build` (mandatory worker split) · `§ Stops` (the show block, the budget, the facts) · `§ Resume and close` (after a break). Read the sections the routing row names, not the file.

This file is the process; the domain files carry the content. Every gate leaves evidence — audit-only in the reply, zero files/records/mutations; other modes in their artifacts. Audit-only skips the write probe but probes subagent capability once and uses read-only workers and an independent reviewer; never claim write proof, cleanup mutation or independent acceptance. The detail lives where it belongs: code gate/ladder/debug in `references/code/code.md`, contracts/research/git in `references/cykeek/references/agents.md`, findings in `references/cykeek/references/review.md`. This file never repeats them.

## The eight gates

| # | Gate | Enters with | Artifact | Signed by | Passes when | Fails to | Cap |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Orient | — | goal, owning knowledge folder, harness/language verdict | agent | `AGENTS.md` read, `HEARTBEAT.md` pending read, preflight passed, `references/INDEX.md` known | STOP | 3 lines |
| 2 | Frame | the goal | ≤15-line Frame in the task ledger (audit-only: reply): verbatim request, kind/flow, observed vs expected, goal, scope/non-goals, constraints, unknowns, acceptance assertions, risk, owning knowledge folder; decomposed parts with cited hub sections, deps, scope, assertion, schema and caps | orchestrator | problem framed and Triage flow named before routing; every request decomposed into ≥1 bounded part | Orient | 15 lines |
| 3 | Route | the Frame | one knowledge folder's hub/sections/deps; Figma proposal or confirmed-source route | agent | `references/INDEX.md` then one folder opened; named sections only; design enters Figma approval before code; unknown technology routes to research card | Frame | 1 hub |
| 4 | Contract | the Frame and route | assertions/owners/reviewer/delegation, cited skill sections, tool gates, dev/log/cleanup, scoped Figma evidence | orchestrator | worker dispatch after subagent probe; ≤3 active, one writer/file; audit-only read-only; unproven operations gated; Figma rows blocked until confirmation | Frame | 40 lines |
| 5 | Slice | the contract | one row built by its assigned worker | one writer | capabilities checked; design approval revalidated; isolated target/logs ready; orchestrator integrates state without building | Contract | 3 rows |
| 6 | Prove | worker outputs | combined artifact, conflicts, independent reviewer verdict ≤8 lines, evidence | independent reviewer | orchestrator combined outputs; reviewer distinct from all builders checks combined artifact/diff against Frame and cited skill sections, retests same assertion; FAIL returns delta to same builder; ≤3 rounds | Contract | 3 rounds |
| 7 | Show | the review PASS or honest UNVERIFIED | curated concise result, bounded cleanup, five-line block, one question | the user | review passed or UNVERIFIED recorded; curation keeps exact paths/commands/hashes/deltas/UNVERIFIED/warnings; cleanup independently checked; language checked | Prove | 5 lines |
| 8 | Close | the approval | released-evidence cleanup verification, worker releases, closed ledger; commit only if asked | orchestrator | cleanup independently verified, counts checked, mirror synced, metrics table, capture handoff checked | never | 3 lines |

Only § Inner loops adds loops. Failure returns to the named gate, one next action. Ordinary gaps may become stated assumptions; canvas/system/design confirmation never does. `references/design/design.md` § Figma approval owns that blocking question and pre-code proof, not a discretionary stop.

**Every-request pipeline.** Every request, including audit-only, setup and trivial one-line work: Frame and decompose → assign cited skill folder/sections and assertions + caps → dispatch workers after the preflight subagent probe (≤3 active, one writer/file) → orchestrator combines outputs and records conflicts → independent reviewer at gate 6 checks against Frame and cited skill references → delta loop if FAIL (same builder, same reviewer, ≤3 rounds) → orchestrator curates the concise answer. No gate skip, inline-by-trivial shortcut, or self-grading. Serial work exists only under exact user sentence `run it serially` and still requires independent review; missing subagents stops.

**Audit-only.** Zero file writes, records, mutations, write probes or cleanup mutations; Frame/evidence/curation stay in the reply. After the subagent probe, read-only workers and the independent reviewer are mandatory; report UNVERIFIED for anything not exercised, never independent acceptance. New/unconfirmed screens and revisions still need shown Figma link/render and exact scoped user confirmation before design code/prototype/scaffold/tokens. Picker, compressed flow and assumptions cannot waive it; caps stop for the blocker, never authorize a bypass.

**The mode** (gate 2, one word) is the flow Frame names, or `build` for a plain artifact request; system work answers use, build, move or audit instead.

**Executable evidence.** Before executable changes, Contract records the isolated development target, run/readiness command, log sink/query, revision/run/correlation identity and cleanup owner/allowlist (`references/cykeek/references/workspace.md` § Runs). Builder and independent reviewer each read fresh correlated success and safe failure logs, investigate unexpected errors, then repeat the same assertion; check redaction, concurrent isolation, real exit codes and preserved protocol stdout. Missing, stale or unreadable logs are UNVERIFIED and block acceptance. Documentation-only work records `runtime: n/a — <reason>`; never invent an app run. `references/infra/infra.md` § Logging owns the schema; `references/cykeek/references/workspace.md` § Runs/Retention/Cleanup owns artifacts.

Reading order: metadata → routing row → named hub sections → named regions; never a folder listing for a known path. Agent-authored replies, questions, progress, plans, workspace prose, reports, handoffs and assignments/outcomes are English-only across sessions, compaction and worker restarts. Preserve quotations, identifiers, paths, raw evidence and requested localization; user/product language is no implicit override. Record and propagate explicit override scope. Check before sending/accepting; reject drift to the same worker before acceptance.

Outcome first; communicate decisions, tradeoffs and blockers only, never routine narration, repeated summaries, log dumps or invented percentages. Multiple phases/statuses/metrics use a compact `Phase | Status | Measured result | Evidence/next action` table in the supporting record; stops retain § Stops' five lines and one question.

## Receipt

Not a gate — a condition on starting one. An **act** is the session's first call, any call that changes state (write, delete, move, install, build, run, deploy, dispatch), a new task inside the session, or resuming after compaction, a returned report or a failure. Reading, searching and planning are not acts, so exploring stays free.

Before an act, one line:

`Rules: AGENTS.md v<n> · <section cited> · owns: <concept> · refuse: <what> · proof: <check>`

Cite the section, do not paraphrase it: a citation naming no section is a table of contents, and a receipt naming one that does not exist is a fail at close. One receipt covers a contiguous run on one area — forty edits to one component are one act, not forty. Refresh it when the area, the file or the goal changes, and after every fail, correction or returned report.

Re-read the whole of `AGENTS.md` — the file, not the card — on the first call of a session, after compaction, when a report returns, after any fail, and whenever a rule you are relying on feels unfamiliar. The card survives a long session; the file is the truth and may have changed since it was read. When the file on disk differs from what the receipt cites, the receipt is stale and the act waits for the read.

## Discovery and the write path

Tool names here are shapes, not availability claims. Resolve the live session catalog; a remembered path or a skill's example is not a callable tool.

1. **Filter the supplied catalog/namespaces.** Match only the task's operations; lazily discover missing schemas with bounded filtered queries/pages before declaring a gap. Catalog discovery is not a service connection probe. Never guess a tool path or invoke an undiscovered name.
2. **Read the exact served schema.** Record callable path, argument names/types/enums, required fields, return shape, permissions and prerequisites. Browser refs, document/file IDs, sessions and working directories come from current evidence, never stale examples.
3. **Probe connection once per needed service.** Choose its cheapest read-only status/list/read, reusing a task read when suitable; no blanket probes, dummy writes or repeated probes per candidate. If no safe probe exists, leave connection unverified. Connection verifies only connection, not another operation.
4. **Gate the operation.** Plans may cite an unverified recipe with explicit schema/capability/permission/prerequisite gates. Check these before execution; previous operation success is not required before its first authorized call. That real call's result plus scoped readback proves the operation. Mutation authorization comes from the task, never from discovery.

**Scope of proof.** Navigation proves the reached target, capture only the returned image actually read back, write only the changed resource read back; status/list or another tool proves none of them. Mark unexercised operations `unverified`, blocked routes `unavailable`; only required gaps block. A partial browser surface permits only exercised cases. Before work dispatch, subagents require one bounded task/return probe and lifecycle proof; verify probe release, never infer resource cleanup. Audit-only skips the write probe, probes subagents once, then runs read-only workers/reviewer.

**Scheduling.** Run independent reads/discoveries concurrently. Serialize dependent calls and shared mutable tabs/files/documents/builds; await producers before consumers, readback before further mutation. Bound concurrency to service rate limits; respect backoff, side effects and one writer/resource. Workers remain capped at three; parallel calls do not grant mutation permission.

**Output discipline.** Use server-side path/region/query/field filters, limits and pagination before local reduction. Extract only needed fields/IDs/counts; retain cited evidence by address, not repeated snapshots/full logs. Resolve pagination/truncation or state partial coverage; never infer completeness from a capped result. Screenshots serve visual assertions, not connection checks. Missing token/cost telemetry means no token savings, cost or 100% efficiency claims; measured calls/lines are not token measurements.

**The tool manifest.** `.cykeek/verify/tools.md` holds one compact recipe per task-relevant tool, not a whole catalog. Setup writes it only after the Frame; ordinary work at Orient. Audit-only keeps all preflight/recipe evidence in its reply: no record writes or write probes, read-only workers/reviewer only after the subagent probe. Reuse recipe mechanics, revalidate current session/resource evidence:

```
tool: <exact served path> · job: <operation> · schema: <source/current signature>
call: <minimal schema-valid arguments; dynamic values obtained from named evidence>
gate: <capability/permission/prerequisites; checked evidence or explicit unresolved block>
scope: <session/service/account/resource identity> · checked: <date>
proof: connection <check/state>; operation verified|unverified|unavailable <call/result + readback>
invalidate: <reconnect/schema/auth/resource/ref changes> · limits: <filter/page/rate/side effects>
```

Every tool-dependent plan/contract row cites its recipe, current gates and intended readback. Planning may remain unproven; execution waits for checked schema/capability/permission/prerequisites, not a fabricated earlier success. First authorized mutation plus readback supplies proof, never a dummy write. PASS/acceptance requires the actual assertion result; a connection check cannot promote operation state. Evidence is scoped, never global across sessions/accounts/resources.

**Reconnect discipline.** Transport failure/reconnect, changed schema/auth/resource or expired refs invalidates affected live evidence; retain historical results as historical only. Rediscover changed schemas, make one cheapest read-only connection probe, reacquire IDs/refs and re-check gates. Probe success restores connection only; operation proof needs its actual result/readback. Unknown mutation outcome requires readback/reconciliation before any retry; never blindly replay unsafe writes. Only a documented safe/idempotent operation may be retried once after reconciliation. Failed probe blocks dependent rows; name repository evidence, a checked alternative or user handoff, never loop.

**Write path.** Reuse the recorded OS-matching path; otherwise discover edit schema, then native fallbacks below. First authorized write/readback proves it; scratch only if no edit tool exists, after setup's Frame. Audit-only defers without writes. Stop at the first successful rung; never invent previous-write proof.

| OS | Rungs |
| --- | --- |
| Windows | the harness edit tool → `Set-Content -LiteralPath` with a single-quoted here-string → `[IO.File]::WriteAllText` (FullLanguage only; a read-only sandbox runs ConstrainedLanguage and rejects it) → `node -e` or `python -c` if already installed → `git apply` of a patch |
| POSIX | the harness edit tool → `cat > file <<'EOF'` with a quoted delimiter → `printf '%s'` → `sed -i` for one line (GNU `-i`, BSD `-i ''`) → `node -e` or `python3 -` if installed → `git apply` |

Confirmed no-effect method failure permits the next rung; unknown write outcome first needs readback/reconciliation, never blind fallback. `access denied`, `EACCES`, `EPERM` or a read-only path stops the list: name the path and ask. Read changed lines back; reported success alone proves nothing. Replace the project's one `Write path:` line inside managed markers after success, never append duplicates. Shell whole-file writes use an exact task-owned temporary path then move, avoiding redirect truncation; do not replace a file for a one-line edit. Quote literal content for the shell: PowerShell single-quoted here-string, POSIX quoted heredoc. Never install a runtime/editor, retry an identical denial or use regex for literal text.

## Setup

**Choices before writes.** Present detected defaults once: `Setup / Refresh / Audit only`, `whole first-party workspace / named paths`, `lowest context / fastest delivery / strongest verification`, `independent heavy scans / run it serially`. Ask unresolved decisions only, not facts already read. Resolve mode/boundary before broad scans/dispatch. Choices never waive proof/security/Figma approval. No records/contracts before the Frame; one orchestrator owns contracts/map integration, delegates scans/writes after the subagent probe (≤3 active, one writer/file), then combines, has an independent reviewer check, and curates. Read-only inspection and non-visual pending contracts may proceed while Figma approval waits; application tokens/theme/components/scaffolds remain blocked. Extract provenance, never invent absent systems.

**Audit-only.** Zero file writes, records, mutations, write probes, installs or source moves. Keep Frame/preflight/coverage/findings/proposals in the reply; after the subagent probe dispatch read-only workers for independent partitions and an independent reviewer, ≤3 active, no records. Report limits and UNVERIFIED, never independent acceptance or exhaustive understanding. Normal setup decomposes and dispatches scan/contract parts to workers after capability proof, one writer per file, one orchestrator (`references/cykeek/references/context.md` § Fork). Explicit `run it serially` authorizes required serial work, never self-grading.

**Whole-boundary inventory, not deep-read everything.** On first setup inspect the agreed canonical root, new/existing or without Git. When Git exists combine tracked/untracked/status with filesystem inventory; Git ignores must not hide first-party configs, hidden paths or nested instructions. Check existing state/manifest/map and local edits first; clean Git is not greenfield. Discover/apply nested instruction boundaries before reading covered source or assigning partitions.

- Inventory names/types across every area; read relevant first-party configs, entries, representative source/tests/docs for stack, ownership and checks. Classify each area `inspected`, `indexed-only`, `excluded — reason` or `blocked — gap`. Inventory reachability never proves content understanding.
- Exclude dependency/generated/vendor/binary/secret contents from deep reads; record safe path/class/reason only, never secret values. Known generated/dependency trees may be summarized by boundary rather than traversed; exclusion is coverage, not inspection. Resolve root/ancestors, reject link/junction/reparse escapes; do not follow symlinks or out-of-scope submodules. Inaccessible or ambiguous boundaries remain blocked.
- Page results or split disjoint bounded path queries until inventory coverage is accounted for. Record limits, cursors/continuations and unread remainder; output caps are not evidence of absence. Whole-boundary coverage requires every partition accounted for and unresolved pagination/truncation absent; partial reports name missing areas.

**The workspace map — `.cykeek/verify/workspace-map.md`, <=40 lines.** Persist after the Frame; audit-only reports it without creating it. Link coverage partitions under existing `verify/` and decision chunks under `context/`, not a new root directory or a raw inventory in boot. Each partition records boundary/instruction scope, inventory method/pages, inspected paths with `path:line` provenance, inspected-input content identity, coverage state/exclusions/unknowns and dependent contract/chunk paths. Content hashes or equivalent observed identity include relevant local/untracked inputs, not only base commit, mtimes or counts; never read excluded contents to hash them. Detailed inventories stay linked on disk (`references/cykeek/references/workspace.md` § The tree); chunks remain <=15 lines. Ordinary work opens only its affected map/chunk.

**The pointer — `.cykeek/state.md`, ten lines.** Orchestrator only, at every gate transition:

```
contract: v3 · 2026-11-28
task: checkout-empty-states
gate: 5 Slice · round 2
ledger: .cykeek/verify/checkout-empty-states.md
proof: capture 390×844 @3 — disabled, 400 ms PASS
next: contract row 4, then prove at 1440
mode: split
updated: 2026-11-28 14:02
```

The ledger keeps the detail; this keeps the address. After a compaction, a returned report or a fail, read it and re-enter at the gate it names — `§ Resume and close`, without a directory listing. With no task yet it is still written: `task: none`, `gate: —`, and `next` names the route the first task should take.

**The manifest — `.cykeek/manifest.md`, twelve lines.** One row per contract file the setup wrote:

```
| File | Role | Lines | Version | Date | Mode |
| --- | --- | --- | --- | --- | --- |
| AGENTS.md | process contract | 214 | v1 | 2026-11-28 | merged |
| DESIGN.md | design system | 268 | v1 | 2026-11-28 | generated |
| HEARTBEAT.md | learning loop | 24 | — | 2026-11-28 | generated |
| .cykeek/components/index.md | component index | 12 | v1 | 2026-11-28 | generated |
```

`merged` means the block sits inside someone else's file; `generated` means the file is entirely ours. The pointer is not a row — it changes at every gate.

**The version.** The card's `Card v1 · <date>` is the contract's version. A promotion inside the markers bumps it; a refresh that changes nothing does not. The manifest carries the number the file holds at that date, so a receipt citing a lower version is stale and the read comes first.

**Refresh.** Compare current inventory/input content identities and instruction scope with map/manifest/sharing block; equal line counts or clean Git cannot establish freshness. Read affected inputs, invalidate dependent chunks/recipes/contracts, update only stale owned sections; preserve user edits/pending work, show conflicts rather than overwrite. Unchanged second refresh produces no contract/map byte diff or timestamp/version churn. Session capability/tool evidence refreshes separately, not as a reason to rewrite stable maps.

**The sharing block — contracts belong in Git, task artifacts stay local.** Setup appends one marked block to the project's `.gitignore`, creating it if absent or replacing a legacy block in place; never edit outside the markers. Explicit exceptions keep `AGENTS.md`, `DESIGN.md` and `HEARTBEAT.md` trackable even after `*.md`; unrelated `README.md`/docs ignore behavior stays unchanged:

```
# >>> cykeek >>>
.cykeek/
!AGENTS.md
!DESIGN.md
!HEARTBEAT.md
# <<< cykeek <<<
```

With Git, refresh removes old positive contract ignores only inside this block; tracked contracts remain tracked. Verify `git check-ignore --no-index -q`: exit 0 for `.cykeek/verify/probe`, exit 1 per contract; other exits fail. `git ls-files -- .cykeek` must be empty. Later/global conflicts or tracked local artifacts block: name rule/path, propose scoped fix, never edit outside markers, force-add or untrack. Without Git, record `sharing: n/a — no Git`; do not initialize Git or invent command success. Create the managed block only in normal setup, never audit-only. Share sanitized contracts only on authorized commit/push.

**The tree — `.cykeek/`, nine entries.** `state.md`, `manifest.md`, `verify/`, `context/`, `research/`, `components/`, `decisions/`, `runs/`, `tmp/`. Everything that is not source lands in one of them, which is why `git status --short` stays clean through a build, a log and six screenshots; `tmp/` is empty at close. `references/cykeek/references/workspace.md` § The tree holds the naming rule, the retention rule and the seven checks that a workspace is clean.

**The architecture audit — a handoff, not a red row.** Inspect relevant source layout, not only configs; normal setup records one finding/line in `.cykeek/verify/architecture.md`, audit-only in its reply: feature logic in an entry file, unrelated features sharing ownership, device access outside `hardware/`, private cross-feature import/cycle, import-time device open. Each finding cites paths/lines, owning feature and surviving check. Setup never moves source. Hand off the blocking bounded extraction to Part 2 under `references/code/code.md` § Changing code: one feature/writer, integrated entry, preserved behaviour, independent baseline/untouched-path proof. Other findings remain later tasks. No findings means `none in inspected scope — <coverage link>`, never global clean/modular from partial reads; refresh re-audits affected inputs.

**The boot, in order.** `AGENTS.md` (240) → `HEARTBEAT.md` status and pending (40) → `.cykeek/state.md` (10) → `.cykeek/context/index.md` (12) → `.cykeek/verify/capability.md` (16) → `references/INDEX.md` when routing → one knowledge folder's hub at its named sections and at most one chunk (`references/cykeek/references/context.md` § Read). Nothing else is opened to be safe; no root/flat reference crawl.

**The proof — nine checks, after the last file is written and before the handoff.** One line each: verdict, measured value, and the command shape that produced it. A red row stops the run; a workspace is not handed over broken.

| # | Check | Reads | Red means |
| --- | --- | --- | --- |
| 1 | markers | exactly one `cykeek:begin` and one `cykeek:end` per contract file, begin first | the file is corrupt; regenerate it |
| 2 | routes | every row's file exists and its `## ` section matches | a dead route; fix the row |
| 3 | caps | contracts 240/300/40; component 60; capability 16; pointer 10; indexes 12; map 40; chunks 15 | generation overshot; partition detail, keep rules |
| 4 | counts | every numeral in prose equals the tree | a false number; recount |
| 5 | capability | <=16 lines, current session/date and scoped checks; one `^Write path:` line; recipes separate connection/operation proof | stale/advertised capability mistaken for execution |
| 6 | pointer, manifest, map | one version/live ledger; coverage/provenance/input identities and limits; current DESIGN/ledger confirmation before design code | resume/coverage/approval unsupported; pending contracts allowed, application writes blocked |
| 7 | idempotent | unchanged inputs give no contract/map byte difference; changed same-size input invalidates dependents | unstable or content-blind refresh |
| 8 | outside the marks | a merged file's text outside the markers is unchanged | the user's text was touched; restore it |
| 9 | sharing | with Git: one managed block, contract ignore exits 1, artifact exit 0, tracked `.cykeek` empty; no Git: reasoned n/a | hidden contract/tracked artifact/conflict, or invented Git proof |

`class: non-visual` marks `DESIGN.md` rows `n/a` with reason. Normal setup writes `.cykeek/verify/workspace.md`, <=20 lines, dated, one verdict/row; include coverage/exclusions/unknowns, tool limits and next route at handoff. Audit-only reports applicable read-only checks/proposals and unperformed write/cleanup checks in its reply, zero files/records/mutations; read-only workers and reviewer run after the subagent probe, never an independent acceptance claim.

## Inner loops

Two loops, and only two; everything else is a step inside a gate. Verification starts from the preflight verdict in `.cykeek/verify/capability.md`: what the render path can do decides how a case is proven.

**Inside Route — the plan ladder.** Every decision runs the same ladder, and the first rung is refusal:

1. Does this serve the stated job, or the agent's taste?
2. Will it be met often enough to earn its cost?
3. Does this project already have a pattern that does it?
4. What is the smallest version that still works?
5. Only now: which tool, property or pattern — in the hub's preferred order.

Answer in one sentence and move. The ladder is cheap; skipping it is what produces a dropdown that animates on hover, a fourth typeface, or a 900-line module nobody asked for.

**Inside Contract — the spec.** Small falsifiable inputs/outputs/counts/invariants. Design-code rows cite fileKey/nodes, reviewed revision/capture, scope, exact user confirmation/date in DESIGN profile/task ledger; proposals/read-only rows may precede it, code dispatch may not. Visual work adds duration/curve/states/width changes at 320/390/768/1024/1440; V-cases ID/stop/measured window/assertion/status. Non-visual checks name commands/doc checks, no fictitious widths. Compress spec to real failure checks, never approval/proof/ownership.

**Inside Prove — the four-move loop.** Act, Changes, Review, Loop. Recursive: each round's output is the next round's input, and the ledger records the rounds. Named once here so no domain file repeats it.

1. **Act** — build the smallest slice the spec names. One artifact, one assertion.
2. **Changes** — read the result against the assertion and name one measured gap: output/invariant, or visual property/instant/window. No named gap means done; do not improve on taste.
3. **Review** — the orchestrator combines worker outputs and records conflicts; then an independent reviewer (never a builder) checks the combined artifact/diff against Frame and cited skill sections, repeats the same assertion and inspects applicable fresh runtime logs. Render domain checks when visual: three motion instants (start, mid, end; transitions 0 / 0.5 / 1), three frozen `?t=N` WebGL frames (`references/motion/references/graphics.md`), three scroll positions per act (`references/motion/references/motion-stack.md`), two measured widths for screens. Non-visual checks quote their actual result; record PASS, measured FAIL or UNVERIFIED, never a render claim from source alone.
4. **Loop** — a real, fixable gap returns to the same builder with the named fix and same assertion; the same reviewer retests. Three rounds on one assertion with no movement is the stop: report the delta, return to Contract, and do not restyle.

Bounds: three rounds/assertion, one assertion per round, two widths per visual round; § Stops' two-round plateau stops earlier. Skill-specific checks ride on this loop — GSAP retimes a timeline position, WebGL re-freezes a frame, a scroll act re-captures its beat. Read-only review repeats assertions on its supplied artifact. Audit-only uses read-only workers/reviewer after the probe and reports bounded findings/evidence plus unperformed checks, zero writes/records/mutations, never independent acceptance.

**When the work compresses.** Every request runs all eight gates and the mandatory pipeline; trivial/one-line/audit-only work uses one part, never skips Frame, dispatch, independent review or curation. Design changes still route through Figma confirmation first. Read-only review/audit: Frame, read-only workers, reviewer, curator; zero writes/records. Research: Frame, read-only research workers, reviewer, curation; evidence only. Multi-session ledger keeps one task. Domain order owns its content; compression never skips approval, source revalidation, reviewer or proof. Pure non-visual work remains unaffected.

## Frame and Triage

Read before Route on every request, including trivial and audit-only work. Gate 2 produces the ≤15-line Frame (task ledger, or reply in audit-only): verbatim request; kind/flow; observed vs expected; goal; scope/non-goals; constraints; unknowns; acceptance assertions; risk; owning knowledge folder; confirmation/blocking question. It then decomposes into independent parts — each names owning knowledge folder, exact cited hub sections and deps, write scope, assertion, output schema and cap; a trivial request uses one part. Flow (Triage) is classified in the same Frame line; one flow per request, and if it spans two, say which runs first and why.

| What they said | The flow | What it ends with |
| --- | --- | --- |
| "I don't know what it should look like" | Prototype | Figma directions, shown link/render, scoped user confirmation |
| "Build X" | Build — gates 4 to 6 | the thing, verified |
| "It feels slow / too much motion" | Subtract — `references/motion/motion.md` § Audit | a findings list, then removals |
| "Does it hold up?" | Break | what broke, with the fix |
| "Is this safe?" or "audit this" | Security — `references/security/security.md` | a verdict per claim, then the coverage statement |
| "The codebase is a mess" | Untangle | a decision log, then one structural pass |
| "Where should motion go?" | Hunt — `references/motion/motion.md` § Audit | a proposal list, no code |
| "Which library?" | Pick — `references/design/references/platform.md` § Libraries | one dependency and the reason |
| "How do they do X?" | Research — `references/cykeek/references/agents.md` § Research card | a nine-slot card, then an integration plan |
| "You keep getting this wrong" | Capture | a rule, or better, a check |

**Prototype — Figma first when the look is open.** Run `references/design/design.md` § Gate and § Figma approval. Use supplied/existing link, else ask canvas link; no silent file creation. Inspect/reuse its system, question absent/conflicting primitives. Scope one high-leverage piece; prepare directions IN Figma (default 3, ≤5, genuinely different axes, shared job/action/states; scroll work adds its score). Show link/render and Variant/Axis/When it wins/Cost; iterate there until explicit user satisfaction/confirmation of exact revision/scope. No HTML/React variant, scaffold, app tokens or code picker before that evidence is persisted/revalidated. Only afterward, if interaction proof still needs code, a scoped isolated prototype may copy `references/design/assets/picker.html` verbatim: full-size realistic surroundings, instant switching, render/interaction/console checks. Picker choice never approves an unconfirmed design revision; return such changes to Figma. Promote only confirmed scope; remove task-owned prototype after acceptance under cleanup rules.

**Break — when the question is durability.** Feed the component data it was not designed for, behind a "Demo data / Worst case" toggle: the longest plausible name, an unbreakable email, a one-letter name, an empty list, five thousand rows, zero, a negative, a long label, non-Latin text, emoji, numbers with many digits. Report every break with its fix; do not fix silently — the list is the deliverable.

**Untangle — when the code is the problem.** One question drives the whole pass: **should these pieces change together?** Everything wrong is one of three shapes, plus special cases. **Hidden links** — must change together, and the code does not say so: copied logic, a module reading a global set elsewhere, one feature split across folders by layer, an order callers must know. **Needless links** — tied, but they change for different reasons: callers reaching into internals, stable code importing volatile code, a general function with a parameter only one caller understands, a shallow module. **Surplus** — no reason of its own: pass-through wrappers, config for things that never vary, dead code. **Special cases** — an `if` for one value, a parameter for one caller, a swallowed exception, a retry or sleep, a disabled test; each is a requirement the design never accounted for, and together they say what the system needs to be. List every problem and change nothing. Then design from first principles and look for the one fix behind several problems — it usually looks nothing like them. Write the decision log: fix above the problems it solves. Fix the list, not the special cases one by one. Commented-out code and tests are opt-in parts of the pass, and tests go last because they are the safety net.

**Capture — when the lesson is about us.** Corrections are the only reliable source of taste. Find them all, not just the spoken ones: an explicit correction, a silent edit to a value I wrote, a repeated nudge (record where it landed, not the steps), a revert or a rejected variant, a confirmed non-obvious choice. When the failure is in the session rather than in a value, read the transcript on disk and quote the line where it went wrong — never reconstruct it from memory, because a guessed cause becomes a wrong rule. Then filter: would a fresh agent make this mistake on a *different* component? If no, skip it. If a rule already covers it, tighten that rule to a number or a never instead of adding a duplicate. If a violation can be found by matching code, propose a check — a lint rule, a banned token, a test — because a check runs every session and a sentence in a long file gets skipped. Never invent a why: mark it *inferred* and ask. Propose the rules, write only what is approved, and write for an agent who was not here — name the component class, the token, the value.

## Dispatch and build

**Worker dispatch is mandatory for every request, sized to the problem.** After the preflight subagent probe, parts leave to workers: independent rows together, ≤3 active workers and ≤3 rows/batch, one writer/file; reuse idle workers. Orchestrator never builds or grades; it owns Frame/decomposition, routing, contracts, combine, reviewer dispatch, acceptance, cleanup dispatch and final curation. Setup parts (reads, scans, contract writes, checks) dispatch to workers with one contract writer; heavy independent scan partitions split without exceeding ≤3 active (`references/cykeek/references/context.md` § Fork). Audit-only dispatches read-only workers and independent reviewer after the probe, zero writes/records/mutations; no write probe. Inline is only the explicit `run it serially` fallback, recorded in capability/HEARTBEAT/ledger, never a triviality exception; reviewer remains independent. Builders never grade, including serial builds; missing independent review blocks acceptance. Missing subagent capability stops dispatch.

A worker gets contract/rows/card/language scope, dev/log identity/query/artifact context, never session history. Design-code dispatch/resume first revalidates and carries the DESIGN profile/task-ledger approval identity; record source drift, invalidate affected scope and block code until Figma reconfirmation. Proposal/read-only rows may proceed. One English outcome/round: state/counts/deltas/blocker; return language drift, otherwise delta/retest only. Independent assertion then `references/cykeek/references/review.md`; orchestrator alone writes ledger/authorized local commits. Keep workers until task approval, distinct from design confirmation.

**While building.** One artifact/assertion; design code only within revalidated confirmed scope. A requested visual revision returns to Figma before code; unchanged confirmed restoration reuses evidence. Project tokens/components/patterns first; new abstraction earns third use. No dependency/lockfile/config edits outside scope. Keep runnable at stops, independent slices only, one writer/artifact.

**Cleanup dispatch is automatic.** After writer/reader workers finish, assign an available worker bounded cleanup; after acceptance releases evidence, assign it again. Supply root, baseline/inventory allowlist, required run/workspace dependencies, source/config/tests/assets/fixtures, active processes/readers and retained reasons/release conditions (`references/cykeek/references/workspace.md` § Cleanup). Exact task-owned disposables only: no broad deletion or link/junction escape; unknown ownership stays and is reported. Pending approval, unresolved failures, supplied originals and REA dependencies remain protected. A different read-only verifier checks exact paths/bytes, links, diff and relevant smoke check; the deletion worker never grades itself. Audit-only writes/deletes nothing: read-only cleanup audit and independent verification report zero mutations and limits. Incomplete cleanup blocks close.

## Workflows

Read when several steps run as one chain — a setup, a pre-commit, a release. The unit is the contract (`references/cykeek/references/agents.md` § Contract), not a YAML file.

| Field | Holds |
| --- | --- |
| step | one owner, one artifact, one assertion — a step with no assertion is a note |
| input | the artifact the previous step wrote, by path |
| when | a condition on data, never on hope; an unmet condition is a recorded skip, not a silent pass |
| on failure | stop the chain, not just the step; a retry needs a different mechanism |

- Twenty steps is the ceiling; a longer chain is two chains.
- Run each step alone once before chaining — a failure inside a chain is two failures at once.
- Every step returns its artifact/result; the orchestrator alone writes its ledger line and advances the chain's state.
- A chain that loses an artifact between steps is broken even when every step passed.

## Stops

Five lines, nothing else, at every stop:

```
State:   built, awaiting your call
Changed: src/settings/SaveBar.tsx:12-40 — save disables while the request is in flight
Proof:   pnpm test settings → 4 passed; capture 390×844 @3 — disabled for the 400 ms round trip
Next:    focus ring, then the empty state
Ask:     ship this, or change the copy first?
```

One question per stop, never two. `Changed:` names the file and the lines. `Proof:` is a command and its output, never an adjective. Silence is not an answer. These are the same facts as gate 8 Close, addressed to a person instead of the next session.

**What sends it back.** Prove fails → loop → still fails after three rounds → Contract. Rejected Frame → Orient; rejected result → named gate. Design revision/source drift → Route/Figma approval, affected code blocked. Repeated row failure → split. Ordinary safe missing fact → recorded assumption; canvas/system/approval never assumed. Design confirmation and task APPROVED/SHIPPED are separate, neither authorizes commit/push.

**The budget — when to stop.**

| Cap | Count |
| --- | --- |
| rounds per assertion | 3 |
| attempts per gate | 2 |
| third attempt at one row | stop |
| questions per stop | 1 |
| research queries | 5 |
| corrections before a rule is captured | 3 |

Hitting a cap is not permission to continue: it is a stop with the blocker named. Two rounds with no measurable delta is that stop, earlier.

**What counts as a fact.** A file you read, a command you ran and quoted, a version in a lockfile. An API, a signature or a platform behaviour from memory is not a fact: read it, card it (`references/cykeek/references/agents.md` § Research card), or mark it `UNVERIFIED`. "Should work" is never a status. When the question is "is it done?", run the command and quote its output — or say UNVERIFIED.

**Red flags.** Four thoughts mean a gate was skipped: "it's simple", "let me look first", "the reference is overkill", "I'll just do this one thing".

## Resume and close

After compaction/restart/report/failure/correction: re-read AGENTS/card/language scope and ledger, re-enter gate, refresh receipt, propagate scope/check language. Revalidate task tool schemas/gates/session/resource and affected map inputs; historical IDs/refs are not live proof. Before design code revalidate DESIGN/ledger confirmation against current scoped Figma source/system; drift blocks affected writes. REA recovery preserves partial records/cleanup ownership (`references/rea/references/rea-evidence.md`); timeout/cancel proves neither completion nor cleanup. Audit-only resumes with reply evidence, read-only workers/reviewer after probe, zero writes/records/mutations; never writes recovery records.

Close requires separately verified read-only post-acceptance cleanup: every retained artifact has a reason/release condition, removed links are marked pruned, unknown ownership is reported, incomplete cleanup blocks close. Then release workers and persist the orchestrator-owned ledger so the next session resumes the same cases. Three lines: outcome, proof, open item/next route. On a branch, offer merge locally, push/open a PR, or keep as-is and wait; discard only when asked. Otherwise leave changes uncommitted unless requested; authorized local commits follow `references/cykeek/references/agents.md` § Git, publication needs separate permission. After acceptance the evolution handoff runs per `references/cykeek/references/evolution.md` § Capture: 0-3 lessons, each a HEARTBEAT row plus its redacted inbox card; audit-only captures nothing; shared-KB promotion is PR-only after an independent gate-6 PASS and a human merge. Lasting corrections go through `§ Frame and Triage` Capture.

<!-- source: obra/superpowers (MIT) — using-superpowers, brainstorming, writing-plans, subagent-driven-development, executing-plans, test-driven-development, verification-before-completion, finishing-a-development-branch; animate, choreograph, gestures, emil-design-eng, apple-design, iart-ai/webgl-animation-skills (MIT) — the Act/Changes/Review/Loop verify cycle; ask-emil, prototype, PICKER, untangle-codebase, break-ui, learn-taste — the triage flows; live scoped recipes, safe discovery/scheduling, workspace coverage/onboarding/refresh and write path: original Cykeek policy from SKILL.md preflight/Part 1 and the user contract -->
