# Agents

**Index** — Contract · Research card · Git. Read the sections the routing row names, not the file.

## Contract

Read for mandatory task-sized delegation: Frame/decomposition, bounded research/investigation, build, independent review and cleanup. Every request, including audit-only and trivial work, runs decompose → assign cited knowledge folders/sections/assertions/caps → dispatch ≤3 workers → combine → independent reviewer at gate 6 → delta loop if FAIL → curate. Orchestrator owns Frame/decomposition, routing, contracts, combine, reviewer dispatch, acceptance, cleanup dispatch, HEARTBEAT/inbox capture at close and final curation; it never builds or grades. Workers never write shared knowledge; capture is the orchestrator's at close. It states the contract, owns the ledger, reads one compact outcome per round and refuses unsupported results. Outcome first; decisions/tradeoffs/blockers only, no routine narration, repeated summaries, log dumps or invented percentages. Multiple statuses/metrics use `Phase | Status | Measured result | Evidence/next action`; `references/cykeek/references/process.md` § Stops keeps its five lines.
### States

| State | Enter when | Artifact | Leaves to |
| --- | --- | --- | --- |
| `PLANNED` | contract/assertions exist; design-code rows cite valid scoped Figma confirmation or block | ledger | `ASSIGNED` |
| `ASSIGNED` | ≤3 rows/retest scopes; design-code approval/source revalidated and carried | ledger | `BUILT` |
| `BUILT` | scoped artifacts exist; builder read applicable fresh success/failure logs | diff/evidence | `CHECKED` |
| `CHECKED` | independent reviewer repeated assertions/read fresh logs; visual window/reduced-motion if applicable | ledger | `ACCEPTED` or `BUILT` |
| `ACCEPTED` | all rows PASS, language checked, pre-show cleanup verified; orchestrator inspected simplest/riskiest cases | ledger | `APPROVED` |
| `APPROVED` | user accepted shown proof; capture for visual work, measured check for non-visual | thread | `SHIPPED` |
| `SHIPPED` | released-evidence cleanup independently verified, workers released, ledger closed | ledger | — |

Failure edges: `CHECKED → BUILT` returns delta to same applier; `ACCEPTED → PLANNED` re-scopes; `APPROVED → CHECKED` on user correction. Design revision/drift also invalidates affected Figma approval before code. These task states never constitute pre-code design confirmation; neither permits commit/push. Artifacts required, no skipped states.
### The contract

The plan is a table, not prose. Each row is the work order, the spec and the test at once.

```
Row | Scope/files | Owner | Reviewer | Input → output | Assertion | Evidence/retest
```
- One row per item — **including a row that says `none`, with its reason.** Refusal is part of the plan, not an omission.
- 40 lines, concrete values. Visual rows add trigger/duration/curve/stagger/reduced-motion; design-code rows cite matching DESIGN profile/task-ledger approval: link/fileKey/nodes, reviewed revision or capture, scope, exact user confirmation/date. Agent-authored "approved" is no evidence; non-visual rows use checkable outputs/invariants.
- Builder/reviewer receive table/delegation reason, approval identity/evidence when applicable, isolated dev/run/readiness/log query/revision/run/correlation, cleanup owner/allowlist. Docs record reasoned runtime n/a; `references/infra/infra.md` § Logging owns schema, `references/cykeek/references/workspace.md` artifacts. Pending Figma proposal/read-only/setup-contract rows may run; design-code rows may not.
- After code exists, rows are amended additively. Rewriting a row after the build is a new task.
### The order

After round one the unit of work is an order, not a rebuild:

```
#4 | S3 | 390: reveal fires at 40% viewport, copy clipped | applier | re-check S3@390 only
```
- Three fields carry everything: what is wrong with evidence, who owns it, what to re-run.
- Nothing outside retest scope is touched/re-rendered. A design revision returns to Figma confirmation before its code, never a send-back that silently extends approval.
- A second failure on a row must name a different mechanism. A retry is a gamble, not an order.
### Dispatch

