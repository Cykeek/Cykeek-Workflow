---
name: cykeek
description: Set up this project workspace for agents — writes AGENTS.md (the process contract), DESIGN.md (the design system) and HEARTBEAT.md (the learning loop), then keeps them current. Use at the start of a session in a website, dashboard, app or motion project — when there is no AGENTS.md, when it is stale or generic, when a design reference must be cloned 1:1, or when asked to 'set up the workspace', 'lay down the rules', 'onboard the agents', or to capture and apply house rules for design, code and motion. Never edits installed skills or agent config.
compatibility: reasoning-capable and vision-capable model; a browser or screenshot tool for visual projects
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

No `AGENTS.md`: run **Part 1**, seven phases, then stop. Otherwise read `AGENTS.md`, `HEARTBEAT.md` status and pending, then **Part 2**. Agent-authored replies, progress, questions, plans, workspace prose, assignments and outcomes are English-only across sessions, compaction and worker restarts. Preserve caller quotations, identifiers, paths, raw evidence and requested product/localization content; never infer a communication-language switch from them. Only an explicit user override changes it; record scope, propagate it to workers, check before sending, return a drifting report to its worker before acceptance. Outcome first; decisions/blockers only, no routine narration, log dumps or invented progress percentages; use compact tables for multiple phases, statuses or metrics.

## Preflight — before anything else

Runs on every invocation, in both parts, before a question is asked and before a file is written. Six checks, one pass, in this order; check 4 runs immediately before the first dispatch. The first hard failure ends the turn.

| # | Check | Evidence | If missing |
| --- | --- | --- | --- |
| 1 | Reasoning | the model id, plus whatever the harness reports about a reasoning or thinking mode | **STOP** |
| 2 | Image input | one bounded probe: load a small image and read it back. The tool existing proves nothing about the model | **STOP** |
| 3 | Render path | catalog scan for preview, navigate or screenshot, then one smoke call. A dev server the tool cannot reach is not a render path | **STOP** for a visual class, ask otherwise |
| 4 | Subagents | one bounded proof: spawn a child with a one-line task, read its status, cancel it. The shape is any tool that does those three; the tool existing proves nothing | **STOP** at that dispatch — this workflow splits work across agents, and a harness that cannot spawn one runs a different, weaker pipeline. Ask for a harness that can, or the explicit sentence `run it serially`. Setup never splits, so it records `deferred` and finishes. A session that dispatches nothing has skipped gate 4, not chosen inline |
| 5 | The rest of the surface | research (search, fetch, image), MCP servers, the shell | ask once, in one message |
| 6 | Write path | first the line `AGENTS.md` already carries; else the edit tool by shape (`write\|edit\|create\|patch\|str_replace`), else the OS primitive for this shell, proved by one scratch write and a read-back | **STOP** — no file can be written |

The OS costs no call: the shell tool and the shape of the cwd answer it. The scratch probe runs only when the catalog has no edit tool; otherwise the first real write is the probe. A recorded path whose OS no longer matches is stale — re-resolve it and replace the line rather than arguing with it. **The model gates are properties of the model, not the session.** The contract assumes a model that reasons over its own evidence and can see a screenshot; without both, the workspace produced is one nobody can trust. The third stop is plainer: a session that cannot write a file cannot write one.

**STOP** writes nothing and ends the turn:

```
Cykeek will not run in this session: <what is missing>.
- Model: <id, or unknown> — <reasoning not reported | the image probe returned no image>.
- Why it blocks: <the reference and every V case are read in the windows the product ships | the contract is only as strong as the model holding the goal>.
- Fix: switch to a model whose card lists reasoning and image input, then re-run. Nothing has been changed.
```

The probe is owed, not waived: setup writes `deferred` and the first dispatch pays it. The harness stop is flatter — one sentence, and it is the whole turn: **This session cannot spawn subagents. Switch to a harness that can, or explicitly say `run it serially`.** That exact sentence is the user's approval; “continue,” silence or other wording is not. Record the deviation in `.cykeek/verify/capability.md` and `HEARTBEAT.md`. Serial work never permits self-grading: obtain an independent reviewer or leave acceptance UNVERIFIED and blocked.

Name traits, never brands. A model list goes stale; a capability does not. **Ask** is one message for every gap at once, then wait:

```
Cykeek can run here, with one limit:
- no preview — visual cases are measured by DOM and marked UNVERIFIED
Continue, or change the session first?
```

Silence is not yes. A yes becomes an accepted deviation in `HEARTBEAT.md`. **Pass** is one line — `Preflight: reasoning, vision, preview, subagents (probed or deferred), write path — reached.` — then Phase 0.

**Record it twice.** `.cykeek/verify/capability.md`, sixteen lines: model, reasoning, image, render, capture, subagents (`probed`, `absent` or `deferred`), research, mcp, shell, os, write, one evidence line per check, and the date — the session's evidence, re-confirmed on every run. The install path resolved at setup goes into `AGENTS.md` as a literal `Reference library:` line in §1 and into `capability.md` as `library: <absolute path>` — the routing rows name `references/...` files that live there, and an agent without that line cannot open them. The proven write path also goes back into the project's `AGENTS.md` §3, as one line after the first successful write: `Write path: <os> · <chain> · <date>`. Find it with `^Write path:`, replace it in place, never append a second one, never write outside the `cykeek:begin` markers. That line is what stops the next session starting over. If the edit to `AGENTS.md` fails, say so once and continue — the capability file still holds it. A hand-written file with no markers is not touched: the line is proposed in one sentence at close instead.

## Part 1 — Set up a workspace

Seven phases. Run them in order; never skip to writing. This part is one agent's work — each phase consumes what the one before found — so it is never split across workers.

### Phase 0 — Detect, silently

Read the repo before asking a human anything. The filesystem is the first source of truth.

| Look for | Answers |
| --- | --- |
| `package.json`, lockfile, `tsconfig.json` | stack, versions, package manager, scripts, TypeScript or not |
| `Cargo.toml`, `Cargo.lock`, `rune.toml` | Rust crate or workspace; the pinned UI framework and Rune rev (a `rune`/`rune-kit` dependency or `rune.toml`) and its CLI config; with no framework dependency, Rune is offered in the interview, never selected |
| `tailwind.config.*`, `@import 'tailwindcss'` | Tailwind, and which major |
| `motion`, `framer-motion`, `gsap`, `react-native-reanimated` | motion library |
| `app/`, `pages/`, `src/`, `routes/`, the entry files and `**/hardware/` | router and source root; whether a feature owns a file and whether device access sits under `hardware/` — the audit at `references/process.md` § Setup |
| `components.json`, `**/components/`, `**/ui/` | shadcn present; where components live, and the families the index is seeded with |
| `app/globals.css`, `styles/*.css` | where tokens live, and the file:line every extracted value cites |
| `AGENTS.md`, `DESIGN.md`, `HEARTBEAT.md`, `CLAUDE.md`, `.cursor/rules` | existing contract to merge |
| test runner config, dev scripts, logger config | test/run commands, isolated development target, readable log sink and query method |
| `git status` | greenfield or live project |
| `app.json`, `expo` dependency | React Native or Expo |
| browser or preview tools in the catalog | which of navigate, observe, interact, capture exist — see `references/process.md` § Discovery and the write path |

Capabilities come from Preflight, which already ran. The gates left for this phase are about the route: Figma MCP tools in the session, and `node_modules/@ui-sdk/*`. Stop after two hops. A missing config is a fact, not a mystery. A repo with no build and no UI — documentation, a skill, a library — is its own class: say so in one line, and it carries through the brief as `class: non-visual` rather than being forced into a website shape.

