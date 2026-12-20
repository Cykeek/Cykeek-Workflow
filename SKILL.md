---
name: cykeek
description: Set up this project workspace for agents — writes AGENTS.md (the process contract), DESIGN.md (the design system) and HEARTBEAT.md (the learning loop), then keeps them current. Use at the start of a session in a website, dashboard, app or motion project — when there is no AGENTS.md, when it is stale or generic, when a design reference must be cloned 1:1, or when asked to 'set up the workspace', 'lay down the rules', 'onboard the agents', or to capture and apply house rules for design, code and motion. Never edits installed skills or agent config.
compatibility: reasoning-capable and vision-capable model; browser/screenshot for visual proof; Figma MCP read/write access for design proposals
---

# Cykeek — set up the workspace

Turn a project into a place where an agent already knows how to think, where to look, when to act, and what done means — before it writes a line of code.

Three files, each with one job:

| File | Job | Read |
| --- | --- | --- |
| `AGENTS.md` | how, where, when to act: routing, order, gates, budgets | every session |
| `DESIGN.md` | the design system: tokens, components, responsive, cloning | only for visual or motion work |
| `HEARTBEAT.md` | the learning loop: capture corrections, promote them | status and pending, every session |

## Start here

Setup/onboarding, absent or stale contracts: **Part 1**; existing contracts alone do not imply a current map. Ordinary work: read `AGENTS.md`, `HEARTBEAT.md` status/pending, then **Part 2**. `Audit only` is read-only: report gaps/proposed changes, zero files/records/mutations; after the subagent probe it still dispatches read-only workers and an independent reviewer. Agent-authored replies, progress, questions, plans, workspace prose and worker reports are English-only across restarts. Preserve quotations, identifiers, paths, raw evidence and requested localization. Only explicit scoped user overrides change this; record/propagate them, check before sending/accepting, return drift. Outcome first; decisions/blockers and compact evidence tables, no routine narration, raw dumps or invented metrics.

## Preflight — before anything else

Runs on every invocation before questions/writes: model and required read-only checks first; write proof waits for an authorized edit, subagent probe before first dispatch. Audit-only skips only the write probe, never the subagent probe. Six checks, required gaps only; the first hard failure ends the turn.

| # | Check | Evidence | If missing |
| --- | --- | --- | --- |
| 1 | Reasoning | the model id, plus whatever the harness reports about a reasoning or thinking mode | **STOP** |
| 2 | Image input | one bounded probe: load a small image and read it back. The tool existing proves nothing about the model | **STOP** |
| 3 | Render path | discover relevant schemas; connection status alone proves no navigation/capture. Verify target reachability/readback before visual claims | **STOP** for a required visual route; non-visual records n/a, unused tools stay unverified |
| 4 | Subagents | one bounded task/return plus lifecycle contract; verify release on the probe, never infer resource cleanup | **STOP** if absent; every request requires dispatch; ask capable harness or exact `run it serially`. Workers <=3 active, one writer/file; orchestrator owns contracts/combine/review/curation. Audit-only uses read-only workers/reviewer after this probe; no dispatch means `deferred`, not proven |
| 5 | The rest of the surface | filter the supplied session catalog/MCP namespaces; discover only task-relevant schemas and prerequisites, no blanket probing | ask once for required gaps only; unused services do not block |
| 6 | Write path | reuse matching OS path; otherwise discover edit schema, then native fallback. First authorized write/readback proves it; scratch only if no edit tool, after Frame. Audit-only skips the write probe without writing | **STOP** before required writes if unavailable; audit-only reports limitation |

The shell contract/cwd identifies OS without a probe. Reuse a matching write path, never treat it as current permission; first authorized edit/readback proves it. Scratch only after the Frame if no edit tool, never in audit-only; a denial stops rather than trying another writer. Model reasoning/image checks are required; a read-only audit needs no write capability. Required visual claims need actual target evidence, not catalog presence. **STOP** writes nothing and ends the turn; audit-only keeps evidence in its reply, skips the write probe, and still probes subagents:

```
Cykeek will not run in this session: <what is missing>.
- Model: <id, or unknown> — <reasoning not reported | the image probe returned no image>.
- Why it blocks: <the reference and every V case are read in the windows the product ships | the contract is only as strong as the model holding the goal>.
- Fix: switch to a model whose card lists reasoning and image input, then re-run. Nothing has been changed.
```

The probe is owed before any dispatch on every request, including trivial and audit-only work. The harness stop is: **This session cannot spawn subagents. Switch to a harness that can, or explicitly say `run it serially`.** Only `run it serially` authorizes serial fallback; "continue" or silence does not. Record the deviation in capability/HEARTBEAT/ledger. Serial approval never permits self-grading; obtain independent review or block acceptance as UNVERIFIED.

Name traits, never brands. A model list goes stale; a capability does not. **Ask** is one message for every gap at once, then wait:

```
Cykeek can run here, with one limit:
- no preview — visual cases are measured by DOM and marked UNVERIFIED
Continue, or change the session first?
```

Silence is not yes. Record accepted deviations only when writes are allowed; audit-only reports them. No deviation waives Figma approval or evidence. **Pass** names actual states in one line: reasoning/image proof; render verified/n/a/unverified; subagents probed/deferred; write proven/pending/deferred. Never print a blanket reached/PASS for unused operations. Then Phase 0.

**Record after the Frame on setup, at Orient on ordinary work; audit-only never persists.** `verify/capability.md` <=16 lines: session/date/model, reasoning/image/render/capture, subagents (`probed/absent/deferred`), research/MCP/shell/OS/write, scoped check evidence and resolved `library: <absolute path>`. Advertised tools remain unverified; `verify/tools.md` holds exact task recipes, prerequisites, evidence/invalidation, not a roster of guessed capabilities. Put the library literally in AGENTS §1 `Reference library:`. After successful write/readback replace its one `Write path: <os> · <chain> · <date>` line inside markers; never append duplicates or touch unmarked user text. Failed AGENTS update is reported; capability retains evidence. Reuse recipes, revalidate this session/resource; no stale session IDs/refs as live arguments.

## Part 1 — Set up a workspace

Seven ordered phases; no writes before the Frame. Resolve mode/boundary before broad scans or dispatch. After the mandatory preflight subagent probe, the orchestrator decomposes and dispatches parts to workers (<=3 active, one writer/file, cited scopes/assertions/caps), combines outputs, then an independent reviewer checks them; the orchestrator never builds or grades. Audit-only uses read-only workers and reviewer, writes nothing, records nothing; report coverage limits, never exhaustive understanding.

### Phase 0 — Detect, silently

Detect the supplied/root boundary cheaply before the interview; defer broad inventory until scope is agreed. Then inventory the whole agreed first-party boundary on first setup, new or edited: tracked/untracked paths, hidden config, nested instructions; no Git required. Exclude dependency/generated/vendor/binary/secret contents from deep reads, never follow links/submodules outside scope. Read relevant configs/entries/tests/docs; classify areas inspected, indexed-only, excluded/reason or blocked, recording pagination/truncation. Existing setup checks manifest/state/local edits/content identity first; clean Git is not greenfield. Preserve source; extractions are separate. `references/cykeek/references/process.md` § Setup owns map/coverage.

| Look for | Answers |
| --- | --- |
| `package.json`, lockfile, `tsconfig.json` | stack, versions, package manager, scripts, TypeScript or not |
| `Cargo.toml`, `Cargo.lock`, `rune.toml` | Rust crate or workspace; the pinned UI framework and Rune rev (a `rune`/`rune-kit` dependency or `rune.toml`) and its CLI config; with no framework dependency, Rune is offered in the interview, never selected |
| `tailwind.config.*`, `@import 'tailwindcss'` | Tailwind, and which major |
| `motion`, `framer-motion`, `gsap`, `react-native-reanimated` | motion library |
| `app/`, `pages/`, `src/`, `routes/`, the entry files and `**/hardware/` | router and source root; whether a feature owns a file and whether device access sits under `hardware/` — the audit at `references/cykeek/references/process.md` § Setup |
| `components.json`, `**/components/`, `**/ui/` | shadcn present; where components live, and the families the index is seeded with |
| `app/globals.css`, `styles/*.css` | where tokens live, and the file:line every extracted value cites |
| `AGENTS.md`, `DESIGN.md`, `HEARTBEAT.md`, `CLAUDE.md`, `.cursor/rules` | existing contract to merge |
| test runner config, dev scripts, logger config | test/run commands, isolated development target, readable log sink and query method |
| Git status, file inventory, existing manifest/map | local edits, new/existing structure, stale evidence; no Git is valid |
| `app.json`, `expo` dependency | React Native or Expo |
| browser or preview tools in the catalog | which of navigate, observe, interact, capture exist — see `references/cykeek/references/process.md` § Discovery and the write path |

Preflight establishes relevant prerequisites, not universal operation proof. Initial detection stops after two targeted hops, not a silent inventory truncation; scoped inventory later finishes pagination or records incomplete coverage. Missing config is a fact. No build/UI (docs, skill, library) is `class: non-visual`, not a forced website. Figma and installed `@ui-sdk/*` are discovered only when that route needs them.

### Phase 1 — Interview, in two rounds at most