- **Whoever builds never grades, including serial builds.** After the orchestrator combines worker outputs and records conflicts, an independent reviewer at gate 6 — distinct from every builder — checks the combined artifacts/diff against the Frame and cited skill sections, repeats the failing assertion, then `references/cykeek/references/review.md`; returns ≤8 lines PASS/FAIL/UNVERIFIED with locations/measurements, retests FAIL against the same builder up to three rounds, and gates `ACCEPTED`. Both checks cite measured results. Builder and reviewer each read fresh correlated success/safe failure logs, investigate unexpected errors, repeat the same check; inspect redaction/concurrent isolation, real exit codes and preserved stdout. Missing/stale/unreadable logs are UNVERIFIED and block acceptance; docs use reasoned runtime n/a.
- Before EACH design-code dispatch/resume, revalidate scoped current Figma source/system against confirmation; record drift/check/date, invalidate affected scope, block until reconfirmed (`references/design/design.md` § Figma approval). Assignment carries identity/evidence/scope plus contract/card/language/dev/log/artifacts, never history, ≤12 lines. Confirm isolated dev readiness/logs before execution, never production.
- **Dispatch is mandatory for every request, sized to the problem.** Every request decomposes into ≥1 bounded part (trivial work may be one part); after the preflight subagent probe, independent rows leave together, ≤3 active workers/≤3 rows per batch, one writer/file; reuse idle workers. Audit-only skips the write probe, dispatches read-only workers/reviewer, zero writes/records/mutations. Inline is only the user's exact `run it serially` fallback recorded in capability/HEARTBEAT/ledger, still with independent review; never a triviality exception. Missing capability requires § No subagents.
### The ledger

`.cykeek/verify/<task>.md`, 40 lines, read before work; only the orchestrator writes it. Workers return outcomes, never competing ledger edits:

```
state: CHECKED  round: 2  goal: "scroll reveals that explain the page, not decorate it"
rows: 9 planned · 6 pass · 2 delta · 1 blocked
S1 hero     fade-up 24px   400ms ease-out  none  PASS 1440/390
S3 features stagger 60ms   360ms ease-out  fade  FAIL(Δt 200ms) 390
S4 pricing  none — a static table, motion would fight scanning
open: S3 → applier, order #4
```
That status line is what the orchestrator reads. Not three reports to reconcile.
- **Facts travel sideways, decisions travel up.** A worker may ask another for a token, the window card, or an interface it changed; it may not ask another to choose, approve, or restate the plan.
- Where the harness messages peers directly, that is the same rule and this file is still the record.
- Resumed/restarted workers read this file/card/language scope and approval identity; design code waits for current source/scope revalidation, not memory. Missing/stale evidence returns blocker; unchanged confirmed restoration may reuse revalidated scoped evidence.
### Receipts

- Every assignment pastes current card within twelve lines: English-only prose across restarts; preserve quotations/identifiers/paths/raw evidence/localization, explicit scoped overrides propagated. Include Figma approval identity/scope/evidence/revalidation for design-code workers; no continue/tests/prototype/picker/compression/assumption waiver. Non-visual/read-only work is exempt from design approval, not the card.
- Pre-send and pre-accept language checks reject drift to the same worker before acceptance. A report opens with its receipt; missing card version returns `no receipt`, never partial acceptance.
- A stale receipt means reissue rows; the ledger carries each round's receipt so omissions remain visible. The PASS may be real; its reasoning was not current.
### Four lenses

A UI task is one piece seen from four angles. Assign task-sized workers within the active cap; absent capability stops under § No subagents, never silently substitutes serial lenses.