### Phase 1 — Interview, in two rounds at most

A form that collects one word per line produces a contract that fits every project and therefore none. The contract is only as good as the problem statement behind it, so ask properly — but once.

**Round 1 — five questions, one message.** Open, not multiple choice, each with the detected default attached so a thin answer is still usable.

| # | Question | What the answer changes |
| --- | --- | --- |
| 1 | What problem does this solve, and for whom? | the goal line every session reads first |
| 2 | What does done look like — the one screen or flow that must be right? | the V cases and the gate |
| 3 | What exists today: nothing, a Figma, a screenshot, a half-built repo, a live URL? | the route, and whether the clone protocol arms |
| 4 | What should it feel like — a product you would point at, or three adjectives? | design direction and motion budget |
| 5 | What cannot change — stack, brand, deadline, integrations, people? | constraints, and the rows that get dropped |

Print the detected facts above them in one line, so nothing on the list is already answered, and skip any question the invocation answered itself — `/cykeek a fintech dashboard, screenshot attached` shortens the list to two. Answerable in a sentence each; `defaults` still works, and `unknown` is a valid answer that becomes a stated assumption.

**Round 2 — only the gaps, at most three questions.** Ask only where the answer changes a decision: the riskiest unknown, the most expensive decision, and what would make them reject the result. Never re-ask, never ask what the repo answered, never run a third round. Then stop asking: whatever is still open becomes an assumption in the brief — a wrong assumption is corrected in one line, a questionnaire is not answered at all.

### Phase 2 — The brief, before anything is written

Compress the answers into the thing the contract gets built from. Printed once, corrected in one reply. This is the step that turns a request into a goal an agent can hold for a whole session.

```
Goal     <the problem in one sentence — not the deliverable>
For      <who, in what situation, how often>
Done     <two or three observable outcomes>
Not      <what this is explicitly not>
Unknown  <one assumption per open question>
Fixed    <stack, brand, deadline, people>
Feel     <the product to point at, or the three adjectives>
Shape    1. <workstream> — <the routing row> · 2. … · 3. …   (dependency order)
Risky    <the two decisions that will decide this>
First    <the smallest thing that proves the direction>
```

Three rules. The goal names the problem, not the screen — "contractors cannot tell which invoice is overdue" beats "an invoices dashboard". `Shape` is ordered by dependency, three to five workstreams, one routing row each: it is what makes an agent act on the problem instead of on the request. `First` must be buildable in one pass. A line that cannot be filled says `assumed: ...` rather than staying blank or becoming a question.

### Phase 3 — Tailor, so the contract is smaller than a generic one

| Brief line | Effect |
| --- | --- |
| `Shape` | keep only the routing rows those workstreams can reach; drop the rest entirely |
| `Done` | becomes the first V cases and the gate in `AGENTS.md` §8 |
| `Risky` | becomes the two ordering rules in `AGENTS.md` §6; `First` becomes the first stop |
| `Feel` — a product to point at | arm the clone protocol, pre-seed a `Reference profile` block in `DESIGN.md` |
| `Feel` — quiet or none | keep motion tokens, drop the motion rows from routing |
| `Feel` — expressive | activate choreography, springs and pointer response; scroll rows only when the brief names scroll |
| `Fixed` — prototype delivery | drop release gates and the `react`, `release` and audit rows; keep design and craft |
| `Fixed` — production delivery | full gates: accessibility, performance, diagnostics, release |
| dashboard or app class | density modes, table and chart rules, the chart section of `design.md` |
| `class: non-visual` | drop every visual row; keep craft and release; write `DESIGN.md` only if UI is planned |
| RN/Expo | drop web-only rows; motion follows platform timing, not the web ladder |
| desktop software/app — GPUI, Rune, Windows or a desktop shell | keep density, elevation and type through the framework's hub; drop the web viewport ladder, keep DPI/high contrast. Required: default 100% app scale, Settings > Display scale selector (100%, 125%, 150%, 200%; persist choice), native OS DPI preserved, title-bar dragging from the first runnable build. Carry into AGENTS.md §§7–8 and DESIGN.md §10; prove real-window scale/drag, never infer from compilation (`design.md` § Window) |

A marketing prototype must end up materially shorter than a production dashboard. If it does not, tailoring failed. Tailoring decides which rows survive; it never rewrites a row.

### Phase 4 — Manifest, then write

Print at most ten lines — files, line counts, active route count, reference profile, the `Unknown` lines as assumptions — then write; do not narrate the content. The three file contracts live in `## What AGENTS.md contains`, `## What DESIGN.md contains` and `## HEARTBEAT.md — the learning loop`; read in that order; the pointer and the manifest beside them are `references/process.md` § Setup.

### Phase 5 — Apply to the codebase

One absolute rule: **create freely, modify only inside markers, install nothing.** Setup writes the contract and audits the layout (`references/process.md` § Setup): a feature living in the entry file, device access outside `hardware/`, a cross-feature private import or an import-time device open becomes a finding with its owner and its check. Setup never moves application source — the first extraction is Part 2's first route under `code.md` § Changing code, one feature at a time with behaviour preserved.

| Target | Action |
| --- | --- |
| `AGENTS.md`, `DESIGN.md`, `HEARTBEAT.md`, `.cykeek/**` | create, or replace the `cykeek:begin` / `cykeek:end` block if present; contract files belong in Git, only `.cykeek/` stays local. Replace the legacy managed ignore block with `.cykeek/` plus `!AGENTS.md`, `!DESIGN.md`, `!HEARTBEAT.md`; preserve outside rules, verify contracts not ignored and `.cykeek/` ignored/untracked; conflicts stop, never force-add (`process.md` § Setup); no automatic commit/push |
| token stylesheet or `globals.css` | create if absent; else append a marked block, previewed |
| Tailwind theme or config | marked block only, previewed, never rewritten |
| components directory | create if absent |
| `CLAUDE.md`, `.cursor/rules`, `.github/copilot-instructions.md` | add one pointer line to `AGENTS.md`, only if the file already exists |
| dependencies, lockfiles, lint or format config, existing source | never touched |

If a hand-written `AGENTS.md` exists, Phase 5 becomes merge: show the block diff, insert, leave everything outside the markers byte-identical.

Re-invocation is a refresh, not a rebuild: diff the disk against `.cykeek/manifest.md` and the current managed ignore block, migrate a legacy block even if the manifest matches, report changed rows, ask only about changed facts, and write only stale rows. A second unchanged run produces no diff.

### Phase 5.5 — Prove the workspace

Run the nine checks at `references/process.md` § Setup, one line each — verdict, measured value — and write the table to `.cykeek/verify/workspace.md`. A red row stops before the handoff, with the row named.

### Phase 6 — Hand off

Workspace ready, N files written, the check table with its verdicts, the architecture findings, the one route the next task should take, and the single next action. When the audit found a nonconforming feature, that next action is the extraction as Part 2's first task (`references/process.md` § Setup) — one writer, the baseline and untouched paths re-run, the rest of the tree left for later tasks. Setup itself still never splits. Nothing else.

## Part 2 — Work in a workspace