Show detected defaults once: `Setup / Refresh / Audit only`; `whole first-party workspace / named paths`; preference `lowest context / fastest delivery / strongest verification`; delegation `independent workers / run it serially`. Choices change scope/scheduling, never required proof, security or design approval; serial needs that exact sentence and independent review. Ask only unresolved decisions; detected stack/constraints/source need corrections, not re-entry.

**Round 1 — up to five open goal questions, one message with the choices.** Skip answered items; attach detected facts/defaults without inventing stack/design authority.

| # | Question | What the answer changes |
| --- | --- | --- |
| 1 | What problem does this solve, and for whom? | the goal line every session reads first |
| 2 | What does done look like — the one screen or flow that must be right? | the V cases and the gate |
| 3 | What exists today: nothing, a Figma, a screenshot, a half-built repo, a live URL? | the route, and whether the clone protocol arms |
| 4 | What should it feel like — a product you would point at, or three adjectives? | design direction and motion budget |
| 5 | What cannot change — stack, brand, deadline, integrations, people? | constraints, and the rows that get dropped |

`defaults` accepts displayed ordinary defaults, never missing authority or approval. `unknown` is a named gap/ordinary assumption; absent/conflicting Figma canvas/system/approval remains blocked. An audit prints its reply-only Frame/findings/proposals and uses read-only workers and an independent reviewer; it generates no files or records.

**Round 2 — only the gaps, at most three questions.** Ask only where the answer changes a decision: the riskiest unknown, the most expensive decision, and what would make them reject the result. Never re-ask what the repo answered. Remaining Frame gaps become named assumptions, except missing Figma canvas/system/approval: those block design code and still require the focused question/confirmation at § Figma: the gate, regardless of interview caps.

### Phase 2 — The Frame, before anything is written

Compress the answers into the ≤15-line Frame in the task ledger (audit-only: reply). Printed once, corrected in one reply; gate 2 of Part 2 owns it. `kind/flow` names the Triage flow; `observed/expected` carries the gap; `parts` decomposes bounded workstreams with cited knowledge folders/sections, owner, assertion and cap.

```
Request:    <verbatim request>
Kind/flow:  <build|fix|audit|setup|... / triage flow>
Observed:   <what happens> Expected: <what should>
Goal:       <the problem in one sentence — not the deliverable>
Scope:      <in scope> Non-goals: <explicitly not>
Constraints:<stack, brand, deadline, people, approvals>
Unknowns:   <assumption or named gap>
Accept:     <falsifiable assertions; V cases when visual>
Risk:       <the two decisions that decide this>
Confirm:    <blocking question or confirmation identity; none>
```

The goal names the problem, not the screen. The decomposition orders bounded parts by dependency, one cited knowledge folder/section each; a trivial request uses one part. Unfilled ordinary facts say `assumed: ...`; missing canvas/system/confirmation stays a blocking gap, never an assumption. Audit-only keeps the Frame in its reply; zero writes/records, no Tailor/Manifest/write phases, read-only workers/reviewer after the subagent probe.

### Phase 3 — Tailor, so the contract is smaller than a generic one

| Frame line | Effect |
| --- | --- |
| `Scope` / decomposition parts | keep only the routing rows those parts can reach; drop the rest entirely |
| `Accept` | becomes the first V cases and the gate in `AGENTS.md` §8 |
| `Risk` | becomes the two ordering rules in `AGENTS.md` §6; the first bounded part becomes the first stop |
| `Constraints` — a product to point at | arm the clone protocol, pre-seed source/pending approval in `DESIGN.md`; no implied design approval |
| `Constraints` — quiet or none | keep motion tokens, drop the motion rows from routing |
| `Constraints` — expressive | activate choreography, springs and pointer response; scroll rows only when the Frame names scroll |
| `Fixed` — prototype delivery | drop release gates and the `react`, `release` and audit rows; keep Figma approval, design and craft |
| `Fixed` — production delivery | full gates: accessibility, performance, diagnostics, release |
| dashboard or app class | density modes, table and chart rules, the chart section of `references/design/design.md` |
| `class: non-visual` | drop every visual row; keep craft and release; write `DESIGN.md` only if UI is planned |
| RN/Expo | drop web-only rows; motion follows platform timing, not the web ladder |
| desktop software/app — GPUI, Rune, Windows or a desktop shell | keep density, elevation and type through the framework's hub; drop the web viewport ladder, keep DPI/high contrast. Required: default 100% app scale, Settings > Display scale selector (100%, 125%, 150%, 200%; persist choice), native OS DPI preserved, title-bar dragging from the first runnable build. Carry into AGENTS.md §§7–8 and DESIGN.md §10; prove real-window scale/drag, never infer from compilation (`references/design/design.md` § Window) |

A marketing prototype must end up materially shorter than a production dashboard. If it does not, tailoring failed. Tailoring decides which rows survive; it never rewrites a row.

### Phase 4 — Manifest, then write

Setup/refresh only: print <=10 lines — files/counts/routes/profile, ordinary assumptions and distinct blocking design gaps — then write. Audit-only keeps the manifest in its reply and writes nothing. File contracts live in `## What AGENTS.md contains`, `## What DESIGN.md contains`, `## HEARTBEAT.md — the learning loop`, read in that order; pointer/manifest/map are `references/cykeek/references/process.md` § Setup. Never cast missing authority as an assumption.

### Phase 5 — Apply to the codebase

One absolute rule: **contracts freely, application design writes only after scoped Figma approval; modify only inside markers, install nothing.** Setup may inspect and record pending contracts while waiting; it never moves application source. Audit layout (`references/cykeek/references/process.md` § Setup): feature logic in an entry file, device access outside `hardware/`, private cross-feature imports or import-time device opens become findings with owners/checks. First extraction is Part 2 under `references/code/code.md` § Changing code, behaviour preserved.

| Target | Action |
| --- | --- |
| `AGENTS.md`, `DESIGN.md`, `HEARTBEAT.md`, `.cykeek/**` | create, or replace the `cykeek:begin` / `cykeek:end` block if present; contract files belong in Git, only `.cykeek/` stays local. Replace the legacy managed ignore block with `.cykeek/` plus `!AGENTS.md`, `!DESIGN.md`, `!HEARTBEAT.md`; preserve outside rules, verify contracts not ignored and `.cykeek/` ignored/untracked; conflicts stop, never force-add (`references/cykeek/references/process.md` § Setup); no automatic commit/push |
| token stylesheet or `globals.css` | only after § Figma: the gate; approved source tokens only; create if absent, else previewed marked block |
| Tailwind theme or config | only after scoped Figma approval; previewed marked block, never rewritten |
| components directory | create only after scoped Figma approval; no pre-approval scaffold |
| `CLAUDE.md`, `.cursor/rules`, `.github/copilot-instructions.md` | add one pointer line to `AGENTS.md`, only if the file already exists |
| dependencies, lockfiles, lint or format config, existing source | never touched |

If a hand-written `AGENTS.md` exists, Phase 5 becomes merge: show the block diff, insert, leave everything outside the markers byte-identical.

Refresh compares current inventory/content identities with the map, manifest and sharing block; line counts/clean Git alone cannot prove freshness. Re-read affected inputs, invalidate dependent chunks, update only stale owned sections, preserve user edits/pending work. A second unchanged refresh produces no contract/map byte diff; session capability evidence refreshes separately.

### Phase 5.5 — Prove the workspace

Setup/refresh: run nine checks at `references/cykeek/references/process.md` § Setup, verdict/measured value each, persist `.cykeek/verify/workspace.md`; a red row stops handoff. Audit-only reports applicable read-only checks in the reply after read-only workers and independent review; write proof stays deferred, never a readiness PASS.

### Phase 6 — Hand off

Show files written (zero in audit-only), checks, scan coverage/exclusions/unknowns, architecture findings, next route/action. Findings specify bounded Part 2 extractions, baseline/untouched-path proof, never setup source moves. Report task-relevant tool evidence separately from advertised/unused capabilities; no universal coverage or efficiency claim.

## Part 2 — Work in a workspace

Per task, eight gates in order. The sequence, the receipt, the show block and where a gate sends the work back are `references/cykeek/references/process.md`; the split is in `references/cykeek/references/agents.md`. **Before gate 1, the receipt.** Nothing is written, run or dispatched until one line exists: `Rules: AGENTS.md v<n> · <section cited> · owns: <concept> · refuse: <what> · proof: <check>` (`references/cykeek/references/process.md` § Receipt). The card is the top of `AGENTS.md`; the section is cited rather than paraphrased, because a citation you cannot make is a read you did not do. One receipt covers a run of work on one area, refreshed when the area or the goal changes and after any fail, any correction and any returned report. When the file on disk differs from what the receipt cites, the receipt is stale and the read comes first.

Every request, including audit-only, setup and trivial work, runs the mandatory pipeline: Frame and decompose at gate 2 → assign cited `references/` knowledge folder/sections, deps, assertions and caps at gate 4 → probe subagents once → dispatch workers (<=3 active, one writer/file) → orchestrator combines outputs and records conflicts → independent reviewer at gate 6 checks the combined artifact/diff against the Frame and cited skill sections (distinct from every builder, retests failures, <=8 lines, 3 rounds) → delta loop if FAIL → orchestrator curates at gate 7. Orchestrator owns Frame/decomposition, routing, contracts, combine, reviewer dispatch, acceptance, cleanup dispatch and final curation; it never builds or grades. Inline build exists only under the user's exact `run it serially`, still with independent review; absent subagents stops.