| Lens | Owns | Returns | Never |
| --- | --- | --- | --- |
| UX | the job, the one action, the screen inventory, hierarchy order, every state | eight lines, states included | a colour, a font or a layout |
| Direction | studied references, current system, proposed palette/type/tokens IN Figma | card + proposal link/render for user confirmation | application token writes or code-first samples |
| Build | one section/order from revalidated confirmed Figma scope/card/system | the diff + approval identity | deciding/revising the look before Figma confirmation |
| Review | the render in the windows it ships in, keyboard, contrast, states | the deltas, in a Before/After table | grading its own build |

- At most three active workers, distinct Build and Review. UX rides with Direction on a new screen; reuse idle workers without assigning them review of their own edits/deletions.
- Every return opens with the applicable card version. A lens that returns no artifact did not run.
- All four follow `references/design/design.md` § Gate; design-code Build additionally waits for § Figma approval, never a code prototype to obtain it. Read-only review and Figma proposals need no prior design confirmation; their results are not approval.
### Caps

| Artifact | Cap |
| --- | --- |
| Contract | 40 lines |
| Assignment to one worker | 12 lines — goal/rows/files/retest/card/language/dev/log/artifacts; design-code approval identity/scope/revalidation |
| Worker / reviewer outcome | 8 lines — state, counts, PASS/FAIL/UNVERIFIED, locations, deltas, blocker |
| Show / curation block | 5 lines — state, changed paths, proof, next, one question |
| One order | 1 line |
| Orchestrator reads per round | 60 lines — status, open rows, outcome |
| Rounds per assertion | 3 — same assertion re-rendered by same builder, same independent reviewer retests |
| Rounds before the user sees it | 1 — first visible build |
| Orchestrator's own checks | 2 — simplest and riskiest assertions; renders when visual |
| Workers / batch | 3 active / 3 rows — one writer per file, scoped roles reused; idle workers stay until approval |
### Cleanup

Automatically assign cleanup after testing/review writers and readers finish, again after acceptance releases evidence; use an available worker slot, not the gate 6 reviewer. Supply root, baseline/inventory allowlist, required run/workspace dependencies, source/config/tests/assets/fixtures, active processes/readers and retained reasons/release conditions (`references/cykeek/references/workspace.md` § Cleanup). Exact task-owned disposables only; reject link/junction escapes. Unknown ownership stays/reports; pending approval, unresolved failures, originals and REA dependencies stay protected. Cleanup verification is separate and read-only: a distinct verifier checks exact paths/bytes, links, diff and relevant smoke; deletion workers never grade themselves. Incomplete cleanup blocks close. Audit-only writes/deletes nothing and reports zero mutations/limits.
### Stops

Three, and they are not judgement calls: three rounds per assertion, two rounds with no net delta, a third attempt at one row. Each one stops the loop and brings the user the list, the evidence, and the two fixes already tried. A loop that cannot fail cannot finish.
### Never

- Spawn a duplicate worker for a fact the ledger already settles; dispatch the required pipeline on every request instead.
- Let two workers write one file. One writer, many readers.
- Accept PASS without measured evidence, or dispatch/resume design code without valid scoped Figma confirmation; visual claims also need measured window/capture.
- Ask for acceptance without showing proof; non-visual work never invents a capture.
- Re-run a suite for one row. Respawn an idle worker; a send-back reuses it.
- Hand a worker the routing table, or any reference the contract did not name.
- Let the applier grade, the reviewer edit, or the orchestrator build/grade. Let a worker write git history; only the orchestrator commits, locally, only when asked.
- Release anyone before `APPROVED`.
### No subagents
Missing subagent capability stops dispatch. Ask for a capable harness or the user's exact sentence `run it serially`; silence is not approval. Record approved deviation in capability/HEARTBEAT/ledger; same states/gates/caps apply. Serial approval never authorizes self-grading: obtain independent review or leave that gate UNVERIFIED, blocking acceptance. Audit-only still probes subagents, then dispatches read-only workers/reviewer with zero mutations; no triviality exception; incomplete cleanup still blocks close.

## Research card