Per task, eight gates in order. The sequence, the receipt, the show block and where a gate sends the work back are `references/process.md`; the split is in `references/agents.md`. **Before gate 1, the receipt.** Nothing is written, run or dispatched until one line exists: `Rules: AGENTS.md v<n> · <section cited> · owns: <concept> · refuse: <what> · proof: <check>` (`references/process.md` § Receipt). The card is the top of `AGENTS.md`; the section is cited rather than paraphrased, because a citation you cannot make is a read you did not do. One receipt covers a run of work on one area, refreshed when the area or the goal changes and after any fail, any correction and any returned report. When the file on disk differs from what the receipt cites, the receipt is stale and the read comes first.

1. **Orient** — `AGENTS.md` read, `HEARTBEAT.md` pending, `.cykeek/state.md` read when it exists, preflight passed, the tool manifest written to `.cykeek/verify/tools.md` (`references/process.md` § Discovery), the goal restated in one line: the want and the why, or the one question that answers it. The harness verdict rides with it.
2. **Route** — one hub open at its index, only the named sections read, the mode named in one word. A problem statement classifies through `references/process.md` § Triage; a technology the agent cannot specify goes through `references/agents.md` § Research card first.
3. **Brief** — five lines: what, why, the shape, what it refuses, what proves it. A one-round change skips it and stops once, with the result.
4. **Contract** — every row has a falsifiable assertion or `none` with reason, one owner, independent reviewer and delegation decision (`references/agents.md` § Contract). Prioritize subagents to the problem's needs: parallel independent investigation/build/checks, at most three active workers; inline only for trivial/tightly coupled work or settled evidence, with `mode: inline — <reason>`. Missing capability requires explicit `run it serially`, never silent self-approval. Record isolated dev target, run/readiness/log query, cleanup owner and artifact allowlist before software work. A row that depends on a tool cites its `verified` entry in `verify/tools.md`; a surface changed since preflight re-checks before use, and an `unavailable` entry blocks that row instead of being assumed (`references/process.md` § Reconnect discipline). Software tasks add one dev/stable build row: changes land only in the dev build; the reviewed, tested delta promotes to stable; no third build, and the dev build survives until project completion or an explicit request (`references/workspace.md` § The loop).
5. **Slice** — one owner per file, a feature's logic in its own module imported by an entry file that only starts and composes it, device access under `hardware/` behind an explicit open, bound, error and teardown (`code.md` § Moments); bounded rows, consolidated outcome and delta/retest order to the same worker; preserve the project's conventions. Executable changes run in an isolated development target with agent-readable logs: reuse the logger/native facility; consistent structured completion events per request/job/operation/service with timing, outcome, correlation, environment/revision, safe context and errors. No secrets or arbitrary payloads, no new dependency by default; shared config, operation-local context; preserve CLI stdout (`infra.md` § Logging).
6. **Prove** — code gate, then Act/Changes/Review/Loop: independent reviewer reruns the assertion, reads fresh logs correlated to success and safe failure cases, investigates unexpected errors and repeats the same check; inspect redaction/concurrent isolation. Unreadable/stale/missing logs block acceptance; absent capability is UNVERIFIED, not PASS. Documentation-only work records runtime n/a with reason. Visual cases additionally use measured windows; see simplest/riskiest cases yourself. Keep durable logging; remove only temporary probes.
7. **Show** — complete the mechanical pass, consume intermediate artifacts, then automatically assign bounded cleanup to an available worker after writers/readers finish (`workspace.md` § Cleanup). Delete only explicitly inventoried task-owned disposables — dead files and obsolete code included — after dependency checks; preserve pending approval captures, unresolved failures, originals, source/tests/assets and protected evidence. Unknown ownership stays. Independently verify cleanup, mark removed links pruned; show the five-line block and one question, then wait. Failed gates return to their named gate.
8. **Close** — after acceptance, dispatch cleanup again for released evidence; every retained artifact has a reason/release condition. Verify exact deletions, links, diff and relevant smoke check; incomplete cleanup blocks close. Missing subagent capability requires explicit `run it serially` approval recorded before cleanup. Release workers and close with a metrics table: files added/changed/removed, lines moved, dev-build and stable-promotion status, tests/review captured, cleanup paths and bytes, UNVERIFIED items. Close the ledger, leave changes uncommitted unless asked (`references/agents.md` § Git); never infer publication permission. The dev build stays until project completion or an explicit request — removing it is a user decision, never an automatic cleanup step.

A visible artifact that ends without a visual test having run is not finished, and nothing is released to the user as done before they have seen it. The one exception is a capability the session does not have, and that is recorded as UNVERIFIED rather than smoothed over. Every skill runs the same recursive loop inside Prove: **Act → Changes → Review → Loop** (`references/process.md` § Inner loops). Act builds the smallest slice; Changes names one gap in one line — which property, which instant, which width; Review re-renders the same assertion and records PASS or the measured delta; Loop returns to Act with the named fix, or stops after three rounds with no movement and goes back to Contract. No domain file repeats this. WebGL uses it for three `?t=N` frames, GSAP for timeline positions, scroll for three positions per act. A round with no named gap is done — do not improve on taste.

## Conflict rules

These are why a pile of installed skills can be worse than none. Encode them in the generated `AGENTS.md` too.

1. **The reference is already loaded; a live skill is the exception.** Load at most one per turn, and only when the reference explicitly hands off to it.
2. **Never load a reviewing skill and a building skill for the same artifact** in one turn.
3. **Canned Initial-Response skills** — `animate`, `animate-expo`, `choreograph`, `apple-design`, `break-ui`, `animation-performance`, `animation-vocabulary`, `prototype`, `pick-ui-library`, `improve-animations`, `find-animation-opportunities`, `emil-design-eng`, `mobile-native`. Each prints a fixed line and stops, but only when invoked *without* a question. Invoke them with the task stated, and never relay the line.
4. **`unslop-ui` and `design-taste-frontend` are never loaded together.** Build with one, clean with the other.
5. **Taste ships in `references/design.md`.** A taste skill, if installed, extends it; it never replaces it, and two taste skills are never loaded at once.
6. **Domain and enterprise skills are scope-gated** to non-UI work. A landing page never summons DDD.
7. **Environment gates are checked before routing**, and an unavailable route is marked skip-and-degrade, never left to dead-end.
8. **Installed skills are read-only.** No edit to `~/.agents/**`, `.claude/**`, `.cursor/**`, `.codex/**`. Project-root files only.

## The references