1. **Orient** — read AGENTS, HEARTBEAT pending and existing state pointer; restate goal/why and scoped preflight states; know `references/INDEX.md`. Record task-relevant exact tool recipes in `.cykeek/verify/tools.md` (`references/cykeek/references/process.md` § Discovery); audit-only keeps evidence in its reply, skips the write probe, never a blanket readiness claim.
2. **Frame** — ≤15-line Frame in the task ledger (audit-only: reply): request, kind/flow, observed vs expected, goal, scope/non-goals, constraints, unknowns, acceptance assertions, risk, confirmation. Decompose into bounded parts with owning knowledge folder/sections, deps, writer, assertion, schema and caps; trivial work may be one part. Kind/flow absorbs Triage (`references/cykeek/references/process.md` § Frame and Triage). The problem is framed before routing; missing Figma canvas/system/confirmation stays a gap.
3. **Route** — open `references/INDEX.md`, then only the one knowledge folder the Frame names; read its hub sections/deps only. New/unconfirmed screens and revisions to confirmed designs first run § Figma: the gate; approved unchanged implementation/restoration needs scoped evidence, pure non-visual/read-only work does not. Unknown technology goes through `references/cykeek/references/agents.md` § Research card, never a pre-approval visual spike. Never crawl root or sibling folders.
4. **Contract** — ≤40 lines: falsifiable assertion/reasoned `none`, owner, independent reviewer distinct from all builders, cited knowledge folder/sections/assertions/caps (`references/cykeek/references/agents.md` § Contract). Design-code needs valid scoped Figma evidence; proposals/read-only may proceed. Probe subagents once then dispatch parts mandatory (<=3 active, <=3 rows/batch, one writer/file); audit-only dispatches read-only workers/reviewer with zero writes/records; exact `run it serially` only when the user says it, never self-grading. Record isolated dev/readiness/log query and cleanup allowlist. Tool-dependent rows cite `verify/tools.md` exact schema/permissions/prerequisites; unproven operations are gated, not PASS. First authorized call plus result/readback verifies that operation; connection proves only connection. Reconnect invalidates affected evidence; unavailable blocks. Dev-only changes promote after tests/review to stable, no third build; retain dev until completion/request (`references/cykeek/references/workspace.md` § The loop).
5. **Slice** — assigned workers build their scoped rows; orchestrator combines outputs without rewriting worker scope. Revalidate design approval/source identity before each design-code dispatch/resume; record drift, invalidate affected scope, return to Figma before writes. One writer/file; feature logic in its own module, entry only starts/composes; device access under `hardware/` owns explicit open, bounds, error, teardown (`references/code/code.md` § Moments). Bounded rows, delta/retest to same worker, project conventions. Isolated executable target/readable logs; reuse logger/native facility, structured completion events with timing/outcome/correlation/environment/revision/safe context/errors, shared config and operation-local context. No secrets/arbitrary payloads/new dependency by default; preserve CLI stdout (`references/infra/infra.md` § Logging).
6. **Prove** — orchestrator combines worker outputs and records conflicts; then the independent reviewer (never a builder) checks the combined artifact/diff against the Frame and cited skill sections, checks scoped Figma confirmation preceded design code and remained valid on dispatch/resume, retests the same assertion, reads fresh correlated success/safe failure logs, investigates errors, inspects redaction/concurrent isolation, and returns ≤8 lines PASS/FAIL/UNVERIFIED with locations/measurements. Stale/missing/unreadable evidence blocks; absent capability UNVERIFIED, not PASS. Docs record reasoned runtime n/a. Visual cases use measured windows; see simplest/riskiest yourself. Keep durable logging, remove only temporary probes. FAIL returns a delta to the same builder; same reviewer retests; stop at three rounds.
7. **Show** — curate the concise answer: keep exact paths, commands, hashes, measured deltas, FAIL/UNVERIFIED and security/approval warnings; drop narration, rules/reference text, repeated summaries, raw logs and transcripts. Complete the mechanical pass, consume intermediate artifacts, then automatically assign bounded cleanup to an available worker after writers/readers finish (`references/cykeek/references/workspace.md` § Cleanup). Delete only explicitly inventoried task-owned disposables — dead files and obsolete code included — after dependency checks; preserve pending approval captures, unresolved failures, originals, source/tests/assets and protected evidence. Unknown ownership stays. A separate read-only verifier (not the deletion worker or gate 6 builder) checks cleanup; mark removed links pruned; show the ≤5-line block and one question, then wait. Failed gates return to their named gate.
8. **Close** — after acceptance, dispatch cleanup again for released evidence; every retained artifact has a reason/release condition. Read-only cleanup verification checks exact deletions, links, diff and relevant smoke check; incomplete cleanup blocks close. Release workers and close with a metrics table: files added/changed/removed, lines moved, dev-build and stable-promotion status, tests/review captured, cleanup paths and bytes, UNVERIFIED items. Close the ledger, leave changes uncommitted unless asked (`references/cykeek/references/agents.md` § Git); never infer publication permission. The dev build stays until project completion or an explicit request — removing it is a user decision, never an automatic cleanup step. Audit-only records zero writes/deletions and reports read-only limits. After acceptance capture 0–3 lessons per `references/cykeek/references/evolution.md` § Capture; audit-only captures nothing; shared promotion is PR-only.

A visible artifact that ends without a visual test having run is not finished, and nothing is released to the user as done before they have seen it. The one exception is a capability the session does not have, and that is recorded as UNVERIFIED rather than smoothed over. Every skill runs the same recursive loop inside Prove: **Act → Changes → Review → Loop** (`references/cykeek/references/process.md` § Inner loops). Act builds the smallest slice; Changes names one gap in one line — which property, which instant, which width; Review re-renders the same assertion and records PASS or the measured delta; Loop returns to Act with the named fix, or stops after three rounds with no movement and goes back to Contract. No domain file repeats this. WebGL uses it for three `?t=N` frames, GSAP for timeline positions, scroll for three positions per act. A round with no named gap is done — do not improve on taste.

## Conflict rules

These are why a pile of installed skills can be worse than none. Encode them in the generated `AGENTS.md` too.

1. **The reference is already loaded; a live skill is the exception.** One at a time when handed off; mandatory Figma companion mechanics remain required before their tool, via installed skill or server resource, never an installation prerequisite.
2. **Never load a reviewing skill and a building skill for the same artifact** in one turn.
3. **Canned Initial-Response skills** — `animate`, `animate-expo`, `choreograph`, `apple-design`, `break-ui`, `animation-performance`, `animation-vocabulary`, `prototype`, `pick-ui-library`, `improve-animations`, `find-animation-opportunities`, `emil-design-eng`, `mobile-native`. Each prints a fixed line and stops, but only when invoked *without* a question. Invoke them with the task stated, and never relay the line.
4. **`unslop-ui`, `design-taste-frontend` and `taste-copywriting` are never loaded together.** Build with one, clean with the other; a copy pass takes `taste-copywriting` alone, not alongside a build skill.
5. **Taste ships in `references/design/design.md`.** A taste skill, if installed, extends it; it never replaces it, and two taste skills are never loaded at once.
6. **Domain and enterprise skills are scope-gated** to non-UI work. A landing page never summons DDD.
7. **Environment gates are checked before routing.** Unavailable routes degrade only where allowed; missing Figma MCP/read/write access blocks design proposals/code, never screenshot approximation.
8. **Installed skills are read-only.** No edit to `~/.agents/**`, `.claude/**`, `.cursor/**`, `.codex/**`. Project-root files only.

## The references

`references/` is the single knowledge base: 16 self-contained knowledge folders, each with its hub, local references/assets, `deps.md` dependency manifest and dedicated `evals/`. Read `references/INDEX.md` first, then only the one matching folder's hub at named sections; never crawl root or flat files. A hub past its cap splits; each folder's `node references/<knowledge>/evals/check.cjs` validates its cases, and `node references/cykeek/evals/check-all.cjs` validates the whole layout, paths, caps and source tails. Optional skills are never prerequisites: supported source/static evidence suffices for their mechanics, install nothing. Hard capability/approval gates still block their dependent work; missing Figma access never permits design-code approximation.

