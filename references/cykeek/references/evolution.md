# Evolution — how the skill learns from sessions

**Index** — The rule · Layers · Capture · The card · Thresholds · Promotion · Adapter · Retention and rollback · Never. Read the sections the routing row names, not the file.

A lesson moves one way: session evidence → project row and portable card → reviewed PR → shared `references/`. It never moves backwards, never skips a layer, and never lands in shared knowledge without a human merge.

## The rule

- Capture is automatic; promotion is deliberate. A contract that rewrites itself silently rots within a week (`SKILL.md` § HEARTBEAT.md).
- Capture writes only `HEARTBEAT.md` § Pending and the inbox. Promotion writes shared knowledge, and only through § Promotion.
- A card is a claim plus the failure that proves it. A preference with no failure is not a lesson; leave it in the conversation.

## Layers

| Layer | Lives | Cap | Read by |
| --- | --- | --- | --- |
| project | `HEARTBEAT.md` § Pending | 40-line file, 20 rows | the next session in this project |
| portable | `~/.cykeek/evolution/inbox/<fingerprint>.json` | one card per file | any project, any machine |
| shared | `references/<knowledge>/<knowledge>.md` | 300 lines per hub | every session, after a human merges the PR |

- The HEARTBEAT row keeps the SKILL's columns (`# | Date | Type | Rule | Target | Evidence`) and cites the card id in `Evidence`; the card holds the detail, the row stays one line.
- At 20 Pending rows, the oldest is pruned into `.cykeek/decisions/<date>-heartbeat.md` with its evidence line intact; the file never grows past its cap and nothing is deleted silently.
- The portable card is redacted: no absolute project path, repo name, hostname, secret or user identity. `evidence[].ref` is a relative path, an indexed run path or a public URL.
- Shared `references/<knowledge>/` changes only through a reviewed PR (§ Promotion). No session, plugin, hook or runner edits a hub directly.
- Audit-only captures nothing: no HEARTBEAT row, no card, no inbox write. Its evidence stays in the reply.

## Capture

Write a row and a card only when one is true:

- the task reached `ACCEPTED` or later and the lesson would change another build;
- the user corrected a value or shape, or said "remember this".

The five signals (`SKILL.md` § HEARTBEAT.md): an explicit correction, a silent edit to a value the agent wrote, a repeated nudge (record where it landed, not the steps), a revert or rejected variant, a confirmed non-obvious choice. The spoken one is the minority.

- One lesson per failure: one claim, one failure, one card. Three lessons from one session are three cards, never one blob.
- Filter first: would a fresh agent make this mistake on a different component? No → skip. Already covered by a rule → tighten that rule (`kind: rule` or `trap`) instead of adding a duplicate.
- Prefer a check to a sentence: when the violation is matchable, the card is `eval-gap` and `proposal.eval` carries the assertion.
- Never capture: narrative or session history, one-off values (a path, port, name or date that belongs to this task), secrets or PII, raw transcripts, transient task state, or anything about installed skills.
- Evidence is a pointer plus at most one redacted line: `path:line`, an indexed run log with its query, a capture with its measured window, or the user's quoted words.
- Capture runs after the independent reviewer accepts the task; never before acceptance, never from audit-only work.

## The card

Schema v1, JSON, one object per file, keys in this order:

```json
{
  "schema": 1,
  "id": "ev-20261218-raw-px-gap",
  "fingerprint": "<sha256 hex>",
  "created": "2026-12-18T14:02:00Z",
  "kind": "trap",
  "target": { "knowledge": "gpui", "hub": "references/gpui/gpui.md", "section": "Tokens" },
  "claim": "A gap is a token, never a raw px.",
  "failure": "A 12px gap shipped where the token was 8px.",
  "authority": "session",
  "sessions": ["a1b2c3d4e5f6"],
  "evidence": [{ "kind": "line", "ref": "src/app.rs:118", "quote": "gap(px(12.))" }],
  "scope": { "version": "any", "ttl_days": 365 },
  "proposal": {
    "anchor": "## Tokens > ### Spacing",
    "markdown": "- A gap is a token, never a raw px.",
    "eval": { "prompt": "Review a layout using a 12px gap.", "assertions": ["Names the spacing token"] }
  },
  "status": "proposed",
  "redactions": []
}
```

- `schema` is `1`; bump it only when a consumer must change with it.
- `id` = `ev-<yyyymmdd>-<slug>`, the human handle used in tables and PR titles; it is never the dedupe key.
- `fingerprint` = hex sha256 of `kind + "|" + knowledge + "#" + section + "|" + claim`, each field NFKC-normalized, lowercased, whitespace collapsed, trimmed, trailing `.;:` removed. The hub path is excluded so a restructure does not fork one lesson into two.
- Same fingerprint = same lesson: merge (append a distinct session hash, add evidence, keep the earliest `created`), never write a second card.
- `kind` is `rule` (changes a decision), `mechanism` (a command, version, key or API), `trap` (symptom → fix), `route` (depth that matters only when installed) or `eval-gap` (a missing check).
- `target` names one knowledge folder, its hub and one existing section; with no matching section, `proposal.anchor` names where the lines would go and promotion adds the section.
- `authority` is `user` (the user said it), `session` (inferred from an accepted task) or `reproduced` (a fresh witness re-ran the failure).
- `sessions` holds one short hash per distinct accepted session, first 12 hex of the session id's sha256; one session contributes one entry, never two by rewriting its id.
- `evidence[].kind` is `line` (path:line), `command` (exact command and exit code), `log` (indexed run path and query), `reply` (redacted user words) or `render` (capture path and measured window). At least one entry; `quote` is at most one redacted line.
- `scope.version` is the dependency or platform version checked, or `any`; `scope.ttl_days` is the source TTL from `references/cykeek/references/context.md` § Cache when the claim names a source, else 180. A card past its TTL is stale, not evidence.
- `proposal.anchor` is the exact text the insertion follows; `markdown` fits inside the hub's cap; `eval.prompt` reproduces the failure and every `assertions` item must fail before the patch and pass after it.
- `status` is `proposed`, `held`, `promoted`, `rejected` or `expired`. Only the card's owner changes it, each change with a reason.
- `redactions` lists the field paths masked before the card left the project (`[]` when none); it never holds the removed value.