Twenty-seven files ship beside this one, each a hub with an index: read the named sections only; a hub past its cap splits. They carry decisions, thresholds and stops, not prerequisites. Missing optional skills or analysis engines never invalidate a route: use supported source/static evidence, report missing capability as UNVERIFIED, install nothing.
| File | Read it for |
| --- | --- |
| `references/process.md` | every task — the eight gates, the receipt, discovery and the write path, the inner loops, triage, dispatch, stops, resume |
| `references/design.md` | the design gate, then UX and hierarchy, direction, tokens, copy, responsive; the measured window and its card; the system — its source of truth, one change, components |
| `references/ui-traps.md` | the trap catalogue — 95 behaviour traps in four buckets, each cited by ID |
| `references/motion.md` | whether to animate, curves, choreography, gestures, the motion audit, cloning a reference |
| `references/motion-stack.md` | GSAP mechanics, ScrollTrigger, and a scroll-driven page — the score, the shapes, the devices, the timeline, the diagnosis |
| `references/graphics.md` | WebGL and shaders, SVG and Lottie, ASCII, page transitions |
| `references/glass.md` | glass and Liquid Glass — Apple layer/color/accessibility scope first, then custom optics, CSS, shader and library paths |
| `references/apple-design.md` | Apple HIG review/redesign — current sources, platform scope, five lenses, focused checks, heritage and code audits |
| `references/code.md` | the code gate, the zero-comment rule, the ladder, the moments, changing code, debugging, Rust builds, React, tests, migration, versioning, release and its changelog |
| `references/infra.md` | building and shipping — the gate, containers, CI, Kubernetes, structured logging, deploy strategies, config and secrets, hooks, docs, the traps |
| `references/integrations.md` | external systems — API auth and retries, webhook verification, database access, vendors, the traps |
| `references/rust.md` | the Rust domain — borrowck by E-code, interior mutability, async and cancellation, types as proof, performance, the FFI boundary, the domains and the twelve Rust traps |
| `references/gpui.md` | the native design system — the mental model, tokens with a mechanism each, components and states, focus and keys, lists, frames, tests, the twelve GPUI traps |
| `references/rune.md` | the Rune UI framework, separate from GPUI — the gate, the mental model, the pinned rev, state and view, tokens, motion, input and windows, accessibility, performance, headless proof, platform delivery, the traps |
| `references/review.md` | reviewing a change, a design review against the thirteen criteria, auditing a repo, the `shortcut:` ledger |
| `references/security.md` | a security audit or question — the gate, the verdicts, the coverage ledger, the classes by surface |
| `references/agents.md` | splitting across agents, the research card, git — the gate, the message, the attribution scrub |
| `references/context.md`, `references/workspace.md` | chunks, index, fork and cache TTL; the `.cykeek/` tree, run directories, names, retention and clean check |
| `references/platform.md` | Android, Figma and component libraries |
| `references/ui-sdk.md` | the behaviors library — compose, build the missing primitive, make the interface agent-ready, test it, the ten traps |
| `references/windows.md` | a Windows app or product — the three-answer gate, the toolchain audit, packaging and identity, signing, XAML mechanics and landmines, launch verification, the WinDbg ladder and the ten triage rows |
| `references/domain.md` | domain modelling and data systems |
| `references/rea-targets.md` | authorized shipped-artifact investigation; resolve one target, preserve identity, route by format, qualify coverage and static/runtime claims |
| `references/rea-evidence.md` | evidence identity and parent links, coverage, claims, unknowns, recovery and verified cleanup |
| `references/rea-environments.md` | consent, secrets, web/desktop capture, persistence, grading, export and fresh replay |
| `references/rea-development.md` | investigation-tool bug fixes, analysis optimization, served contracts, CI protection and changelog attribution |
## The routing table

Rows name artifacts, not skills; the third column is optional depth, never a precondition. Precedence: user > project `AGENTS.md`/`DESIGN.md` > this skill > hub > installed skill. REA applies to authorized shipped artifacts or runtime behavior, not complete-source work. Before execution, name target, action, side effects, cleanup owner and finite stop; static permission never grants runtime/live access. Preserve producer/parent IDs, provenance, coverage and unknowns; partial evidence proves neither absence nor equivalence. Timeout/cancel never proves cleanup. Environment replay needs consent, protected secrets, seed/end/near-miss grading, persistence and a fresh witness. Development needs independent expected results, base-failing regression, controlled CI perturbation, equivalent-task measurements and verified credits. No engine means UNVERIFIED runtime claims, not installation.