Read when the request names a library, platform API or technique whose current shape you cannot state from memory — or when the user says "make it like that site". No research tools? Then the repository is the source: imports, lockfile, `node_modules/<pkg>` types. Mark every outside claim UNVERIFIED and name what would settle it. Never fill a gap with a plausible API.
### The rule

One card per topic. Search results never enter the transcript — extract while reading, close the tab, keep 25 lines. A research round that changes no row of the plan was a wasted round.
### 0. The repository answers first

- Grep the package name; read `package.json` and the lockfile for the exact version.
- If installed, `node_modules/<pkg>/README.md` and its `.d.ts` are the version you actually have — better than any doc site.
- Find one existing usage before writing a second: the project's own idiom beats the docs' first example.
- Already used and working? You are reading, not researching.
### 1. Frame — five lines before the first query

1. What it is: library, platform API, pattern or effect. Each has a different authority.
2. The version in play. The wrong major is the single largest source of wrong answers.
3. The claim to settle: "how do I X in Y, with <framework>, on <version>". One question, not a topic.
4. What you need back: a call signature, an integration point, a number or a pattern.
5. What would make you wrong here: SSR, RSC, StrictMode double-mount, cleanup, reduced-motion, mobile.
### 2. Source ladder

Climb only as far as the question requires. Each rung is cheaper to trust than the one below it.

1. **Versioned docs** — the API reference page, not the landing page.
2. **Changelog or migration guide** — the breaking change every tutorial predates.
3. **Official examples** — the project's own demo, compiled and current.
4. **Real code** — GitHub code search over recent, starred projects; issues and discussions for what breaks in production.
5. **Community** — blogs, videos, StackOverflow. Edges only. Never an API signature.

Stop when two independent sources agree on the same call. If rung 4 contradicts rung 1, trust the code, then check the version again: docs describe intent, code describes reality.
### 3. Queries

- Quote the API: `"gsap.context" cleanup react`.
- Pin version and framework: `gsap 3.12 ScrollTrigger next.js app router`.
- Paste error text verbatim, with the library name.
- Ask for the rejection too: `gsap vs motion one performance` — the alternative names the trade-off.

Five queries maximum. Three that add nothing end the web pass; read the installed types instead.
### 4. Images

An image settles start/middle/end, layout, spacing/easing: capture those instants, record numbers not adjectives. Not for sampleable colour or vague inspiration. No image tool: textual research contract only, visual slot UNVERIFIED. Images are evidence, not design approval; no visual spike/code until the shown Figma proposal has scoped user confirmation.
### 5. What to extract — the nine slots

1. **Identity** — name, version, licence, weight min+gzip.
2. **One line** — what it does that the platform does not.
3. **Three calls** — the only API you will actually use.
4. **Integration point** — where it hooks: ref, effect, plugin registration, CSS import, provider. `file:line` in this codebase.
5. **Minimal example** — ten lines, from the docs, adapted to this stack.
6. **Lifecycle** — cleanup, teardown, SSR and RSC guard, StrictMode double-invoke.
7. **Pitfalls** — the two failures users report most, in their words.
8. **Cost and access** — main-thread work, layout thrash, bundle budget, reduced-motion path, keyboard.
9. **Exit** — how it is removed later, and what you would use instead.

Each slot is answered or `unknown — what it would take`. A silent blank is the failure this file exists to prevent.
### 6. Real implementations

Read three, not thirty: a shipped site using it, a repo using it in your framework, and its issue tracker filtered by your framework and version.

- Take: composition, config, cleanup, where it mounts, what it is not allowed to touch.
- Reject: tutorials older than the last major, snippets with no teardown, timings copied between projects, anything fighting the framework's own rendering.

Copy the structure, never the pixels — the look belongs to the reference clone protocol, which has its own rules.
### 7. The card

`.cykeek/research/<slug>.md`, 25 lines: the nine slots, then the sources with dates. The next worker, the applier and the orchestrator read the card, not the web. That is the whole token argument — 25 lines bought once, read four times.
### 8. Card to contract