| Knowledge folder / file | Read it for |
| --- | --- |
| `references/INDEX.md` | the 16 knowledge folders, what each owns, and the one-folder routing rule |
| `references/<knowledge>/deps.md` | each folder's local knowledge, optional depth, prerequisites, cross-links and evals |
| `references/cykeek/references/process.md` | every task — eight gates/receipt; onboarding choices, workspace map/coverage; live tool recipes, scheduling/discovery/write path; loops, Frame/Triage, dispatch, stops, resume; evolution: capture, thresholds, promotion of lessons |
| `references/design/design.md` | the design gate, then UX and hierarchy, direction, tokens, copy, responsive; the measured window and its card; the system — its source of truth, one change, components |
| `references/design/references/ui-traps.md` | the trap catalogue — 95 behaviour traps in four buckets, each cited by ID |
| `references/motion/motion.md` | whether to animate, curves, choreography, gestures, the motion audit, cloning a reference |
| `references/motion/references/motion-stack.md` | GSAP mechanics, ScrollTrigger, and a scroll-driven page — the score, the shapes, the devices, the timeline, the diagnosis |
| `references/motion/references/graphics.md` | WebGL and shaders, SVG and Lottie, ASCII, page transitions |
| `references/glass/glass.md` | glass and Liquid Glass — Apple layer/color/accessibility scope first, then custom optics, CSS, shader and library paths |
| `references/apple-design/apple-design.md` | Apple HIG review/redesign — current sources, platform scope, five lenses, focused checks, heritage and code audits |
| `references/code/code.md` | the code gate, the zero-comment rule, the ladder, the moments, changing code, debugging, Rust builds, React, tests, migration, versioning, release and its changelog |
| `references/infra/infra.md` | building and shipping — the gate, containers, CI, Kubernetes, structured logging, deploy strategies, config and secrets, hooks, docs, the traps |
| `references/integrations/integrations.md` | external systems — API auth and retries, webhook verification, database access, vendors, the traps |
| `references/rust/rust.md` | the Rust domain — borrowck by E-code, interior mutability, async and cancellation, types as proof, performance, the FFI boundary, the domains and the twelve Rust traps |
| `references/gpui/gpui.md` | the native design system — the mental model, tokens with a mechanism each, components and states, focus and keys, lists, frames, tests, the twelve GPUI traps |
| `references/rune/rune.md` | the Rune UI framework, separate from GPUI — the gate, the mental model, the pinned rev, state and view, tokens, motion, input and windows, accessibility, performance, headless proof, platform delivery, the traps |
| `references/cykeek/references/review.md` | reviewing a change, a design review against the thirteen criteria, auditing a repo, the `shortcut:` ledger |
| `references/security/security.md` | a security audit or question — the gate, the verdicts, the coverage ledger, the classes by surface |
| `references/cykeek/references/agents.md` | splitting across agents, the research card, git — the gate, the message, the attribution scrub |
| `references/cykeek/references/context.md`, `references/cykeek/references/workspace.md` | chunks, index, fork and cache TTL; the `.cykeek/` tree, run directories, names, retention and clean check |
| `references/design/references/platform.md`, `references/android/android.md` | Figma/component libraries; Android intake, exact official task routes and ordered specialist workflows |
| `references/design/references/ui-sdk.md` | the behaviors library — compose, build the missing primitive, make the interface agent-ready, test it, the ten traps |
| `references/windows/windows.md` | a Windows app or product — the three-answer gate, the toolchain audit, packaging and identity, signing, XAML mechanics and landmines, launch verification, the WinDbg ladder and the ten triage rows |
| `references/domain/domain.md` | domain modelling and data systems |
| `references/rea/references/rea-targets.md` | authorized shipped-artifact investigation; resolve one target, preserve identity, route by format, qualify coverage and static/runtime claims |
| `references/rea/references/rea-evidence.md` | evidence identity and parent links, coverage, claims, unknowns, recovery and verified cleanup |
| `references/rea/references/rea-environments.md` | consent, secrets, web/desktop capture, persistence, grading, export and fresh replay |
| `references/rea/references/rea-development.md` | investigation-tool bug fixes, analysis optimization, served contracts, CI protection and changelog attribution |

## The routing table

Rows name artifacts, not skills; the third column is optional depth, never a precondition. Precedence: user > project `AGENTS.md`/`DESIGN.md` > this skill > hub > installed skill. REA applies to authorized shipped artifacts or runtime behavior, not complete-source work. Before execution, name target, action, side effects, cleanup owner and finite stop; static permission never grants runtime/live access. Preserve producer/parent IDs, provenance, coverage and unknowns; partial evidence proves neither absence nor equivalence. Timeout/cancel never proves cleanup. Environment replay needs consent, protected secrets, seed/end/near-miss grading, persistence and a fresh witness. Development needs independent expected results, base-failing regression, controlled CI perturbation, equivalent-task measurements and verified credits. No engine means UNVERIFIED runtime claims, not installation.