| Task | Read | Then, if installed | Never |
| --- | --- | --- | --- |
| Any task, before the rest | `references/process.md` § The eight gates, § Receipt | — | starting a domain file instead |
| "What changed?" or "show me" | `references/process.md` § Stops | — | a summary with no file and no proof |
| A gate failed, or the user says it is wrong | `references/process.md` § Stops, what sends it back | — | patching until it looks better |
| "I don't know what it should look like" | `references/process.md` § Triage, Prototype; then `design.md` | `prototype`, `frontend-design` | committing to the first idea |
| "This codebase is a mess", legacy or unfamiliar code | `references/process.md` § Triage, Untangle | `untangle-codebase`, `working-effectively-with-legacy-code` | page-by-page tidying |
| "You keep getting this wrong" | `references/process.md` § Triage, Capture | `learn-taste` | fixing the code instead of the rule |
| Any screen, before the first visual decision | `references/design.md` § Gate, then the row for its kind | a design skill that names its own gate | drawing the layout before answering it |
| New marketing page or site | `references/design.md`, then `references/motion.md` | `design-taste-frontend` | `unslop-ui` in the same turn |
| Dashboard or app screen | `references/design.md` § UX | `frontend-ui-engineering` | `frontend-design` |
| Closing pass on copy and charts | `references/design.md` § Copy | `unslop-ui` | `design-taste-frontend` |
| Design review, or Apple HIG review/redesign | `references/review.md` § Design review; Apple HIG: `references/apple-design.md` § Gate, § Sources, § Five lenses; read/cite current Apple pages, else UNVERIFIED | `checklist-design`; `apple-design` for matching Apple HIG scope | `web-design-guidelines`; Apple-only conventions on non-Apple targets |
| Polish one component interaction, or a code-level UI and accessibility audit | `references/design.md` § UX | `emil-design-eng`, `web-design-guidelines` | `checklist-design` |
| Desktop software/app scale, title-bar dragging, a web app on a phone, or a layout that breaks at the measured window | `references/design.md` § Window; web: § Responsive | `mobile-native` for web only | an OS scale override, deferred window dragging, a resize to match a screenshot, or a re-probe per capture |
| Worst-case data and edge cases | `references/design.md` § UX | `break-ui` | `checklist-design` |
| A UI pattern that must not ship, or a finding that needs its ID | `references/ui-traps.md`, cited from `references/review.md` § Design review | `break-ui` | a trap named without its ID |
| A design system to build, migrate or change | `references/design.md` § System, § One change, § Components | `shadcn` | a starter system the product does not call for |
| One animation on the web | `references/motion.md` § Whether, § Curves | `animate` | `animate-expo` |
| GSAP is the project's library, in plain JS or React/Next | `references/motion.md` § Curves, `references/motion-stack.md` § GSAP | `gsap-core`, `gsap-timeline`, `gsap-react` | a GSAP answer before the gate, `.delay()` chains, or a tween without `ctx.revert()` |
| Scroll reveals across a set of sections | `references/motion.md` § Curves, § Choreography; then `references/agents.md` § Contract | `find-animation-opportunities` | animating every section by default |
| A scroll-driven page or sequence, asked for by name | `references/motion-stack.md` § The scroll score | — | a section plan before the score |
| GSAP ScrollTrigger on that page | `references/motion-stack.md` § ScrollTrigger | `gsap-scrolltrigger` | a trigger on a timeline child, or `scrub` with `toggleActions` |
| A video, gif, still or link the user wants matched | `references/motion.md` § Clone | `reanimate` | cloning from a still, or one pass called a match |
| Several things moving at once | `references/motion.md` § Choreography | `choreograph` | `animate` alone |
| Drag, swipe, sheet, drawer | `references/motion.md` § Gestures | `gestures`, `apple-design` | both at once |
| Micro-interactions, and their reduced-motion tier | `references/motion.md` § Curves, § Gestures | `micro-interaction`, `accessible-animation` | animating width/height instead of scale, or an all-or-nothing kill switch |
| Route, page or shared-element transitions | `references/motion.md` | `vercel-react-view-transitions` | hand-rolled `AnimatePresence` routing |
| One animation in React Native | outside this skill's scope — say so | `animate-expo` | `animate` |
| Motion drops frames | `references/motion.md` § Audit | `animation-performance` | `review-animations` |
| Audit motion in a diff or a codebase, find where it should exist, or name an effect | `references/motion.md` § Audit | `review-animations`, `improve-animations`, `find-animation-opportunities`, `remove-animations`, `animation-vocabulary` | `animate`, or an audit that names no unit |
| WebGL, GLSL, Three.js, R3F, GLTF, particles, flow field or constellation | `references/motion.md` § Whether, `references/graphics.md` § WebGL | `shader-glsl`, `threejs-animation`, `particle-system` | GPU before the gate, or two skills in one turn |
| A GLSL shader, GPU transition, Three.js scene, camera move, GLTF blend, instancing or R3F | `references/graphics.md` § Shaders, § WebGL | `shader-glsl`, `threejs-animation` | hand-rolled noise for a full-screen effect, or `scene.remove()` as cleanup |
| Particle, confetti, snow, flow field, connected dots, GPU `Points` | `references/graphics.md` § WebGL | `particle-system` | O(n²) pair checks past ~300 particles |
| SVG draw-on, path morph, animated icon, Lottie or dotLottie | `references/graphics.md` § SVG and Lottie | `svg-animation`, `lottie-animation` | raw `d` morph with mismatched point counts, or re-exporting per brand |
| A glass panel, bar, sheet, lens, or "Apple-like" material | `references/glass.md` § Gate, § Apple scope, § Material; custom optics: § Bevel or § Library | `glisse`, `glassmorphism` | glass in Apple's content layer; CSS frost called native Liquid Glass; noise as refraction |
| An ASCII field, or a Next page transition | `references/graphics.md` § ASCII, § Page transitions | `ascii-animation`, `page-transition-animation` | square-pixel sampling without cell-aspect correction, or `layout.tsx` for per-route enter |
| Any code change, before the first line | `references/code.md` § Gate, § Runtime evidence, then § Comments before handback | `clean-code`, `code-complete` | an unanswered gate, unread logs, or a comment where a name belongs |
| A fix growing past its problem, a smell, a cleanup, or "this is over-engineered" | `references/code.md` § Ladder, then § Changing code | `ponytail`, `refactoring`, `refactoring-guru` | rewriting, or planning the bigger version first |
| A bug, a failure, a wrong result | `references/code.md` § Debug | — | a fix before the cause is named |
| Boundary, layering, module, hardware-directory or API shape | `references/code.md` § Moments | `a-philosophy-of-software-design`, `clean-architecture` | pattern-first, or device access outside `hardware/` |
| React diagnostics before commit | `references/code.md` § React | `react-doctor` | prototype delivery |
| Production failure handling, or tests that guard nothing | `references/code.md` § Release | `release-it`, `prune-tests` | prototype delivery |
| A Rust crate, binary, workspace, or a build failure — borrowck, lifetime, trait bound, `E0xxx`, an async or FFI boundary | `references/code.md` § Rust for the loop, then `references/rust.md` § Ownership or § Async for the cause | `clean-code`, `rust-skill` | a `.clone()` added to satisfy the borrow checker, or an API recalled from memory |
| A GPUI window, view, component or token, or an app's focus, keys, lists, frame pacing and tests | `references/gpui.md` § The gate, § Tokens, § The component, § Interaction, § Frames, § Testing | `gpui-test`, `gpui-bench` | a web mental model ported to native, a raw px, or an unvirtualized list |
| A Rune window, view, component or token, or an app's state, motion, headless checks and delivery | `references/rune.md` § The gate, § State and view, § Motion, § Headless proof, § Platform delivery | `build-rune-apps` | a GPUI API recalled as Rune's, an unpinned Rune rev, or a compile called verified |
| Review a diff, a commit or a PR, or audit a whole codebase | `references/review.md` § A change, § Receiving, or § A repo | `ponytail-review`, `ponytail-audit` | a finding with no concrete case, or file-by-file reading with no ranking |
| Where we deferred something, and the trigger to revisit | `references/review.md` § The ledger | `ponytail-debt` | treating a named limit as a bug |
| A security audit, pen test, "find vulnerabilities", a security question, a triage, report files requested, or a change to auth, sessions, permissions, uploads, payments or secrets | `references/security.md` § Gate, § Verdicts, then § Classes | — | a finding with no principal, control or crossed boundary; a severity on an unproven claim; or probing a live system |
| Investigate an authorized binary, app, APK, firmware, archive or shipped web artifact | `references/rea-targets.md` § Scope and gate, § Resolve the target, § Route by artifact, § Preserve identity, § Static and runtime boundaries, § Format limits, § Proof | `reverse-engineer-anything` | REA for complete source, unauthorized access, or runtime from static permission |
| Preserve, compare or recover investigation evidence | `references/rea-evidence.md` § Record identity, § Coverage, § Claims, § Recovery | `reverse-engineer-anything` | absence/equivalence from partial records, or cancellation called cleanup |
| Capture or replay a web/desktop task or agent environment | `references/rea-environments.md` § Consent, then § Web recording or § Desktop capture, § Witness | `reverse-engineer-anything` | unconsented state, secrets in chat, or replay without a fresh witness |
| Fix an investigation-tool bug or design its public tool contract | `references/rea-development.md` § Bug fixes or § Tool design | `rea-bug-fix`, `rea-tool-design` | fixture-shaped behavior, false-green tests, or guessed served schemas |
| Optimize analysis cost or audit investigation CI/tests | `references/rea-development.md` § Analysis optimization or § CI and tests audit, § Measurement | `rea-analysis-optimization`, `rea-ci-tests-audit` | incomparable tasks, unmeasured savings, or an audit without perturbation |
| Write an investigation-tool changelog | `references/rea-development.md` § Changelog, then `references/agents.md` § Git | `rea-changelog-update` | unverified credits or publication without permission |
| An Android app or module — `settings.gradle`, `AndroidManifest.xml`, `gradlew` present, or the user asks for one | `references/platform.md` § Android | — | Android advice in a web project, or an API recalled from memory |
| A Windows app, installer, MSIX, package identity, Store submission, or a framework's Windows packaging — `Package.appxmanifest`, `winapp.yaml` or `net*-windows` present, or the user asks for one | `references/windows.md` § The gate, then § Packaging and identity or § Signing | `winui-app`, `winapp-package`, `winapp-signing`, `winapp-identity` | a WinUI or WinRT claim from memory, or the packaged and unpacked paths mixed in one workflow |
| A Windows crash, hang, bugcheck or dump | `references/windows.md` § Debugging | `windbg-diagnostic-method`, `windbg-*-triage` | a fix before the dump's kind, symbols and build are named |
| shadcn components, a UI library to choose, `@ui-sdk/*`, an interface an agent must drive, or toasts | `references/platform.md` § Libraries, then `references/ui-sdk.md` § Paths | `shadcn`, `pick-ui-library`, `ui-sdk`, `ask-sonner` | loading both, or a hand-rolled `role=` next to an installed package |
| Figma to code | `references/platform.md` § Figma | `figma-design-to-code` | `figma-use` |
| Write into Figma | outside this skill's scope — say so | `figma-use` | `figma-design-to-code` |
| Task-sized delegation, independent investigation/build/review or artifact cleanup | `references/agents.md` § Contract, after the domain row | subagent tools, if present | two writers per file, self-grading, language drift, or serial work without the required approval |
| Integrate a library or technique you do not know, or "how do other sites do X?" | `references/agents.md` § Research card, before the domain row | `find-skills` | writing the API from memory, or copying the look instead of the structure |
| Build/run/capture, log inspection, or cleanup after testing/review | `references/workspace.md` § Runs, § Retention, § Cleanup | — | unreadable/stale logs, unowned artifacts, or broad deletion |
| Structured logs, or a build/pipeline/container/deploy/environment/secret/README | `references/infra.md` § Gate, then § Logging or § Build, § CI, § Run, § Release, § Config, § Docs | `logging-best-practices`, `docker-wizard`, `cicd-pipeline-builder`, `k8s-generator`, `deployment-manager`, `environment-manager`, `git-hooks-manager` | secrets in logs, a schema rewrite without need, or production access without approval |
| An external API, a webhook, a database or a vendor MCP | `references/integrations.md` § Gate, then § APIs, § Webhooks, § Data or § Vendors | `api-connector`, `database-query`, `aident-skill` | a key in the source, a write with no idempotency key, or a query with no limit |
| A long session, or a task repeating what an earlier one read | `references/context.md` § The chunk, § Read | — | re-reading a hub a live chunk covers |
| Any commit, amend, push, version bump, changelog entry, tag or release | `references/agents.md` § Git, `references/code.md` § Versioning | — | a commit nobody asked for, or a bump decided by the size of the diff |
| Domain rules, services or data flows | `references/domain.md` | the four DDD skills, `patterns-of-enterprise-application-architecture`, `designing-data-intensive-applications` | any UI task |
| An installed skill, or one I do not have | `AGENTS.md` §15 before its first command; the reference above it still governs | `find-skills` | — |