1. Dependency line: exact version, licence, weight, and "already present?" answered.
2. Files touched, in dependency order, one line each.
3. The riskiest unknown, named. If it is the whole feature, spike it first.
4. Rollback: what you delete to undo.
5. Contract rows added (§ Contract) — one per behaviour, assertions included.
6. **Spike before integration** — ≤20 lines in real framework, mounted at 390/1440 when visual; Figma scoped approval/revalidation precedes visual spike code. Pending approval permits source/API research only, not a prototype/scaffold. Spike failure rejects plan, not app.

Then build the smallest slice; visible design code requires `references/design/design.md` § Figma approval, including revisions to confirmed designs. Research/Frame approval never substitutes.
### 9. Gates

- No dependency without a version pin, a licence and a bundle number.
- No snippet without its teardown.
- No "done" from research alone — the card is a plan, the spike is proof.
- Two rounds, then decide with the unknowns named. More searching is procrastination in a lab coat.
## Git

The repository is the user's, not the agent's. File edits grant neither a commit nor publication: commit/amend only when asked, locally; push needs separate explicit permission, never inferred from completion or approval. One narrow exception: an opt-in `evolve/<slug>` branch plus PR after gate-6 PASS, where the user's promote instruction is the push permission (`references/cykeek/references/evolution.md` § Promotion); `main` is never pushed and nothing auto-merges.
### The gate

Five answers, one line each, before any git write. A commit without them is a FAIL, however clean the diff.

1. **What changed** — the files, and the one behaviour that moved. Not "several fixes".
2. **One commit or several** — by logical change, never by file count; the split is named here.
3. **New or amend** — has the last local commit already taken this change on?
4. **Local or published** — is the target commit on the remote? Published history is not rewritten.
5. **What proves it** — the diff, the check, and the message read back after the commit.

Who answers the five is settled in § Contract — "whoever builds never grades" — and the gate is reported as a receipt in the shape of `references/cykeek/references/process.md` § Receipt.
### The pipeline

Five steps, in this order, every time.

| Step | Act | Stop if |
| --- | --- | --- |
| Status | `git status --short` — every path accounted for | a file changed that no rule names |
| Group | one group per logical change, ordered by dependency | a group exists only to make the diff smaller |
| Stage | `git add <paths>`, explicit, never `-A` blind | a secret, `.env`, build output, dependency folder or `.cykeek/` artifact appears |
| Message | subject, blank line, why | the body needs "also" |
| Commit | `git diff --check`, then commit or amend | the check reports whitespace damage |

Stage authorized project source and documentation, including shared `AGENTS.md`, `DESIGN.md` and `HEARTBEAT.md`, after the same secret review. `.cykeek/` task artifacts remain ignored/local; the managed `cykeek` ignore block names `.cykeek/` plus `!AGENTS.md`, `!DESIGN.md`, `!HEARTBEAT.md` so the contracts are trackable (`references/cykeek/references/process.md` § Setup). Report effective ignore conflicts outside that block with a proposed diff; never silently edit user rules, force-add, untrack files or infer commit/push permission. Never stage `node_modules`, build output, logs or editor state.
### The message

The subject says what the tree does after the commit; the body says why it had to.

- Subject imperative, fifty characters, seventy-two the hard ceiling, no trailing period, no `fix:`, no emoji. A `scope: change` prefix only when the scope is a real subsystem — `auth: reject expired session tokens`, not `feat: update stuff`.
- Blank line, body wrapped at seventy-two: the problem, what was wrong with it, why this shape rather than the obvious one, and what is deliberately not included. No "this commit", no "I".
- One idea per commit. A change that needs "also" in the body is two commits; a change that cannot be described without the diff was not understood yet.