| Task | Read | Then, if installed | Never |
| --- | --- | --- | --- |
| Any task; setup/refresh/audit; tool discovery or reconnect | `references/cykeek/references/process.md` § The eight gates, § Receipt; onboarding: § Setup; tools: § Discovery and the write path | — | domain first, guessed schemas, source moves during setup, audit writes or catalog presence called verified |
| "What changed?" or "show me" | `references/cykeek/references/process.md` § Stops | — | a summary with no file and no proof |
| A gate failed, or the user says it is wrong | `references/cykeek/references/process.md` § Stops, what sends it back | — | patching until it looks better |
| "I don't know what it should look like" | `references/cykeek/references/process.md` § Frame and Triage, Prototype; `references/design/design.md` § Figma approval | `prototype`, `frontend-design` | code variants/picker before explicit Figma confirmation |
| "This codebase is a mess", legacy or unfamiliar code | `references/cykeek/references/process.md` § Frame and Triage, Untangle | `untangle-codebase`, `working-effectively-with-legacy-code` | page-by-page tidying |
| "You keep getting this wrong" | `references/cykeek/references/process.md` § Frame and Triage, Capture | `learn-taste` | fixing the code instead of the rule |
| Session learning, heartbeat or evolve | `references/cykeek/references/evolution.md` § Capture, § Thresholds, § Promotion | `learn-taste` | a hub write outside the reviewed PR, a main push or a raw transcript |
| Any new/unconfirmed screen or revision to a confirmed design | `references/design/design.md` § Gate, § Figma approval, then its kind | mandatory Figma companion mechanics via installed skill/server resource | design code, prototype, scaffold or token writes before scoped approval |
| New marketing page or site | `references/design/design.md`, then `references/motion/motion.md` | `design-taste-frontend` | `unslop-ui` in the same turn |
| Dashboard or app screen | `references/design/design.md` § UX | `frontend-ui-engineering` | `frontend-design` |
| Closing pass on copy and charts | `references/design/design.md` § Copy | `unslop-ui`; `taste-copywriting` for copy alone | `design-taste-frontend` |
| Design review, or Apple HIG review/redesign | `references/cykeek/references/review.md` § Design review; Apple HIG: `references/apple-design/apple-design.md` § Gate, § Sources, § Five lenses; read/cite current Apple pages, else UNVERIFIED | `checklist-design`; `apple-design` for matching Apple HIG scope | `web-design-guidelines`; Apple-only conventions on non-Apple targets |
| Polish one component interaction, or a code-level UI and accessibility audit | `references/design/design.md` § UX | `emil-design-eng`, `web-design-guidelines` | `checklist-design` |
| Desktop software/app scale, title-bar dragging, a web app on a phone, or a layout that breaks at the measured window | `references/design/design.md` § Window; web: § Responsive | `mobile-native` for web only | an OS scale override, deferred window dragging, a resize to match a screenshot, or a re-probe per capture |
| Worst-case data and edge cases | `references/design/design.md` § UX | `break-ui` | `checklist-design` |
| A UI pattern that must not ship, or a finding that needs its ID | `references/design/references/ui-traps.md`, cited from `references/cykeek/references/review.md` § Design review | `break-ui` | a trap named without its ID |
| A design system to build, migrate or change | `references/design/design.md` § System, § One change, § Components | `shadcn` | a starter system the product does not call for |
| One animation on the web | `references/motion/motion.md` § Whether, § Curves | `animate` | `animate-expo` |
| GSAP is the project's library, in plain JS or React/Next | `references/motion/motion.md` § Curves, `references/motion/references/motion-stack.md` § GSAP | `gsap-core`, `gsap-timeline`, `gsap-react` | a GSAP answer before the gate, `.delay()` chains, or a tween without `ctx.revert()` |
| Scroll reveals across a set of sections | `references/motion/motion.md` § Curves, § Choreography; then `references/cykeek/references/agents.md` § Contract | `find-animation-opportunities` | animating every section by default |
| A scroll-driven page or sequence, asked for by name | `references/motion/references/motion-stack.md` § The scroll score | — | a section plan before the score |
| GSAP ScrollTrigger on that page | `references/motion/references/motion-stack.md` § ScrollTrigger | `gsap-scrolltrigger` | a trigger on a timeline child, or `scrub` with `toggleActions` |
| A video, gif, still or link the user wants matched | `references/motion/motion.md` § Clone | `reanimate` | cloning from a still, or one pass called a match |
| Several things moving at once | `references/motion/motion.md` § Choreography | `choreograph` | `animate` alone |
| Drag, swipe, sheet, drawer | `references/motion/motion.md` § Gestures | `gestures`, `apple-design` | both at once |
| Micro-interactions, and their reduced-motion tier | `references/motion/motion.md` § Curves, § Gestures | `micro-interaction`, `accessible-animation` | animating width/height instead of scale, or an all-or-nothing kill switch |
| Route, page or shared-element transitions | `references/motion/motion.md` | `vercel-react-view-transitions` | hand-rolled `AnimatePresence` routing |
| One animation in React Native | outside this skill's scope — say so | `animate-expo` | `animate` |
| Motion drops frames | `references/motion/motion.md` § Audit | `animation-performance` | `review-animations` |
| Audit motion in a diff or a codebase, find where it should exist, or name an effect | `references/motion/motion.md` § Audit | `review-animations`, `improve-animations`, `find-animation-opportunities`, `remove-animations`, `animation-vocabulary` | `animate`, or an audit that names no unit |
| WebGL, GLSL, Three.js, R3F, GLTF, particles, flow field or constellation | `references/motion/motion.md` § Whether, `references/motion/references/graphics.md` § WebGL | `shader-glsl`, `threejs-animation`, `particle-system` | GPU before the gate, or two skills in one turn |
| A GLSL shader, GPU transition, Three.js scene, camera move, GLTF blend, instancing or R3F | `references/motion/references/graphics.md` § Shaders, § WebGL | `shader-glsl`, `threejs-animation` | hand-rolled noise for a full-screen effect, or `scene.remove()` as cleanup |
| Particle, confetti, snow, flow field, connected dots, GPU `Points` | `references/motion/references/graphics.md` § WebGL | `particle-system` | O(n²) pair checks past ~300 particles |
| SVG draw-on, path morph, animated icon, Lottie or dotLottie | `references/motion/references/graphics.md` § SVG and Lottie | `svg-animation`, `lottie-animation` | raw `d` morph with mismatched point counts, or re-exporting per brand |
| A glass panel, bar, sheet, lens, or "Apple-like" material | `references/glass/glass.md` § Gate, § Apple scope, § Material; custom optics: § Bevel or § Library | `glisse`, `glassmorphism` | glass in Apple's content layer; CSS frost called native Liquid Glass; noise as refraction |
| An ASCII field, or a Next page transition | `references/motion/references/graphics.md` § ASCII, § Page transitions | `ascii-animation`, `page-transition-animation` | square-pixel sampling without cell-aspect correction, or `layout.tsx` for per-route enter |
| Any code change, before the first line | `references/code/code.md` § Gate, § Runtime evidence, then § Comments before handback | `clean-code`, `code-complete` | an unanswered gate, unread logs, or a comment where a name belongs |
| A fix growing past its problem, a smell, a cleanup, or "this is over-engineered" | `references/code/code.md` § Ladder, then § Changing code | `ponytail`, `refactoring`, `refactoring-guru` | rewriting, or planning the bigger version first |
| A bug, a failure, a wrong result | `references/code/code.md` § Debug | — | a fix before the cause is named |
| Boundary, layering, module, hardware-directory or API shape | `references/code/code.md` § Moments | `a-philosophy-of-software-design`, `clean-architecture` | pattern-first, or device access outside `hardware/` |
| React diagnostics before commit | `references/code/code.md` § React | `react-doctor` | prototype delivery |
| Production failure handling, or tests that guard nothing | `references/code/code.md` § Release | `release-it`, `prune-tests` | prototype delivery |
| A Rust crate, binary, workspace, or a build failure — borrowck, lifetime, trait bound, `E0xxx`, an async or FFI boundary | `references/code/code.md` § Rust for the loop, then `references/rust/rust.md` § Ownership or § Async for the cause | `clean-code`, `rust-skill` | a `.clone()` added to satisfy the borrow checker, or an API recalled from memory |
| A GPUI window, view, component or token, or an app's focus, keys, lists, frame pacing and tests | `references/gpui/gpui.md` § The gate, § Tokens, § The component, § Interaction, § Frames, § Testing | `gpui-test`, `gpui-bench` | a web mental model ported to native, a raw px, or an unvirtualized list |
| A Rune window, view, component or token, or an app's state, motion, headless checks and delivery | `references/rune/rune.md` § The gate, § State and view, § Motion, § Headless proof, § Platform delivery | `build-rune-apps` | a GPUI API recalled as Rune's, an unpinned Rune rev, or a compile called verified |
| Review a diff, a commit or a PR, or audit a whole codebase | `references/cykeek/references/review.md` § A change, § Receiving, or § A repo | `ponytail-review`, `ponytail-audit` | a finding with no concrete case, or file-by-file reading with no ranking |
| Where we deferred something, and the trigger to revisit | `references/cykeek/references/review.md` § The ledger | `ponytail-debt` | treating a named limit as a bug |
| A security audit, pen test, "find vulnerabilities", a security question, a triage, report files requested, or a change to auth, sessions, permissions, uploads, payments or secrets | `references/security/security.md` § Gate, § Verdicts, then § Classes | — | a finding with no principal, control or crossed boundary; a severity on an unproven claim; or probing a live system |
| Investigate an authorized binary, app, APK, firmware, archive or shipped web artifact | `references/rea/references/rea-targets.md` § Scope and gate, § Resolve the target, § Route by artifact, § Preserve identity, § Static and runtime boundaries, § Format limits, § Proof | `reverse-engineer-anything` | REA for complete source, unauthorized access, or runtime from static permission |
| Preserve, compare or recover investigation evidence | `references/rea/references/rea-evidence.md` § Record identity, § Coverage, § Claims, § Recovery | `reverse-engineer-anything` | absence/equivalence from partial records, or cancellation called cleanup |
| Capture or replay a web/desktop task or agent environment | `references/rea/references/rea-environments.md` § Consent, then § Web recording or § Desktop capture, § Witness | `reverse-engineer-anything` | unconsented state, secrets in chat, or replay without a fresh witness |
| Fix an investigation-tool bug or design its public tool contract | `references/rea/references/rea-development.md` § Bug fixes or § Tool design | `rea-bug-fix`, `rea-tool-design` | fixture-shaped behavior, false-green tests, or guessed served schemas |
| Optimize analysis cost or audit investigation CI/tests | `references/rea/references/rea-development.md` § Analysis optimization or § CI and tests audit, § Measurement | `rea-analysis-optimization`, `rea-ci-tests-audit` | incomparable tasks, unmeasured savings, or an audit without perturbation |
| Write an investigation-tool changelog | `references/rea/references/rea-development.md` § Changelog, then `references/cykeek/references/agents.md` § Git | `rea-changelog-update` | unverified credits or publication without permission |
| Android app/module or explicit Android request, not a web mention | `references/android/android.md`: inspect module/stack/surface, select exact task route; follow its prerequisites, ordered workflow, relevant references, troubleshooting and verification; preserve project versions, prove only exercised targets | exact `android/skills` specialist from § The official routes, if installed; else retrieved official source/docs, no installation | wildcard skill selection, API from memory, unrelated upgrades, phone defaults on other surfaces, catalog coverage called device proof |
| A Windows app, installer, MSIX, package identity, Store submission, or a framework's Windows packaging — `Package.appxmanifest`, `winapp.yaml` or `net*-windows` present, or the user asks for one | `references/windows/windows.md` § The gate, then § Packaging and identity or § Signing | `winui-app`, `winapp-package`, `winapp-signing`, `winapp-identity` | a WinUI or WinRT claim from memory, or the packaged and unpacked paths mixed in one workflow |
| A Windows crash, hang, bugcheck or dump | `references/windows/windows.md` § Debugging | `windbg-diagnostic-method`, `windbg-*-triage` | a fix before the dump's kind, symbols and build are named |
| shadcn components, a UI library to choose, `@ui-sdk/*`, an interface an agent must drive, or toasts | `references/design/references/platform.md` § Libraries, then `references/design/references/ui-sdk.md` § Paths | `shadcn`, `pick-ui-library`, `ui-sdk`, `ask-sonner` | loading both, or a hand-rolled `role=` next to an installed package |
| Prepare/revise a design in Figma | `references/design/design.md` § Figma approval; `references/design/references/platform.md` § Figma § Gate | `figma-use`, `figma-generate-design`; server resources if absent | silent new file, skipped system lookup, code-first proposal |
| Implement/restore an unchanged approved Figma source | `references/design/references/platform.md` § Figma | `figma-design-to-code`; server resource if absent | stale/unscoped approval or screenshot-only implementation |
| Task-sized delegation, independent investigation/build/review or artifact cleanup | `references/cykeek/references/agents.md` § Contract, after the domain row | subagent tools, if present | two writers per file, self-grading, language drift, or serial work without the required approval |
| Integrate a library or technique you do not know, or "how do other sites do X?" | `references/cykeek/references/agents.md` § Research card, before the domain row | `find-skills` | writing the API from memory, or copying the look instead of the structure |
| Build/run/capture, log inspection, or cleanup after testing/review | `references/cykeek/references/workspace.md` § Runs, § Retention, § Cleanup | — | unreadable/stale logs, unowned artifacts, or broad deletion |
| Structured logs, or a build/pipeline/container/deploy/environment/secret/README | `references/infra/infra.md` § Gate, then § Logging or § Build, § CI, § Run, § Release, § Config, § Docs | `logging-best-practices`, `docker-wizard`, `cicd-pipeline-builder`, `k8s-generator`, `deployment-manager`, `environment-manager`, `git-hooks-manager` | secrets in logs, a schema rewrite without need, or production access without approval |
| An external API, a webhook, a database or a vendor MCP | `references/integrations/integrations.md` § Gate, then § APIs, § Webhooks, § Data or § Vendors | `api-connector`, `database-query`, `aident-skill` | a key in the source, a write with no idempotency key, or a query with no limit |
| A long session, or a task repeating what an earlier one read | `references/cykeek/references/context.md` § The chunk, § Read | — | re-reading a hub a live chunk covers |
| Any commit, amend, push, version bump, changelog entry, tag or release | `references/cykeek/references/agents.md` § Git, `references/code/code.md` § Versioning | — | a commit nobody asked for, or a bump decided by the size of the diff |
| Domain rules, services or data flows | `references/domain/domain.md` | the four DDD skills, `patterns-of-enterprise-application-architecture`, `designing-data-intensive-applications` | any UI task |
| An installed skill, or one I do not have | `AGENTS.md` §15 before its first command; the reference above it still governs | `find-skills` | — |

## Visual tests