## Visual tests

A build that compiles and a suite that passes prove the code runs. They prove nothing about what it looks like. So every visual target is a test case in the same suite as the code tests, and it blocks completion exactly the way a red unit test does.

| ID | Stop | Window | Assertion | Status |
| --- | --- | --- | --- | --- |
| V1 | `/pricing` | 1536×824 @1.25 | three tiers, 24px gutters, equal card heights | PASS |
| V2 | `/pricing` | 390×844 @3 | tiers stack, no horizontal scroll | FAIL |
| V3 | hero CTA hover | 1536×824 @1.25 | hover fill, press feedback, no layout shift | UNVERIFIED |

A window is measured, never imposed: `innerWidth × innerHeight`, `devicePixelRatio`, the zoom, the surface chrome and the theme, written down before the capture and named in the cell — `1536×824 @1.25 · Chrome`; one call settles it on the web: `[innerWidth, innerHeight, devicePixelRatio, visualViewport.scale]`. A 1536-px screen at 125% zoom reports 1229 CSS px, so a layout that switches at 1280 has already switched, and the number belongs in the cell as the window reports it, not as the screen is sold. Capture the product in the windows it is actually used in; never resize it to a number it never runs at, because the layout you then judge is a layout nobody sees. The ladder's widths are design states to check, and the measured window is the proof. A delta is fixed in the rule the window exposed, never in a media query, a `clamp()` or a breakpoint invented so a screenshot matches its case. On Android the window is the window class and its size, rendered through an emulator, a device or Robolectric — `platform.md` § Android. On Windows it is the window in px, the DPI scale and the theme, rendered through the installed package — `windows.md` § Launch verification and testing. One probe per session, not per capture: the numbers live in a card (`design.md` § Window) that every case and capture cites, until the process is killed or the window, zoom or theme changes.

Three states and no others: PASS, FAIL with the measured delta, UNVERIFIED with the missing capability. A suite holding a single FAIL or a single UNVERIFIED is a failing suite. There is no mostly done.

**The gate.** Three conditions, all required: the build is clean, the code tests pass, and every V case reads PASS or has been approved. Tests satisfy one of the three.

**Two exit conditions, and only two.**

1. **Match** — every V case reads PASS.
2. **Approval** — the user explicitly accepts the remaining deltas, recorded as accepted deviations with the date, the reason and the stop, in `DESIGN.md` under the reference profile and in `HEARTBEAT.md` as a confirmation.

Silence is not approval. A green build is not approval. "Tests pass" is not approval. An agent that has not seen the page has not finished, however clean the diff. **Plateau.** If two consecutive rounds reduce no delta, stop and bring the list to the user — which cases, which window, what was tried — as a question rather than a handoff. That is the only way a round ends without one of the two conditions above. **Show it.** A visual claim travels with its capture: the measured window on the line above the image, the delta in the sentence below it, two images at most — the case that moved and the one that is riskiest. A described screenshot is a claim about an image nobody saw.

**The loop.**

1. Turn the brief or the attachment into numbered cases: one observable assertion each.
2. Discover the surface, and mark unmappable cases UNVERIFIED.
3. Dive the stops in order — reached the way a user would, by nav, hash or scroll — capturing each separately. A single full-page screenshot is not a dive.
4. Read the capture back before judging it: against the window card — its numbers, DPR, theme, scroll position — and the one thing in the image you did not expect. Then record PASS or the measured delta — two numbers where they differ. The expectation is a hypothesis; the capture is the evidence.
5. Fix the deltas, and only the deltas, in the layout rule the window exposed — never by retuning a breakpoint until the screenshot agrees.
6. Re-dive from the first case. A fix at one stop routinely breaks another.
7. Repeat until one of the two exit conditions holds.

Never edit a case to match the result. When the reference and the implementation disagree, the reference wins and the deviation is reported. **Across sessions:** the case list and its statuses live in `.cykeek/verify/<task-slug>.md`, so a later session resumes the same cases instead of redefining them — that is what makes the loop recursive rather than merely repeated.

## Non-negotiables

These hold even when no skill is loaded. Keep the list at twenty lines; the long form belongs in `DESIGN.md`. **A session that acted without a receipt is a FAIL, however good the output** — the receipt is the only evidence that the rules were read rather than remembered.

**Design.** A screen is designed for a job before it looks like anything: who it is for, the one action, the order of importance, every state — the five answers at `references/design.md` § Gate, and the design card at the top of `DESIGN.md`. No eyebrows, kickers, `01/02/03` numbering, decorative badges, arrows or edge stripes, and no filler subtitle under a heading. One accent colour, never default violet. At most two typefaces, size-specific tracking, body 16px or larger, measure 60 to 75 characters. Spacing from a 4/8pt token scale; equal optical edges. Hierarchy from size, weight, space and contrast — not from boxes and shadows. Real content and real product UI, never lorem.

**Motion.** `--ease-out: cubic-bezier(0.23,1,0.32,1)`, `--ease-in-out: cubic-bezier(0.77,0,0.175,1)`, `--ease-drawer: cubic-bezier(0.32,0.72,0,1)`. Never `ease-in` on UI, never built-in `ease-out`. Press 100 to 160ms, tooltip 125 to 200, dropdown 150 to 250, modal, drawer, sheet and toast 200 to 500, everything else under 300ms. `transform` and `opacity` only. Never `scale(0)`. Never `transition: all`. Anything seen 100+ times a day, and anything keyboard-triggered, gets no animation. Stagger 30 to 80ms, non-uniform, never on high-frequency UI. Exits mirror entrances and are shorter. Reduced motion is fewer and gentler, not zero. A scroll-driven page answers `references/motion-stack.md` § The scroll score before its first section — four to seven beats, one peak, one shape, four device families and never the same one twice in a row — and proves itself with frames at scroll positions, never one screenshot.