## Thresholds

- User authority promotes on one: `authority: user` plus the quoted instruction.
- Otherwise two: two distinct accepted session hashes in `sessions`, or two evidence entries from separate runs, each from a task that reached `ACCEPTED`.
- Or one reproduced failure: `authority: reproduced` plus a fresh witness (`command` or `log` evidence produced after the first report) for a security or correctness failure.
- The independent gate-6 reviewer runs always before shared promotion, even with user authority; the card's author never reviews it.
- Contradictions hold: a card that contradicts a promoted rule, another card or the hub's current text gets `status: held`; the user or the reviewer resolves it and the older rule is superseded explicitly, never overwritten silently.
- Expired or version-scoped cards revalidate against current source and version before counting; a failed revalidation sets `expired` with the reason.

## Promotion

PR only. One card, one branch, one PR:

1. Check: `proposed` (not `held`/`expired`), threshold met, TTL live, target section still exists.
2. Patch: insert `proposal.markdown` at the anchor inside the hub's cap (split at 300 lines), add the eval case under `references/<knowledge>/evals/`, add a routing row if the patch adds a reference.
3. Validate: `node references/<knowledge>/evals/check.cjs` and `node references/cykeek/evals/check-all.cjs`. Missing Node is UNVERIFIED, and UNVERIFIED blocks promotion.
4. Independent reviewer: gate 6, distinct from the card's author, PASS on diff and eval, ≤8 lines, recorded at `.cykeek/verify/evolve-review.md` (first line exactly `PASS`, then ≤8 lines); `evolve.cjs pr --auto` reads that path by default. FAIL returns to step 2.
5. Branch: `evolve/<slug>` from current main in a worktree, one commit by the project identity. Never commit on main.
6. Publish: push the branch and run `gh pr create`, body carrying the card id and fingerprint, claim, failure, evidence, eval case and reviewer verdict. The user's promote instruction is the push permission; it never covers main.
7. A human merges. Never auto-merge, never push main, never tag or release from the PR.

- `gh` absent or unauthenticated: report `UNVERIFIED`, keep the local branch and commit, print the exact next command. Never invent a PR number or URL.
- The PR is the only shared path; a direct push to `references/` is the same violation as a silent edit.

## Adapter

- OpenCode V2 is optional, used only when the host exposes it: a plugin subscribes with `ctx.event.subscribe({ types: ["session.idle"] })`.
- No session-end hook exists; `session.idle` is the queue point, not proof that the task ended or was accepted.
- The hook writes or updates the inbox card from the session's own evidence. It never edits `HEARTBEAT.md`, `AGENTS.md`, `DESIGN.md` or a hub.
- The auto-PR runner is opt-in automation, off by default. When enabled it runs the same § Promotion steps with the same reviewer gate, never a shortcut.
- No plugin: capture is a manual file write, and the skill still works with zero dependencies.
- The mechanics live in two assets: `references/cykeek/assets/evolve.cjs` (inbox validate/plan/pr) and `references/cykeek/assets/opencode-evolution.ts` (optional adapter). This file stays the contract; an asset never overrides it.

## Retention and rollback

- A consumed card (merged or rejected) is pruned with a record: the PR number or the rejection reason in `.cykeek/decisions/`, never a silent delete.
- An unconsumed card past its TTL is revalidated or pruned with a record; the inbox holds at most 50 cards, oldest expired pruned first.
- Roll back a promoted card by reverting the merge commit on a new branch and re-opening the card with the revert evidence; never force-push or rewrite published history.
- A PR that should not merge is closed with its reason, and its card returns to `held` or `rejected`.
- After merge, revert or close: remove the evolution worktree (`git worktree remove`) and delete the local `evolve/<slug>` branch; delete the remote branch only when the PR is closed.

## Never

- A silent KB write: a hook, runner or session editing a hub, `AGENTS.md`, `DESIGN.md` or `HEARTBEAT.md` outside a reviewed PR.
- A push to main, an auto-merge, or a tag or release from an evolution PR.
- A raw transcript, a secret, PII or an absolute private path in a card or a HEARTBEAT row.
- A capture from audit-only work, or a card written before the task's independent review accepted it.
- Self-review at gate 6, or promoting a card whose author is its reviewer.
- A promoted card with no eval case, or an eval assertion that already passed before the patch.
- Dedupe by `id`, or two cards sharing one fingerprint.
- Promoting a `held` or `expired` card without resolution or revalidation.

<!-- source: original Cykeek policy for session-driven growth (2026-12-18); layers from SKILL.md § HEARTBEAT.md and AGENTS.md § 10; reviewer and git gates from references/cykeek/references/review.md § Reviewer at gate 6 and references/cykeek/references/agents.md § Git; cache TTLs from references/cykeek/references/context.md § Cache; OpenCode V2 plugin event API (ctx.event.subscribe, session.idle) from the OpenCode plugin documentation -->