A build that compiles and a suite that passes prove the code runs. They prove nothing about what it looks like. So every visual target is a test case in the same suite as the code tests, and it blocks completion exactly the way a red unit test does.

| ID | Stop | Window | Assertion | Status |
| --- | --- | --- | --- | --- |
| V1 | `/pricing` | 1536×824 @1.25 | three tiers, 24px gutters, equal card heights | PASS |
| V2 | `/pricing` | 390×844 @3 | tiers stack, no horizontal scroll | FAIL |
| V3 | hero CTA hover | 1536×824 @1.25 | hover fill, press feedback, no layout shift | UNVERIFIED |

A window is measured, never imposed: `innerWidth × innerHeight`, `devicePixelRatio`, the zoom, the surface chrome and the theme, written down before the capture and named in the cell — `1536×824 @1.25 · Chrome`; one call settles it on the web: `[innerWidth, innerHeight, devicePixelRatio, visualViewport.scale]`. A 1536-px screen at 125% zoom reports 1229 CSS px, so a layout that switches at 1280 has already switched, and the number belongs in the cell as the window reports it, not as the screen is sold. Capture the product in the windows it is actually used in; never resize it to a number it never runs at, because the layout you then judge is a layout nobody sees. The ladder's widths are design states to check, and the measured window is the proof. A delta is fixed in the rule the window exposed, never in a media query, a `clamp()` or a breakpoint invented so a screenshot matches its case. Android proof names the actual surface, window/density/font/input and supported emulator, device or host-render path; window classes apply only where relevant (`references/android/android.md` § Prove it). On Windows it is the window in px, the DPI scale and the theme, rendered through the installed package — `references/windows/windows.md` § Launch verification and testing. One probe per session, not per capture: the numbers live in a card (`references/design/design.md` § Window) that every case and capture cites, until the process is killed or the window, zoom or theme changes.

Three states and no others: PASS, FAIL with the measured delta, UNVERIFIED with the missing capability. A suite holding a single FAIL or a single UNVERIFIED is a failing suite. There is no mostly done.

**The gate.** Three conditions, all required: the build is clean, the code tests pass, and every V case reads PASS or has been approved. Tests satisfy one of the three.

**Two exit conditions, and only two.**

1. **Match** — every V case reads PASS.
2. **Approval** — explicit user acceptance of remaining implementation deltas: date/reason/stop in DESIGN profile and HEARTBEAT. This is post-code acceptance, never a substitute for § Figma: the gate; a revised design first returns to Figma confirmation, then code.

Silence is not approval. A green build is not approval. "Tests pass" is not approval. An agent that has not seen the page has not finished, however clean the diff. **Plateau.** If two consecutive rounds reduce no delta, stop and bring the list to the user — which cases, which window, what was tried — as a question rather than a handoff. That is the only way a round ends without one of the two conditions above. **Show it.** A visual claim travels with its capture: the measured window on the line above the image, the delta in the sentence below it, two images at most — the case that moved and the one that is riskiest. A described screenshot is a claim about an image nobody saw.

**The loop.**

1. Turn the Frame/attachment into numbered cases: one observable assertion each.
2. Discover the surface, and mark unmappable cases UNVERIFIED.
3. Dive the stops in order — reached the way a user would, by nav, hash or scroll — capturing each separately. A single full-page screenshot is not a dive.
4. Read the capture back before judging it: against the window card — its numbers, DPR, theme, scroll position — and the one thing in the image you did not expect. Then record PASS or the measured delta — two numbers where they differ. The expectation is a hypothesis; the capture is the evidence.
5. Fix only parity deltas against confirmed source, in the exposed layout rule, never a screenshot-tuned breakpoint. Any design revision first returns to Figma proposal/confirmation; unchanged approved restoration reuses revalidated scoped evidence.
6. Re-dive from the first case. A fix at one stop routinely breaks another.
7. Repeat until one of the two exit conditions holds.

Never edit a case to match the result. When the reference and the implementation disagree, the reference wins and the deviation is reported. **Across sessions:** the case list and its statuses live in `.cykeek/verify/<task-slug>.md`, so a later session resumes the same cases instead of redefining them — that is what makes the loop recursive rather than merely repeated.

## Non-negotiables

These hold even when no skill is loaded. Keep the list at twenty lines; the long form belongs in `DESIGN.md`. **A session that acted without a receipt is a FAIL, however good the output** — the receipt is the only evidence that the rules were read rather than remembered.

**Design.** § Figma: the gate precedes every design-code write: new/unconfirmed screens and revisions require a shown Figma proposal and explicit scoped user confirmation; unchanged approved restoration reuses recorded evidence. No prototype/setup/assumption exemption. Five answers/card at `references/design/design.md` § Gate. One job/action/hierarchy, every state; no decorative eyebrows, numbering, badges, arrows, stripes or filler subtitles. One accent, no default violet; ≤2 typefaces, size-specific tracking, body ≥16px, 60–75-character measure, 4/8pt spacing, equal optical edges. Hierarchy by size/weight/space/contrast, not boxes/shadows; real content/product UI.

**Motion.** `--ease-out: cubic-bezier(0.23,1,0.32,1)`, `--ease-in-out: cubic-bezier(0.77,0,0.175,1)`, `--ease-drawer: cubic-bezier(0.32,0.72,0,1)`. Never `ease-in` on UI, never built-in `ease-out`. Press 100 to 160ms, tooltip 125 to 200, dropdown 150 to 250, modal, drawer, sheet and toast 200 to 500, everything else under 300ms. `transform` and `opacity` only. Never `scale(0)`. Never `transition: all`. Anything seen 100+ times a day, and anything keyboard-triggered, gets no animation. Stagger 30 to 80ms, non-uniform, never on high-frequency UI. Exits mirror entrances and are shorter. Reduced motion is fewer and gentler, not zero. A scroll-driven page answers `references/motion/references/motion-stack.md` § The scroll score before its first section — four to seven beats, one peak, one shape, four device families and never the same one twice in a row — and proves itself with frames at scroll positions, never one screenshot.

**Code.** Server components by default, `use client` at the leaf. No state updates inside rAF, pointer or scroll handlers. No `useEffect` for derived state. Stable keys. No comments in the source — not a header, not a `TODO`, not commented-out code, and the four a tool reads are `references/code/code.md` § Comments. Explicit media dimensions. Virtualize or paginate past 100 rows. Semantic, labelled, keyboard-reachable, focus-visible, contrast 4.5:1 or better, touch targets 44 by 44. `min-width: 0` on flex text columns, `overflow-wrap: anywhere` on emails and URLs, `tabular-nums` on changing numbers, `Intl` formatting for numbers and plurals. Never `dangerouslySetInnerHTML` with user data. A task is not done until it has been rendered and compared at 1440 and 390 — passing tests is the prerequisite, not the conclusion. Before the first line: the five answers at `references/code/code.md` § Gate, and the receipt at `references/cykeek/references/process.md` § Receipt. Commits stay local until the user asks for a push: one per logical change, a follow-up edit amends it, the message says why, and no agent signs it.

## What `AGENTS.md` contains

Sixteen sections, numbered 0–15, in this order. Cap 240 lines.