**Code.** Server components by default, `use client` at the leaf. No state updates inside rAF, pointer or scroll handlers. No `useEffect` for derived state. Stable keys. No comments in the source — not a header, not a `TODO`, not commented-out code, and the four a tool reads are `references/code.md` § Comments. Explicit media dimensions. Virtualize or paginate past 100 rows. Semantic, labelled, keyboard-reachable, focus-visible, contrast 4.5:1 or better, touch targets 44 by 44. `min-width: 0` on flex text columns, `overflow-wrap: anywhere` on emails and URLs, `tabular-nums` on changing numbers, `Intl` formatting for numbers and plurals. Never `dangerouslySetInnerHTML` with user data. A task is not done until it has been rendered and compared at 1440 and 390 — passing tests is the prerequisite, not the conclusion. Before the first line: the five answers at `references/code.md` § Gate, and the receipt at `references/process.md` § Receipt. Commits stay local until the user asks for a push: one per logical change, a follow-up edit amends it, the message says why, and no agent signs it.

## What `AGENTS.md` contains

Sixteen sections, numbered 0–15, in this order. Cap 240 lines.

0. **Rules card** — twelve lines: precedence; receipt; code/design gates; English-only communication/workspace prose across compaction/restarts, including assignments/outcomes, checked before sending/accepting; preserve quotations, identifiers, raw evidence and requested localization, explicit overrides only with recorded scope and worker propagation; dev-log evidence, task-sized delegation, bounded cleanup and never-list; full re-read at session start, compaction, returned report, failure and correction. Paste the card into each assignment; return language drift to the same worker.
1. **Header** — what the file is, precedence of user instructions over the project contract, how to regenerate, and one resolved line `Reference library: <absolute path to the installed cykeek folder>` so every routing row's `references/...` path can be opened from this project without invoking the skill. Resolve it once at setup from the install location and write it literally, never `~/.agents/...` and never a guess.
2. **Goal and facts** — goal, audience, done, exclusions; stack/versions, scripts, directories, UI/styling/motion, delivery mode, contract version and manifest; software adds development environment, readiness/run command, readable logs/query and cleanup owner; documentation-only records runtime n/a with reason.
3. **Session start** — these files, in this order, then act: this file (240), `HEARTBEAT.md` status and pending (40), `.cykeek/state.md` (10), `.cykeek/context/index.md` (12), `.cykeek/verify/capability.md` (16). `.cykeek/verify/tools.md` is written at preflight and refreshed when the surface changes; every tool claim cites its entry. `DESIGN.md` only when the task touches UI, visual or motion. The preflight verdict lives in `.cykeek/verify/capability.md`; the OS and the proven write path are written at the end of this section and are used before any probe. Restate the goal in one line before starting, so the session is aimed before it is busy.
4. **Working loop** — eight gates (`process.md` § The eight gates), one line each: orient, route, brief, contract, slice, prove, show, close. Carry Part 2's dev/log, delegation/language and cleanup requirements into these lines: fresh correlated logs independently inspected before software acceptance; cleanup worker after testing/review and acceptance, no blind deletion. Outcome first; compact phase/status/result/evidence tables, no routine narration or invented metrics. Failed gates return to their named gate; compress small work, never proof.
5. **Routing table** — the active subset, three columns: the task, the `references/` file to open, and what never to do here. One reference per task, opened when its row is reached; a matching skill may be opened afterwards for depth, and its absence changes nothing.
6. **Ordering rules** — the four or five sequences that matter for this project class. For a Figma project the binding one is gate, discover, source capture, node spec, build, render, measured delta, independent recount.
7. **Non-negotiables** — twenty lines: code/design gates and receipt, strict language, scoped delegation, isolated dev/log proof and allowlisted cleanup. A feature owns its module/check; entry files compose; device access under `hardware/` owns explicit open, bounds, error and teardown; no private cross-feature import or import-time device open (`code.md` § Moments). Desktop software/apps require 100% default app scale, labelled keyboard-accessible Settings > Display choices (100%, 125%, 150%, 200%; persist selection; reset to 100%), preserved native OS DPI and accessibility text scaling, and native title-bar dragging from the first runnable build. Custom drag regions exclude controls and refresh after layout/resize, app-scale or DPI changes; never change Windows display settings or disable DPI awareness (`design.md` § Window). Track AGENTS.md, DESIGN.md and HEARTBEAT.md in authorized commits; keep `.cykeek/` ignored/local, never automatically commit/push.
8. **Gates and definition of done** — per class; runtime evidence, language and cleanup independently checked or blocked. Desktop apps add fresh-profile launch at 100% app scale, selector switching/persistence/reset to 100%, preserved accessibility text scaling, native title-bar drag and working caption/embedded controls before and after resize/app-scale/DPI changes in real windows; record app scale separately from OS DPI, test available Windows DPI modes, missing access UNVERIFIED (`design.md` § Window). Missing log access/capability blocks acceptance, never a silent PASS.
9. **Never** — the automatic blocks: an unasked commit or push, an agent trailer, an edit outside the markers, an install, an unverified ship, a `.cykeek/` artifact in a commit; the three contract Markdown files are shared, not blocked.
10. **Heartbeat** — when to capture, when to promote, which file to edit.
11. **Verification** — preflight, pointer/manifest, class-specific cases, ledger, authorized commit readback; AGENTS.md/DESIGN.md/HEARTBEAT.md not ignored, `.cykeek/` ignored/untracked, no automatic commit/push; a feature's logic in its module, entry file composing and device access under `hardware/`, isolation exercised not inferred; fresh success/failure logs, correlation/isolation/redaction, stdout/exit codes; English-only prose/reports after restarts (explicit overrides propagated; raw evidence/localization preserved); cleanup paths/bytes/retained reasons, intact links/diff/smoke; REA authorization/identity/coverage/protected evidence/fresh replay, no runtime proof from docs.
12. **Orchestration** — table of work orders/assertions, seven states `PLANNED` to `SHIPPED`, ledger, caps (40-line contract, 12-line assignment, 8-line outcome, 3 active workers, 3 rows per batch, 4 rounds), stops, independent builder/reviewer. Delegate as the problem needs, parallel independent rows, inline reason only for trivial/coupled/settled work; auto-dispatch bounded cleanup after testing/review and accepted evidence release; never self-approve cleanup. Reuse workers, preserve keep-alive until approval; serial requires explicit `run it serially` deviation. Only orchestrator commits, only if asked.
13. **Research** — when a request names a technology the agent cannot state from memory: the card at `.cykeek/research/<slug>.md` with its nine slots, the source ladder, the five-query cap, the spike before integration, and the rule that no dependency enters without a version, a licence and a cleanup path.
14. **Absorbing a shared skill repo** — manifest before bodies: name/version/licence/scope; inventory every skill's path and lines in `verify/absorb-<domain>.md`; classify rule/mechanism/trap/route or record exclusion; allocate each decision to one hub section; compress, route as optional depth, prove coverage against source comments and initialize each skill through §15. No copied engines or dependencies.
15. **Initializing an installed skill** — before its first command: read frontmatter plus available plugin/marketplace manifest; record `name@version` or `unknown@0`; name owning hub section and destination; enforce user > project > this skill > hub > installed skill; check binaries/packages/endpoints without installing; state `skill: <name>@<version> · hub: <section> · adds: <mechanism> · refuses: <policy>`; append date/skill/version/hub/addition to `.cykeek/verify/skills.md`, once per activation. A persona is a lens, never policy.

Wrap the generated region in `<!-- cykeek:begin -->` and `<!-- cykeek:end -->`.