```
auth: reject expired session tokens

The session lookup trusted the expiry claim without decoding the
signature, so a stale token outlived its window whenever the client
kept the tab open past it.

Verify the token before reading the expiry, and treat a malformed
one as absent rather than as an error the login screen has to dress
up.
```
### Isolation

- Detect what exists before creating anything: `git rev-parse --show-toplevel`, `git worktree list`, `git status -sb`. A worktree or branch the harness already made is used as-is.
- Never create a branch or a worktree unasked. Isolation is requested, not assumed.
- Start from a clean baseline: a dirty tree before the first build is a fact to report, not a state to build on.
- Closing a branch offers exactly the three options of `references/cykeek/references/process.md` § Resume and close — merge locally, push and open a PR, keep as-is — and waits for the choice; an evolution worktree follows `references/cykeek/references/evolution.md` § Promotion, not a second flow.
### Amend

The unit is the logical change, not the file. A follow-up edit to files the last local commit already owns amends that commit: a second request against the same stylesheet is not a second commit.

- `git commit --amend`, then rewrite the message to describe everything the commit now contains. `--no-edit` only while the message is still true.
- Read `git log -1 --format='%an <%ae>%n%n%B'` back before moving on.
- Never amend a published commit, never amend to hide a failing check, and never fold a second reason into a commit that already has one — that is a new commit, and it is allowed to be small.
### Push

Withheld until the user says push, push it, or send it to origin. A green suite, a clean diff and "looks good" are not permission; silence is a no.

Before, with an upstream: `git status -sb` names the branch and its tracking state; `git rev-list --count @{u}..HEAD` counts what would leave the machine; `git fetch` is read-only and allowed, a pull or a rebase is not.
After: the ref, the old and new hashes, and `origin/<branch>` verified at the same hash.

One push per instruction. A push whose purpose is to make CI green is not allowed — run the same checks locally, report what fails.
### Attribution

The author is the project's configured identity. The agent is never the author, the co-author, or a trailer.

Before every commit, read the message back and refuse these:

```bash
git log -1 --format='%B' | grep -nEi 'co-authored-by|generated with|claude|chatgpt|gpt-|copilot|cursor|noreply@anthropic'
```
A hit is removed with `git commit --amend` before the commit is reported — no exception for a harness default, a template, or a hook. `git log -1 --format='%an <%ae>'` names the user's identity; if it names the tool, the commit is rewritten, not explained.
### Prove

| Claim | Command | Expected |
| --- | --- | --- |
| no whitespace damage | `git diff --check` | empty |
| the staged set is the intended set | `git status --short` | one group's paths |
| the message holds | `git log -1 --format=%B` | subject, blank, why, no trailer |
| unpublished | `git rev-list --count @{u}..HEAD` | the number, stated |
| the push landed | `git rev-parse HEAD origin/<branch>` | two identical hashes |
### Recovery

- A local commit that should not exist: `git reset --soft HEAD~1`, only on the user's word, files still staged.
- Already pushed and wrong: a revert commit, never a force-push. Ask before touching history at all.
- Push rejected because the remote moved: report it and wait. A pull or rebase is the user's call, not a reflex.
- A hook refused the commit: fix the cause. `--no-verify` needs the user's explicit word and is recorded.
### Never

- Commit or push because the work "felt done".
- One commit per file edit, or one commit for two unrelated changes.
- Push without the words, or push twice for one instruction.
- `--force`, `--no-verify`, or a rewrite of published history.
- A branch created or switched without being asked.
- An agent in `%an`, `%ae`, or any trailer.
- Secrets, `.env`, build output, dependencies, editor state or `.cykeek/` artifacts.
- A message that describes the diff instead of the reason.

<!-- source: merged from orchestration.md, research.md and git.md — their sources: delegate_task, task_status, task_cancel, prototype-review discipline · vendor documentation, GitHub code search, the session's search and image tool contracts · kernel commit conventions (Linus Torvalds), Conventional Commits critique, agent-produced git attribution trailers -->