0. **Rules card** — twelve lines: precedence; receipt; code/design gates including hard Figma-first approval for new/unconfirmed screens and design revisions, no design code/prototype/scaffold/tokens before scoped confirmation; English-only prose across restarts, preserve quotations/identifiers/raw evidence/localization, explicit scoped overrides propagated, language checked before send/accept; dev-log/delegation/cleanup/never-list; full re-read at start/compaction/report/fail/correction. Paste into assignments; return language drift.
1. **Header** — what the file is, precedence of user instructions over the project contract, how to regenerate, and one resolved line `Reference library: <absolute path to the installed cykeek folder>` so every routing row's `references/...` path can be opened from this project without invoking the skill. Resolve it once at setup from the install location and write it literally, never `~/.agents/...` and never a guess.
2. **Goal and facts** — goal, audience, done, exclusions; stack/versions, scripts, directories, UI/styling/motion, delivery mode, contract version and manifest; software adds development environment, readiness/run command, readable logs/query and cleanup owner; documentation-only records runtime n/a with reason.
3. **Session start** — this file (240), HEARTBEAT status/pending (40), state (10), context index (12), capability (16), `references/INDEX.md` when routing, then act. Revalidate task-relevant tools for this session/resource; `verify/tools.md` holds exact recipes/checks, connection never proves operation. Ordinary work reads one knowledge folder at named sections; changed inputs invalidate dependents. Restate goal; use proven OS/write path. UI reads DESIGN profile/ledger and revalidates scoped Figma confirmation before design-code dispatch/resume; drift blocks affected writes. Non-visual inspection/pending contracts may proceed; audit-only writes nothing, yet dispatches read-only workers/reviewer after the subagent probe.
4. **Working loop** — eight gates (`references/cykeek/references/process.md` § The eight gates): orient, frame (≤15-line Frame + decomposition, Triage inside), route (INDEX then one knowledge folder; Figma approval first for design work), contract (approval identity/scope, cited skill sections/assertions/caps), slice (one writer/file; orchestrator combines), prove (orchestrator combines; independent reviewer checks combined artifact/diff vs Frame/cited sections at gate 6), show (curation + independently verified cleanup), close. Every request, including trivial and audit-only, runs decompose → assign cited references/assertions/caps → dispatch ≤3 workers → combine → independent reviewer → delta loop if FAIL → curate; audit-only uses read-only workers/reviewer, zero writes/records. Serial only on exact `run it serially`, independent review still required. Fresh correlated software logs independently read; cleanup worker after testing/review and acceptance, no blind deletion. Outcome first; compact phase/status/result/evidence tables, no routine narration/invented metrics. Failed gates return by name; compression never skips approval/proof.
5. **Routing table** — the active subset, three columns: the task, the `references/` file to open, and what never to do here. One reference per task, opened when its row is reached; a matching skill may be opened afterwards for depth, and its absence changes nothing.
6. **Ordering rules** — four or five project-specific sequences. Every design change: supplied/existing Figma link else ask canvas link, inspect/reuse system, prepare in Figma, show link/render, iterate to exact scoped user confirmation, persist identity, node spec, code, render/delta, independent recount. No silent file creation or absent/conflicting-system starter invention.
7. **Non-negotiables** — twenty lines: receipt/code/design gates; mandatory per-request pipeline (Frame/decompose → assigned workers → combine → independent reviewer at gate 6 → curation), audit-only read-only workers/reviewer with zero mutations, exact `run it serially` fallback only with independent review; Figma approval cannot be bypassed by Frame/continue/green tests/prototype/picker/one-stop/compression/assumptions. Strict language, scoped delegation, isolated dev/log proof, allowlisted cleanup. Feature owns module/check; entry composes; `hardware/` owns explicit open/bounds/error/teardown, no private cross-feature/import-time device access. Desktop apps: 100% default app scale; labelled keyboard-accessible Settings > Display 100/125/150/200%, persist/reset; preserve OS DPI/accessibility text; first-build title-bar drag excludes controls, refreshes after layout/resize/scale/DPI; never alter OS settings (`references/design/design.md` § Window). Shared contracts tracked; `.cykeek/` local; no automatic commit/push.
8. **Gates and definition of done** — per class; independent Figma-approval/identity/scope check before design code, then runtime/language/cleanup evidence or blocked. Design approval differs from task APPROVED/SHIPPED; neither permits commit/push. Desktop fresh-profile 100% app scale, selector switch/persist/reset, accessibility text, native drag/caption/embedded controls after resize/app-scale/DPI, real-window proof; app scale separate from OS DPI, available Windows DPI modes (`references/design/design.md` § Window). Missing access/logs UNVERIFIED, never silent PASS.
9. **Never** — the automatic blocks: an unasked commit or push, an agent trailer, an edit outside the markers, an install, an unverified ship, a `.cykeek/` artifact in a commit; the three contract Markdown files are shared, not blocked.
10. **Heartbeat** — when to capture, when to promote, which file to edit.
11. **Verification** — preflight/pointer/manifest/cases/ledger/authorized commit readback; Figma approval identity = fileKey/nodes, reviewed revision or capture, scope, exact user confirmation/date; DESIGN profile and task ledger agree, current source unchanged, scoped workers receive it. Agent-authored "approved" is no evidence. Contracts not ignored, `.cykeek/` ignored/untracked; module/hardware boundaries, isolation exercised; fresh logs/correlation/redaction/stdout/exit codes; English-only after restarts, explicit overrides propagated; cleanup paths/bytes/reasons/links/diff/smoke; REA identity/coverage/authorization/protected evidence/fresh replay, no runtime claim from docs.
12. **Orchestration** — orders/assertions, seven task states PLANNED–SHIPPED, ledger; ≤15-line Frame, 40-line contract, ≤12-line assignment, ≤8-line worker/reviewer outcome, ≤5-line show/curation; 3 rounds/assertion, 3 rows/batch, ≤3 active workers, 1 writer/file. Orchestrator owns Frame/decomposition, routing, contracts, combine, reviewer dispatch, acceptance, cleanup dispatch, curation; never builds/grades. Every request dispatches workers after one subagent probe; reviewer is distinct from all builders, runs at gate 6 after combine against Frame/cited skill sections, retests failures and gates ACCEPTED; cleanup verification is separate and read-only. Audit-only uses read-only workers/reviewer, zero writes/records/mutations, skips write probe. Design-code dispatch/resume first validates/carries scoped Figma approval; revisions/drift block affected rows, proposal/read-only rows may proceed. Automatic bounded cleanup after review/accepted release, independently verified. Reuse workers until task approval; exact `run it serially` only, independent review still required; orchestrator commits only if asked.
13. **Research** — when a request names a technology the agent cannot state from memory: the card at `.cykeek/research/<slug>.md` with its nine slots, the source ladder, the five-query cap, the spike before integration, and the rule that no dependency enters without a version, a licence and a cleanup path.
14. **Absorbing a shared skill repo** — manifest before bodies: name/version/licence/scope; inventory every skill's path and lines in `verify/absorb-<domain>.md`; classify rule/mechanism/trap/route or record exclusion; allocate each decision to one hub section; compress, route as optional depth, prove coverage against source comments and initialize each skill through §15. No copied engines or dependencies.
15. **Initializing an installed skill** — before its first command: read frontmatter plus available plugin/marketplace manifest; record `name@version` or `unknown@0`; name owning hub section and destination; enforce user > project > this skill > hub > installed skill; check binaries/packages/endpoints without installing; state `skill: <name>@<version> · hub: <section> · adds: <mechanism> · refuses: <policy>`; append date/skill/version/hub/addition to `.cykeek/verify/skills.md`, once per activation. A persona is a lens, never policy.

Wrap the generated region in `<!-- cykeek:begin -->` and `<!-- cykeek:end -->`.

## What `DESIGN.md` contains

A system, not a mood board. Fifteen sections, cap 300 lines.

| # | Section | Content |
| --- | --- | --- |
| 0 | Design card | twelve lines at the top, the template at `references/design/design.md` § Card: kind, what is sold, one action, the one thing, palette and type rules, refusals, widths, states, review mode, and the `Design card v1 · <date>` line every return cites |
| 1 | Principles | six named principles, each with the decision it forces |
| 2 | Reference profiles | source, ratios, deviations/stops; Figma approval status, link/fileKey/nodes, reviewed revision or capture, exact scope, verbatim user confirmation/date, drift/revalidation; same identity in task ledger; absent/conflicting system is a gap/question, not invented tokens |
| 3 | Colour | neutral/accent/semantics/contrast/prohibitions — extracted `file:line` or confirmed Figma source; absent/conflicting values are gaps, not starter invention |
| 4 | Type | faces/scale/tracking/leading/measure/numerals — extracted or confirmed Figma source; pending new-system decisions stay gaps/questions |
| 5 | Space and grid | 4/8pt scale, container widths, columns per breakpoint, optical edges |
| 6 | Elevation and surfaces | radius scale, border versus shadow, one elevation accent |
| 7 | Motion tokens | three curves, duration ladder, spring defaults, frequency gate, stagger budget |
| 8 | Iconography | stroke, size, optical alignment |
| 9 | Density modes | comfortable and compact, for dashboards |
| 10 | Responsive ladder | the rules below; desktop software/apps instead require 100% default app scale, labelled keyboard-accessible Settings > Display choices (100%, 125%, 150%, 200%; persist choice/reset to 100%), OS DPI kept separate, accessibility text scaling preserved, first-build native title-bar drag regions excluding controls and refreshed after layout/resize/app-scale/DPI changes, with real-window acceptance cases (`references/design/design.md` § Window) |
| 11 | Component contracts | the seeded index at `.cykeek/components/index.md` — one canonical per family, with its path — plus the schema |
| 12 | Composition patterns | page, dashboard shell, auth, empty, error, loading |
| 13 | Content voice | plain language, forbidden filler, heading and CTA conventions |
| 14 | Acceptance checks | pre-code Figma confirmation/revalidation, separate from task acceptance; numbered V cases: stop, measured window, assertion, status |

A component spec is written **before** the component is coded, one file each, sixty lines: purpose, anatomy, tokens consumed, states (default, hover, press, focus, disabled, loading, empty, error), responsive behaviour per breakpoint, motion, accessibility, anti-patterns, acceptance checks, open questions.

## Responsive ladder

Lives in `DESIGN.md` section 10, summarised in `AGENTS.md`.

- Breakpoints 360, 390, 768, 1024, 1280, 1440+, with a container maximum and gutter per step.
- Type by `clamp()`, tracking and leading corrected per step, body never below 16px.
- Touch targets 44 by 44. Every hover-only affordance needs a press or always-visible equivalent, and hover motion is gated behind `prefers-hover-capable` media queries: `(hover: hover) and (pointer: fine)`.
- Dashboards: sidebar becomes a bottom bar or sheet; KPI grid 4 then 2 then 1; wide tables become card-per-row or horizontal scroll with a sticky first column, chosen per table and never mixed; legends move below the plot; charts reflow instead of shrinking labels.
- Bind the phone fixes: no sticky hover, no tap-highlight flash, `100dvh` not `100vh`, inputs 16px or larger so iOS does not zoom, no pull-to-refresh hijack, safe-area insets on notch and gesture bar.
- Verify every screen in the windows it ships in: 360, 768 and 1440 are the states to check, measured in the real window, never sizes the product is forced into. No horizontal scroll, no clipped control.

## Reference clone protocol

Every dashboard differs: this is a protocol, not a style. First satisfy § Figma: the gate, even for screenshots/live references; no code until scoped confirmation plus step 4. A changed design returns to Figma, never to a code-first sample.