## What `DESIGN.md` contains

A system, not a mood board. Fifteen sections, cap 300 lines.

| # | Section | Content |
| --- | --- | --- |
| 0 | Design card | twelve lines at the top, the template at `references/design.md` § Card: kind, what is sold, one action, the one thing, palette and type rules, refusals, widths, states, review mode, and the `Design card v1 · <date>` line every return cites |
| 1 | Principles | six named principles, each with the decision it forces |
| 2 | Reference profiles | one block per client reference: source, extracted ratios, allowed deviations, verification stops. Figma profiles also carry file, frame and node count |
| 3 | Colour | neutral ramp, one accent, semantics, contrast pairings, prohibitions — each value cites its `file:line`, or is marked `invented` |
| 4 | Type | faces, scale with tracking and leading pairs, measure, numerals — extracted, or `invented` with the reason |
| 5 | Space and grid | 4/8pt scale, container widths, columns per breakpoint, optical edges |
| 6 | Elevation and surfaces | radius scale, border versus shadow, one elevation accent |
| 7 | Motion tokens | three curves, duration ladder, spring defaults, frequency gate, stagger budget |
| 8 | Iconography | stroke, size, optical alignment |
| 9 | Density modes | comfortable and compact, for dashboards |
| 10 | Responsive ladder | the rules below; desktop software/apps instead require 100% default app scale, labelled keyboard-accessible Settings > Display choices (100%, 125%, 150%, 200%; persist choice/reset to 100%), OS DPI kept separate, accessibility text scaling preserved, first-build native title-bar drag regions excluding controls and refreshed after layout/resize/app-scale/DPI changes, with real-window acceptance cases (`design.md` § Window) |
| 11 | Component contracts | the seeded index at `.cykeek/components/index.md` — one canonical per family, with its path — plus the schema |
| 12 | Composition patterns | page, dashboard shell, auth, empty, error, loading |
| 13 | Content voice | plain language, forbidden filler, heading and CTA conventions |
| 14 | Acceptance checks | emitted as numbered V cases: stop, measured window, assertion, status |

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

Every dashboard looks different, which is why this is a protocol and not a style. When a reference is shared, this order is binding, and coding may not start before step 4.

1. **Inventory** — regions, grid, components, chart types, density, colour count, type scale, motion cues. Write what is seen, not what is inferred.
2. **Extract ratios, not pixels** — spacing unit, radius ratios, type steps, gutter-to-container ratio, luminance steps. These become a `Reference profile` block in `DESIGN.md` section 2.
3. **Reconcile** — appearance follows the reference; structure, accessibility, motion and responsiveness follow house rules. Where they conflict, say so and record the deviation. Three-accent designs, 12px body text and unmapped focus states get adjusted, then flagged in the handover.
4. **Spec first** — one `.cykeek/components/<name>.md` per new component.
5. **Build in dependency order** — tokens, primitives, components, shell, screen.
6. **Pixel pass** — side by side at the reference native width and at 390; compare spacing, alignment, radii and weights, not just colour; iterate until the remaining differences are listed rather than hidden.
7. **Record** — profile, deviations and the close-enough decisions go into `DESIGN.md` so the next dashboard starts from what was learned.

Several references produce one reconciled profile. Conflicting references get a named decision, never an average.

## Figma: the gate

Read `references/platform.md` § Figma before anything else — it carries the node intake, the one-source-capture rule and the mark parity check. Then the gate: check the catalog for Figma MCP tools, allowing one bounded attempt for a lazily attached server. If they are genuinely absent, say what to add — the Figma MCP server in the client's configuration — and **end the turn**. No scaffolding, no approximation from the screenshot, no partial work. The only acceptable output is the configuration instruction.

This is stricter than the browser path on purpose: a missing browser limits verification, a missing Figma MCP removes the source. The two do not get the same fallback.

Two surfaces, two discoveries. The MCP reads the design; the browser verifies the render. Separate probings, separate capability maps.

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
- Promote when three pending share a target, when the user says heartbeat, or when a task closes with explicit approval.
- Never promote without showing the diff; keep the evidence line. A contradicting rule supersedes the old one.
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
| `.cykeek/verify/capability.md`, `.cykeek/verify/tools.md`, `.cykeek/verify/architecture.md` | once per session, written by Preflight; the manifest only when the surface changes, the audit as a diff at setup and after an extraction | 16 lines · one line per task-relevant tool · one line per architecture finding |
| rules card / design card | before state changes / visual acts | 12 lines / 12 + version |
| code gate / lean ladder (`code.md` § Gate, § Ladder) | before code / a multi-line fix | 5 answers / first working rung |
| design / scroll / fidelity gates (`design.md` § Gate, `motion-stack.md` § The scroll score, `motion.md` § Clone) | before visuals / scroll / clone | 5 / 5 / 3 answers + property rows |
| platform / security / git gates (`platform.md` § Android, `windows.md` § The gate, `security.md` § Gate, `agents.md` § Git) | before platform work / audit or boundary claim / git write | 3 / 5 + ledger per surface / 5 answers |
| show block (`process.md` § Stops) | every stop | 5 lines, one question |
| `references/process.md`, `references/design.md`, `references/code.md`, `references/gpui.md`, `references/rune.md`, `references/agents.md`, `references/motion.md` | named routing sections only | 300 lines each |
| `references/motion-stack.md`, `references/graphics.md`, `references/review.md`, `references/security.md`, `references/ui-traps.md` | named routing sections, or a cited trap | 230, 190, 120, 260 and 140 lines |
| `references/platform.md`, `references/domain.md`, `references/windows.md`, `references/ui-sdk.md`, `references/rust.md`, `references/infra.md`, `references/integrations.md`, `references/glass.md`, `references/apple-design.md` | when their routing row names them | 200, 60, 300, 260, 240, 240, 160, 200 and 200 lines |
| `references/context.md`, `references/workspace.md` | when their routing row names them | 120 and 140 lines |
| `references/rea-targets.md`, `references/rea-evidence.md`, `references/rea-environments.md`, `references/rea-development.md` | authorized investigation, capture/replay or investigation-tool development | 300 lines each |
| installed skills | only when the reference hands off | at most one at once |

If a generated file exceeds its cap, tailoring failed — cut rows, do not cut rules. A hub over its cap is two hubs.

## Common sense, written down

- Infer from the repository before asking a human, and never ask the same fact twice across sessions — check `HEARTBEAT.md` first. Prefer a stated assumption to a blocking question, except in the Phase 1 interview where a wrong answer changes the whole contract; when the repo and the answers conflict, the repo wins and the conflict is reported in one line.
- Never let setup become the task. If a feature was requested, set up the minimum that makes it buildable, say so, and start building.

## Before you stop

Seven questions. A "no" is not a note to make later.

- Every act carried a receipt, or the session says which rule it read before acting.
- Every claim of verified names a measured window and what was actually seen there; every V case reads PASS, or the deviation is recorded and approved with a date.
- Every artifact is indexed under `.cykeek/`; fresh logs inspected where applicable, cleanup independently checked, retained reasons/release conditions or pruned records replace dead links.
- Nothing was written outside the `cykeek:begin` / `cykeek:end` markers, and nothing was installed.
- `HEARTBEAT.md` holds this session's corrections, or says there were none.
- Delegation matches task scope with recorded inline/serial reasons; language checked, workers released at close or named with reason, incomplete cleanup blocks close.
- The next session can start from the files on disk, without asking me what happened.