1. **Inventory** — regions, grid, components, chart types, density, colour count, type scale, motion cues. Write what is seen, not what is inferred.
2. **Extract ratios, not pixels** — spacing unit, radius ratios, type steps, gutter-to-container ratio, luminance steps. These become a `Reference profile` block in `DESIGN.md` section 2.
3. **Reconcile in Figma** — appearance follows source; reconcile accessibility, motion and responsive conflicts in the proposal before code. Show any adjusted accents/type/states; confirm the exact revision/scope, never silently adjust then flag at handover.
4. **Spec first** — one `.cykeek/components/<name>.md` per new component.
5. **Build in dependency order** — tokens, primitives, components, shell, screen.
6. **Pixel pass** — side by side at the reference native width and at 390; compare spacing, alignment, radii and weights, not just colour; iterate until the remaining differences are listed rather than hidden.
7. **Record** — profile, deviations and the close-enough decisions go into `DESIGN.md` so the next dashboard starts from what was learned.

Several references produce one reconciled profile. Conflicting references get a named decision, never an average.

## Figma: the gate

**Hard pre-code gate.** New/unconfirmed screens AND revisions to confirmed designs: use the supplied/existing Figma link; otherwise ask for the canvas link and wait, never silently create a file. Inspect/reuse the current system; absent/conflicting components/tokens are gaps/questions, not a starter system. Prepare the proposed screen IN Figma, show its link plus render, iterate until the user explicitly expresses satisfaction/confirms that exact shown revision and scope. Until then no design code, code prototypes, scaffolding or application token writes, including setup.

**Evidence, not a label.** Persist link/fileKey/node IDs, reviewed revision OR identified capture, scope, exact user confirmation and date in `DESIGN.md` reference profile AND `.cykeek/verify/<task>.md`; carry to workers. Revalidate source identity/scope before each design-code dispatch/resume; record drift and invalidate affected approval. Unchanged approved implementation/restoration may reuse that evidence; pure non-visual work, read-only reviews/inspection and setup contract records remain allowed. "Approved" written by an agent, brief acceptance, continue, silence or green tests proves none of this; design approval is separate from task APPROVED/SHIPPED and grants no commit/push permission.

Read `references/design/references/platform.md` § Figma for intake/write/companion-skill mechanics and comparison. Verify MCP read/write/render access (one bounded lazy-discovery attempt); missing required access blocks the dependent work, never screenshot approximation/partial scaffold. Use mandatory Figma skills or server resource fallback, install nothing. MCP prepares/reads designs; browser verifies implementation, separate maps. Prototype/picker/one-stop/compression/assumption rules cannot waive approval; `references/design/assets/picker.html` is untouched chrome, usable only after approval if still needed.

## HEARTBEAT.md — the learning loop

Capture is automatic. Promotion is deliberate. A contract that rewrites itself silently rots within a week.

```
# HEARTBEAT
## Status
session: <date> | last pulse: <date> | pending: <n> | promoted this session: <n>
## Pending
| # | Date | Type | Rule | Target | Evidence |
| 1 | ... | correction | KPI gutters are 8px, not 12 | DESIGN.md section 5 | user said tighter |

## Promotion policy
- Explicit user instruction promotes 1; otherwise 2 distinct accepted sessions or 1 reproduced security/correctness failure; always independent gate-6 review. Project rows stay local; shared KB via `evolve/<slug>` PR, human merge. Show the diff; keep evidence; a contradicting rule supersedes the old one.
```

**Capture rules.** Corrections are always captured — highest signal, no confirmation needed. Confirmations only when explicit: perfect, ship it, yes that is it — never inferred from silence. Decisions with a stated reason become candidates too. An approved visual delta counts as a confirmation: record the case, the stop and the measured window. Five signals, and the spoken one is the minority: an explicit correction, a silent edit to a value the agent wrote, a repeated nudge (record where it landed, not the steps), a revert or a rejected variant, a confirmed non-obvious choice. Filter before writing: would a fresh agent make this mistake on a different component? If a violation can be matched in code, prefer a check — a lint rule, a banned token, a test — because a check runs every session and a sentence in a long file gets skipped. Never capture transient task state, secrets, or anything about installed skills.

**Promotion** writes only inside the `cykeek:begin` and `cykeek:end` markers in `AGENTS.md` and `DESIGN.md`, plus a dated record in `.cykeek/decisions/`. Everything outside the markers belongs to the user.

**Pruning** keeps the log at twenty entries and archives the overflow into `.cykeek/decisions/`.

## Budgets

| Read | When | Cap |
| --- | --- | --- |
| `AGENTS.md`, `HEARTBEAT.md` status and pending | every session, first then second | 240 and 40 lines |
| `.cykeek/state.md`, `.cykeek/manifest.md` | third/every gate; setup/refresh respectively | 10 and 12 lines |
| `DESIGN.md` | only for UI, visual or motion work | 300 lines |
| `.cykeek/verify/skills.md` | an ambiguous route or activation; preserve/move legacy `.cykeek/skills.md` rows | 320 lines |
| `.cykeek/components/<name>.md` | only for the component in hand | 60 lines |
| `.cykeek/verify/<task>.md` | while a verification is open | 40 lines |
| `.cykeek/research/<slug>.md` | while an unknown technology is being integrated | 25 lines |
| `.cykeek/context/index.md`, then one chunk | every session after the pointer, then when its row is reached | 12 lines · 15 lines |
| `.cykeek/runs/<task>/index.md` and its captures | while a build or a run is open | 12 lines · one capture per case per round |
| `.cykeek/verify/capability.md`, `tools.md`, `architecture.md`, `workspace-map.md` | under `.cykeek/verify/`; session/task checks, surface/resource changes; setup map/audit and affected-input refresh, no audit-only writes | 16 lines · one compact recipe/tool · one line/finding · 40-line map linking coverage partitions |
| rules card / design card | before state changes / visual acts | 12 lines / 12 + version |
| code gate / lean ladder (`references/code/code.md` § Gate, § Ladder) | before code / a multi-line fix | 5 answers / first working rung |
| design / scroll / fidelity gates (`references/design/design.md` § Gate, `references/motion/references/motion-stack.md` § The scroll score, `references/motion/motion.md` § Clone) | before visuals / scroll / clone | 5 / 5 / 3 answers + property rows |
| platform / security / git gates (`references/android/android.md` § The gate, `references/windows/windows.md` § The gate, `references/security/security.md` § Gate, `references/cykeek/references/agents.md` § Git) | before platform work / audit or boundary claim / git write | 3 / 5 + ledger per surface / 5 answers |
| show block (`references/cykeek/references/process.md` § Stops) | every stop | 5 lines, one question |
| `references/cykeek/references/process.md`, `references/design/design.md`, `references/code/code.md`, `references/gpui/gpui.md`, `references/rune/rune.md`, `references/cykeek/references/agents.md`, `references/motion/motion.md`, `references/android/android.md`, `references/cykeek/references/evolution.md` | named routing sections only | 300 lines each |
| `references/motion/references/motion-stack.md`, `references/motion/references/graphics.md`, `references/cykeek/references/review.md`, `references/security/security.md`, `references/design/references/ui-traps.md` | named routing sections, or a cited trap | 230, 190, 120, 260 and 140 lines |
| `references/design/references/platform.md`, `references/domain/domain.md`, `references/windows/windows.md`, `references/design/references/ui-sdk.md`, `references/rust/rust.md`, `references/infra/infra.md`, `references/integrations/integrations.md`, `references/glass/glass.md`, `references/apple-design/apple-design.md` | when their routing row names them | 200, 60, 300, 260, 240, 240, 160, 200 and 200 lines |
| `references/cykeek/references/context.md`, `references/cykeek/references/workspace.md` | when their routing row names them | 120 and 140 lines |
| `references/rea/references/rea-targets.md`, `references/rea/references/rea-evidence.md`, `references/rea/references/rea-environments.md`, `references/rea/references/rea-development.md` | authorized investigation, capture/replay or investigation-tool development | 300 lines each |
| installed skills | only when the reference hands off | at most one at once |

If a generated file exceeds its cap, tailoring failed — cut rows, do not cut rules. A hub over its cap is two hubs.

## Common sense, written down

- Infer from the repo first; check HEARTBEAT before re-asking. State ordinary assumptions, never assume a Figma canvas/system/approval or waive its question. Repo/answer conflicts are reported, not silently reconciled into a design. Never let setup become the task: minimum contracts first; design code starts only after § Figma: the gate. No prototype, picker, one-stop or compression exception.

## Before you stop

Seven questions. A "no" is not a note to make later.

- Every act carried a receipt, or the session says which rule it read before acting. Every claim of verified names a measured window and what was actually seen there; every V case reads PASS, or the deviation is recorded and approved with a date.
- Every artifact is indexed under `.cykeek/`; fresh logs inspected where applicable, cleanup independently checked, retained reasons/release conditions or pruned records replace dead links. Nothing was written outside the `cykeek:begin` / `cykeek:end` markers, and nothing was installed.
- `HEARTBEAT.md` holds this session's corrections, or says there were none. The next session can start from the files on disk, without asking me what happened.
- Every request ran decompose → assigned workers → combine → independent reviewer gate 6 → curation; audit-only kept zero writes/records with read-only workers/reviewer; serial only on exact `run it serially` with independent review; language checked; workers released at close; incomplete cleanup blocks close.
