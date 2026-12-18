# Cykeek

A skill that prepares a project so an agent arrives already knowing how to work in it.

## The problem

Every new session starts blind. The agent does not know your stack, does not know your design system, and of the forty-odd skills installed it picks the wrong ones — or loads four at once and follows none of them properly.

So you explain it again. The tokens are spent, the rules drift between sessions, and the same corrections get made in the same order every time.

Cykeek writes those rules down once, in the project, in the shape an agent actually reads: what to do, where to look, when to act, and what done means.

## What it does

Invoking `/cykeek` offers `Setup / Refresh / Audit only`. Setup writes the applicable contracts; audit writes nothing, records nothing and mutates nothing, while still dispatching read-only workers and an independent reviewer after the subagent probe.

| File | Job | Read |
| --- | --- | --- |
| `AGENTS.md` | how, where and when to act: routing, order, gates, budgets | every session |
| `DESIGN.md` | the design system: tokens, components, responsive rules, reference cloning | only when the task touches UI or motion |
| `HEARTBEAT.md` | the learning loop: what to capture, when to promote it | status and pending, every session |

Nothing is installed and nothing is overwritten. Existing files are edited only inside `cykeek:begin` and `cykeek:end` markers.

## How it works

Seven phases, in order, with a proof pass before the handoff.

1. **Detect** — mode/boundary before broad scans or dispatch; after the mandatory preflight subagent probe the orchestrator decomposes and dispatches bounded workers. Inventory the agreed first-party boundary, new or existing, with or without Git: hidden configuration, nested instructions, tracked/untracked paths, relevant configs/entries/source/tests. Exclude secret/binary/vendor/dependency/generated contents, reject link escapes, account for pagination and partial coverage. Existing contracts or clean Git never prove greenfield or a fresh map. One orchestrator owns Frame/contracts/combine/reviewer/curation, never builds or grades.
2. **Ask properly** — show detected defaults once: `Setup / Refresh / Audit only`, `whole first-party workspace / named paths`, `lowest context / fastest delivery / strongest verification`, `independent workers / run it serially`. Ask only unresolved choices and up to five unanswered goal questions; never re-enter detected facts. At most three second-round gaps. Preferences change scheduling, not security, proof or Figma approval. Audit-only skips only the write probe, dispatches read-only workers and an independent reviewer, zero writes/records/mutations; report limits, never independent readiness.
3. **Frame** — the answers compress into a ≤15-line Frame: request, kind/flow (Triage absorbed), observed vs expected, goal, scope/non-goals, constraints, unknowns, acceptance assertions, risk and confirmation, plus bounded decomposition parts with cited knowledge folders/sections, deps, owner, assertion and cap. It replaces Brief and makes the agent act on the problem rather than on the request.
4. **Tailor** — the Frame selects a subset, not a variant of everything. A prototype marketing page drops the release gates, `react-doctor` and `prune-tests` rows entirely; a production dashboard keeps them and adds density modes, table rules and the chart cleanup pass. Tailored output is materially shorter than generic output.
5. **Write** — creates contract records freely; application token/theme writes require scoped Figma confirmation before a marked, previewed diff. Pending approval never permits application scaffolding. Dependencies, lockfiles, lint config and existing source remain untouched. `AGENTS.md`, `DESIGN.md` and `HEARTBEAT.md` are shared; one marked `.gitignore` block excludes only `.cykeek/`, with contract exceptions. Refresh migrates the old four-path block without changing outside rules. Layout findings - feature logic in an entry file, device access outside `hardware/`, private cross-feature imports or import-time device opens - go in `.cykeek/verify/architecture.md` with owners/checks. Setup never extracts them; the handoff names a bounded Part 2 task under the changing-code rules, baseline and untouched paths re-run.
6. **Hand off** — nine setup checks, files written, map coverage/exclusions/unknowns, architecture findings, next route/action. Audit-only reports applicable checks/proposals in the reply after read-only workers/reviewer, zero files/records; unperformed checks stay unverified. Inventory is not deep inspection or complete understanding.

After setup, every request runs eight gates — Orient → Frame → Route → Contract → Slice → Prove → Show → Close — opening with a rules-card receipt, and always runs decompose → assign cited `references/` knowledge folder/sections/deps/assertions/caps → dispatch ≤3 workers (one writer/file) → combine → independent reviewer at gate 6 against the Frame and cited skill sections → delta loop if FAIL (≤3 rounds) → curation (≤5 lines). Orchestrator owns Frame/decomposition, routing, contracts, combine, reviewer dispatch, acceptance, cleanup dispatch and final curation; it never builds or grades. Design work routes through Figma confirmation before code; contract rows and design-code dispatch/resume carry revalidated approval evidence. Independent review checks approval separately from implementation parity. Trivial work uses one part, never skips Frame, dispatch, review or curation. Inline build exists only under the user's exact `run it serially`, still with independent review; absent delegation stops. Contracts and ≤8-line outcomes live in `.cykeek/verify/<task>.md`, states `PLANNED` to `SHIPPED`; UI adds UX, Direction, Build and Review lenses. Cleanup verification is separate and read-only. Updates lead with outcomes/decisions/blockers and compact evidence tables, not narration, log dumps or invented percentages.

Refresh compares inventory/content identities and instruction scope with the map/manifest, not counts, timestamps or clean Git alone. Re-read affected inputs, invalidate dependent chunks, update stale owned sections only; preserve user edits and pending work. An unchanged second refresh leaves contracts/map byte-identical; current-session capability evidence refreshes separately.

## What lands in your project

### `AGENTS.md`

The process contract, capped at 240 lines. Sixteen sections start with a twelve-line **rules card**: precedence, receipt, code/design gates including mandatory pre-code Figma confirmation, English-only agent communication/workspace prose across restarts, delegation, runtime evidence, safe cleanup and re-read triggers. Check language before sending/accepting; return drift to the same worker. Preserve quotations, identifiers, paths, raw evidence and requested localization; only an explicit scoped user override changes communication language, recorded and propagated. Remaining sections bind facts, routing, approval ordering/evidence, completion, heartbeat, verification, orchestration, research, absorption and installed-skill initialization.

The non-negotiables are the rules that hold even when no skill is loaded — the ones that decide whether the output looks like a considered interface or like everything else an agent produces on a first attempt.

### `DESIGN.md`

The design system, capped at 300 lines, fifteen sections: a twelve-line design card, principles, reference profiles, colour, type, space/grid, elevation, motion, iconography, density, responsive rules, component contracts, composition, voice and acceptance checks. The reference profile records Figma approval status, link/fileKey/nodes, reviewed revision or identified capture, exact scope, verbatim user confirmation/date and revalidation; the task ledger holds the same identity. The card alone is not approval.

Components are specified before they are built. Each one gets a sixty-line spec in `.cykeek/components/`: purpose, anatomy, tokens consumed, every state including empty and error, behaviour per breakpoint, motion, accessibility, anti-patterns and acceptance checks. The index at `.cykeek/components/index.md` is seeded at setup from what the repo already ships — one canonical per family, with its path — and every value in `DESIGN.md` cites extracted file/line or confirmed Figma node/revision provenance; missing/conflicting values remain gaps, never invented defaults.

The responsive ladder is binding, not advisory: breakpoints 360 through 1440, `clamp()` type, 44 by 44 touch targets, hover motion gated behind `(hover: hover) and (pointer: fine)`, dashboards that collapse their sidebar, regrid KPIs 4 to 2 to 1, and decide per table between card-per-row and horizontal scroll with a sticky first column. It also carries the phone-specific fixes — no sticky hover, `100dvh` instead of `100vh`, inputs at 16px so iOS does not zoom the page.

### `HEARTBEAT.md`

The learning loop, covered below.

### `.cykeek/`

The depth, loaded when needed: state/manifest, a <=40-line `verify/workspace-map.md` linking detailed coverage partitions and <=15-line cited decision chunks, exact tool recipes, build/run evidence, components, decisions and research. Coverage names inspected/indexed-only/excluded/blocked areas, source lines, input identity and unknowns; no raw inventory in boot. Only `.cykeek/` stays local. Shared contracts remain trackable even under an earlier `*.md` rule; commits/pushes require authorization and secret review. Conflicting ignore rules/tracked local artifacts block with a proposed fix, unrelated docs untouched. No Git is valid, never initialized by setup.

## The routing table

The core of the skill is `references/INDEX.md`, one knowledge base of 16 self-contained folders under `references/<knowledge>/` (hub, local references/assets, `deps.md`, dedicated `evals/`), and a routing table keyed by the artifact being produced, not by a skill. Read the index, then only the one matching folder's named sections; never crawl root/flat or sibling folders. Ask for a stagger and it reads `references/motion/motion.md`; ask for a design review and it reads `references/cykeek/references/review.md` § Design review; ask why an animation stutters and it reads `references/motion/motion.md` § Audit. No round of "what do you mean by a stagger" first.

It also encodes the four ways a large skill library makes an agent worse:

- **The reference is already loaded.** A live skill is the exception, one per turn, and only when the reference hands off to it.
- **Never a reviewer and a builder for the same artifact** in one turn.
- **No cold-loading a skill that prints a canned line and stops.** Several installed skills open with a fixed greeting and wait for a question. Loaded at the wrong moment they stall the session, so they are always invoked with the task stated.
- **Never two overlapping taste skills together.** `unslop-ui` and `design-taste-frontend` do the same job in different vocabularies; picking both produces contradictory instructions.

Domain and enterprise skills — DDD, Fowler, Clean Architecture — are scope-gated to non-UI work, so a landing page never summons them.

## The heartbeat

Capture is automatic, promotion is deliberate. A contract that silently rewrites itself rots within a week, so the two are separated.

- **Corrections are always captured.** You say "tighter" and the rule lands in `HEARTBEAT.md` with the quote as evidence, immediately.
- **Confirmations are captured only when explicit** — "perfect", "ship it", "that is it". Never inferred from silence.
- **Nothing reaches `AGENTS.md` or `DESIGN.md`** until three pending rules share a target, you say "heartbeat", or a task closes with clear approval — and then only after the diff is shown.
- **A contradicting rule supersedes the old one** rather than being appended next to it.

The point is that you explain something once. The next session starts already knowing it.

## Nothing is done until it has been seen

A build that compiles and a suite that passes prove the code runs. They prove nothing about what it looks like — and "tests pass" is the most common way an agent declares a screen finished without ever loading it.

So visual checks are test cases. Each is a stop, a measured window, an assertion and a status, and a suite holding a single FAIL or UNVERIFIED is a failing suite:

| ID | Stop | Window | Assertion | Status |
| --- | --- | --- | --- | --- |
| V1 | `/pricing` | 1536×824 @1.25 | three tiers, 24px gutters, equal heights | PASS |
| V2 | `/pricing` | 390×844 @3 | tiers stack, no horizontal scroll | FAIL |
| V3 | hero CTA hover | 1536×824 @1.25 | hover fill, press feedback, no shift | UNVERIFIED |

A window is measured, not imposed. Before the first capture the agent writes down what the window actually is — `innerWidth × innerHeight`, `devicePixelRatio`, the zoom, the browser or native chrome, the theme — and the case names that window, `1536×824 @1.25`, never a target width. The measurement is made once per browser process and kept in a card — `card: w1 · 1536×824 @1.25 · chrome · dark` — that every later capture, case and review cites, so the same window is never re-probed per screenshot; a killed process, a resize, a zoom or a theme change is what starts a new card and a new round. The capture is taken at the size the product is really used at, because a layout judged at a size nobody runs is a layout nobody has seen. And when the image disagrees with the expectation, the image wins about what is and the design wins about what should be: the delta is recorded as two numbers, the expectation named as the hypothesis it was, and the fix lands in the layout rule the window exposed — never in a media query, a `clamp()` or a breakpoint added until the screenshot agrees. That reflex is how an agent breaks a page that was right. The capture then travels with the claim — the window on the line above the image, the delta in the sentence below it — because a described screenshot is a claim about an image nobody saw.

The run continues until one of two things happens: every case reads PASS, or you explicitly accept the remaining deltas, which are then recorded with the date and the reason. Silence is not approval, and a green build is not approval.

If two rounds reduce nothing, it stops and brings you the list — which case, which window, what it tried — instead of handing back something it has not looked at.

### When you hand it a video

A gif, a screen recording, a still or a link is an instruction to match, not to riff on. `references/motion/motion.md` § Clone sets the fidelity level from your words — moves the same by default, pixel-perfect only when you ask — reads the frames for start, duration, easing and stagger, writes one row per element per property, rebuilds in the stack the project already uses, then captures the copy the same way and compares: 80 ms on timing, 40 ms on stagger, 2 % mean pixels when you asked for exact. Five rounds without a gain and it stops with the failing row, its numbers and the reason. A still image carries no timing, so from a still alone it asks for the recording.

### When the project is Android

Android work is gated by project evidence or an explicit request, not a web mention. `references/android/android.md` selects exact official Google task specialists, then requires their prerequisites, ordered workflow, relevant references, troubleshooting and verification. Existing stack/versions stay intact; no universal phone, Compose or window-width defaults. Catalog coverage is not device proof: results name the exercised target and checks; missing evidence stays UNVERIFIED. Optional skills can be read from official source without installation.

### When the project is Rust

Rust is gated the same way and read from `references/code/code.md` § Rust — the crate, the edition and the MSRV named before the first line, then four commands in order — `cargo fmt --check`, `cargo clippy --all-targets --all-features -- -D warnings`, `cargo test`, `cargo doc --no-deps`. A lint is fixed, not silenced: `#[expect(clippy::x, reason = "…")]` goes on the narrowest item, `#[allow]` is for generated code, and `#![deny(warnings)]` never goes in source because the next toolchain breaks the build. Unsafe rules carry stable IDs (`rust/unsafe-safety-09`, `rust/unsafe-ffi-01`, `rust/unsafe-general-03`), so a review cites one instead of saying “unsafe is dangerous”. The API rules are one line each — borrowed parameters, no `bool` flags, errors that implement `Error + Display + Send + Sync`, no `.clone()` to satisfy the borrow checker — and the workspace is what the manifest says: `crates/<name>/` members, a stated MSRV, `Cargo.lock` committed for binaries, and `target/` treated as build output that is never copied.

### When the app is a native window

Desktop software/apps have required defaults in `references/design/design.md` § Window: 100% app scale (normal app zoom, not forced Windows display scaling); a mandatory Settings > Display selector for 100%, 125%, 150% and 200%, with a persisted choice and reset to 100%; native DPI awareness and accessibility text scaling preserved. The title-bar area must drag the window from the first runnable build: use native chrome, or native drag handling with interactive controls excluded. Fresh launch, switching/relaunch/reset, dragging and caption controls require real-window checks; missing native input or DPI modes stay UNVERIFIED. These requirements enter generated `AGENTS.md` §§7–8 and `DESIGN.md` §10, never websites, mobile apps, CLIs, services or libraries. A Rust app that draws its own window reads its framework's own hub, and the two never mix: `references/gpui/gpui.md` for GPUI, with its retained entities, elements rebuilt every frame, the token system that replaces CSS (a 16px rem base, a four-step text ramp, three densities, a fourteen-step spacing ladder, four elevations), the component contract with its eight states, and the twelve traps that compile, from `cx.new` inside `render` to a thousand rows with no virtualization. `references/rune/rune.md` for Rune, a different framework with a different API: the view as a function of state, the pinned `dev` rev and its patch table, declarative springs, headless renders and trees, and the platform-only behaviour that needs a real window. `DESIGN.md` still owns the decisions; each hub says how its framework spells them.

### When the product ships on Windows

Windows work is gated the same way, from `references/windows/windows.md` — the marker (a `.csproj` on `net8.0-windows` or later, a `Package.appxmanifest`, `winapp.yaml`), then three answers before any XAML: which surface, which identity (packaged or unpackaged), which toolchain. It carries the audit as four buckets — present, missing, uncertain, optional — packaging and identity through `winapp`, signing where the certificate's publisher must equal the manifest exactly, the WinUI 3 mechanics and their landmines, launch verification that a process exit cannot satisfy, and the WinDbg ladder with its ten triage rows, so a dump is read rather than guessed at.

### Where the work leaves its files

A session leaves indexed evidence under `.cykeek/`, nine entries owned by `references/cykeek/references/workspace.md`. Each run records source/run identity, exact commands, readable log query and an owned artifact inventory; capture names include case, measured width and round. After testing/review finishes, automatically dispatch bounded cleanup with project dependencies, active readers/processes and an exact task-owned disposable allowlist. Preserve source, permanent tests/fixtures/assets, secrets, supplied originals, other tasks, pending approval captures, unresolved failures and cited investigation witnesses; unknown ownership stays. After acceptance, prune released routine evidence, retaining compact results/reproduction commands and explicit pruned records. No broad deletion or junction escape; an independent verifier checks actual paths/bytes, retained evidence/links, diff and relevant smoke check. Incomplete cleanup blocks close; file deletion never proves live-resource cleanup.

### Cheap sessions

Long work uses fifteen-line source-cited chunks with input identity behind a twelve-line index (`references/cykeek/references/context.md`); reuse unchanged claims, invalidate affected content/instruction changes. Every request dispatches workers after the subagent probe (≤3 active, one writer/file); audit-only uses read-only workers/reviewer. Research cards expire after 7 days for crate docs, 30 for stable std, 365 for release notes; project inputs require current identity. No measured token/cost savings without telemetry. Software proof still needs an isolated development target and fresh readable success/safe-failure logs, independent checks of correlation/redaction/concurrency, real exit codes and preserved stdout. Reuse logger/native/schema (`references/infra/infra.md` § Logging), keep durable logging, separate build output. Docs record runtime n/a, no invented execution or dependencies.
### The smallest complete change

Before a fix is written, `references/code/code.md` § Ladder asks for the first rung that fully works: does it need to exist, is it already in this codebase, does the standard library or the platform do it, is there an installed dependency, can it be one line, and only then the minimum that works. Reading comes first, and scope is every caller, test and fixture the change reaches — lazy about the solution, never about the change. The source itself carries no comments: not a banner, not a `TODO`, not commented-out code, because the sentence you were about to write is the name of a function that does not exist yet, and the fix is to write that function, rename the symbol, or delete the code. A deferral is a row in the run's ledger, where the next session reads it, and the only survivors are the four things a tool consumes: a licence header, a tool directive, a Rust `// SAFETY:` block above `unsafe`, and a one-line `///` on a public item. Validation, error handling, security, accessibility and whatever was asked for are never cut for size. Logic with a branch, a loop, a parser, money or security leaves one small test behind, and a deliberate shortcut is a `shortcut: <limit>, <when to upgrade>` row in that ledger, so it has a trigger. The ledger is what `references/cykeek/references/review.md` reads — the same file that turns a diff or a whole repo into ranked findings, each with a concrete case, a four-part explanation, a verdict and a `Not checked:` line.

### The gates, in order

Every request runs eight gates — Orient → Frame → Route → Contract → Slice → Prove → Show → Close — each with a named return when it fails, and the mandatory worker → combine → independent reviewer → curation pipeline; trivial work uses one part, never compression that skips approval, review or proof. Every stop shows at most five lines - state, changed file/lines, command/output proof, next, one question - then waits. Budgets remain finite: Frame 15 lines, contract 40, assignment 12, outcome 8, show ≤5; three rounds per assertion, three rows per batch, three active workers, one writer per file, two attempts per gate, one question per stop; a cap stops, never waives approval.

### When the question is security

Security is gated too: a one-line question is answered in one line, and a full audit starts only when you ask for an audit, a pen test or report files. `references/security/security.md` is the protocol — five gate answers, three verdicts (`confirmed`, `needs_validation`, `rejected`), a severity only where impact was demonstrated, a coverage ledger with one unit per surface and class, and a verifier who did not hunt. `references/security/security.md` § Classes says what to look at by surface, from injection and access control through HTTP framing, browser context, data isolation, supply chain, cloud, agents and MCP. Probing a live system is never the proof: a deployment fact outside the source becomes `needs_validation` with the exact missing observation, and the report states its coverage instead of implying it.
### It does not assume which tools exist

Preflight checks reasoning/image input, then filters the live session catalog/namespaces and lazily discovers task-relevant exact schemas. No guessed paths/arguments or blanket service probes. A cheap read-only connection check per needed service proves connection only; navigation/capture/writes need their actual authorized result/readback. Unused services stay unverified, not blockers. Figma node reads prove neither write/render access nor design confirmation.

The first authorized write/readback proves the matching recorded write path or discovered edit tool; no dummy external mutation. Local scratch is allowed only without an edit tool, after the Frame, never audit-only. Denied access stops; uncertain mutation outcomes require reconciliation before safe/idempotent bounded retry. No install to gain a writer. Record one winning `Write path:` line inside AGENTS markers.

`verify/tools.md` stores exact callable/schema/arguments, permissions/prerequisites, current session/resource, result interpretation/readback and invalidation. Plans may cite unproven gated operations; execution waits for checked prerequisites, PASS for actual evidence. Independent reads/discoveries run together; dependent calls/shared tabs/files/documents/builds serialize. Reconnect invalidates affected evidence/refs, not unrelated source. Compact filters/pages retain assertion evidence; no blanket readiness or efficiency claim. Setup records follow the Frame; audit evidence stays in its reply and read-only workers/reviewer run after the subagent probe.

### Figma

New/unconfirmed screens and revisions to confirmed designs require Figma approval before design-related code. Reuse the supplied/existing link; otherwise ask for the canvas link, never silently create a file. Inspect/reuse the current design system; missing/conflicting primitives are questions, not invented starter tokens. Prepare the proposal in Figma, show its exact link and render, iterate until explicit user satisfaction/confirmation of that revision and scope. No HTML/React prototypes, application scaffold, token/theme writes or picker before confirmation-even during setup. Frame acceptance, "continue", silence, green tests and agent-authored "approved" do not qualify. Missing required MCP read/write/render access blocks dependent design work; no screenshot approximation. Non-visual work, read-only reviews and setup-only contract records remain allowed.

Approval identity lives in the DESIGN reference profile and task ledger: link/fileKey/nodes, reviewed revision or saved capture, exact scope, verbatim user confirmation/date. Revalidate source/system before each design-code dispatch/resume; changed sources or requested revisions invalidate affected scope, including shared-component consumers, and return to Figma. Unchanged confirmed implementation/restoration reuses evidence after revalidation. Design confirmation differs from later task acceptance; neither grants commit/push permission. One identified render per reviewed revision records rendered/natural size and saved PNG; unchanged evidence is reused. Recursively cover nodes, batch independent reads, write a closed node spec. Independently count parity both ways: every source mark appears, every app mark traces to a node, chart defaults included. Pixel equality requires an actual comparison tool; otherwise `UNVERIFIED`, with measured geometry/type/count evidence.

## The rules ship with it

`references/INDEX.md` indexes 16 self-contained knowledge folders, each with its hub, local references/assets, `deps.md` dependency manifest and dedicated `evals/`; read the index, then only the one matching folder's named sections. `references/cykeek/references/process.md` owns the eight gates. The 211 domain cases are split across the 16 knowledge folders: 202 original preserved once with IDs/order, plus 9 evolution cases; each folder also carries the eight always-on pipeline assertions; `node references/<knowledge>/evals/check.cjs` validates one folder and `node references/cykeek/evals/check-all.cjs` validates layout, paths, caps and source tails. Existing design, review and glass owners stay authoritative. `references/apple-design/apple-design.md` distills `dickwu/apple-design-skill` at `ab027f02f51572fcf494cbc182dd26b888a1d2bd`: Apple HIG source discipline, five review lenses, cross-platform scope, focused reviews, heritage and code audits. Its MIT notice is preserved; 123 Apple-owned HIG pages stay linked-only, current official pages required for claims. Four REA hubs absorb `morluto/rea` v7.0.0 (MIT), pinned at `6d2404983fbc2d5d9778510cecb49e20bc08d948`: `references/rea/references/rea-targets.md` routes authorized shipped artifacts, not complete-source repositories; `references/rea/references/rea-evidence.md` preserves identity, coverage, claims and recovery; `references/rea/references/rea-environments.md` covers consent, protected state, capture, grading, export and fresh replay; `references/rea/references/rea-development.md` covers bug-fix, optimization, tool-contract, CI and changelog proof. Upstream skills remain optional depth; no engine or pull script runs. `references/design/assets/picker.html` remains verbatim prototype chrome.

They are why it never depends on what a machine has installed. A routing row names a reference, not a skill. If the matching skill happens to be present it is loaded for depth; if it is absent, nothing breaks, because the reference was the contract all along.

One hub per task, only the sections the routing row names, at the moment the row is reached. The non-negotiables in `AGENTS.md` cover ordinary work, so most tasks read none.

`references/cykeek/references/agents.md` § Git is opened before any git write. Commit only when asked, locally, one per logical change; follow-up edits amend only unpublished work, with a truthful message. Push requires separate authorization. The author is the project's identity — never an agent, co-author or trailer. Logging guidance is original synthesis of `boristane/agent-skills` at `8aa14dd16a1340a6049e6d7cd58e2ed52333a550`: one skill/four rules, MIT declared upstream but no license notice supplied; no code/examples copied.

## Install

The repository *is* the skill folder. Clone it into place and it is ready — no installer, no copy step, no build.

All projects:

```bash
git clone https://github.com/Cykeek/Cykeek-Workflow.git ~/.agents/skills/cykeek
```

```powershell
git clone https://github.com/Cykeek/Cykeek-Workflow.git "$HOME\.agents\skills\cykeek"
```

One project only:

```bash
git clone https://github.com/Cykeek/Cykeek-Workflow.git .agents/skills/cykeek
```

Update:

```bash
git -C ~/.agents/skills/cykeek pull
```

Restart the session afterwards. `cykeek` then appears in the skill list and responds to `/cykeek`.

The folder must be named `cykeek`, because the specification requires the directory name to match the `name` field in the frontmatter. Cloning into a differently named folder is the one way to break this.

## Use

```
/cykeek
```

With nothing else, it interviews you:

```
Detected: Next.js 15 · React 19 · TS · Tailwind 4 · shadcn · motion · pnpm · no AGENTS.md
Choices: Setup / Refresh / Audit only · whole first-party workspace / named paths · lowest context / fastest delivery / strongest verification · independent heavy scans / run it serially
1. What problem does this solve, and for whom?
2. What does done look like — the one screen or flow that must be right?
3. What exists today: nothing, a Figma, a screenshot, a half-built repo, a live URL?
4. What should it feel like — a product you would point at, or three adjectives?
5. What cannot change — stack, brand, deadline, integrations, people?
```

Then it compresses the answers into the ≤15-line Frame it will build from:

```
Request:    invoice list that shows which invoices are overdue
Kind/flow:  build / product UI
Observed:   freelancers cannot tell which invoices are overdue
Expected:   the list sorts by lateness; paid and unpaid filter in one click
Goal:       solo freelancers see overdue invoices at a glance
Scope:      invoice list, filters, empty/overdue states
Non-goals:  full accounting suite, export pipeline, mobile app
Constraints:Next 15, shadcn, two weeks; feel linear.app - quiet, dense, one accent
Unknowns:   assumed: auth is out of scope for this pass
Accept:     V cases for sort/filter/empty/overdue at 1440 and 390
Risk:       table density at 1440; the empty and overdue states
Confirm:    Figma proposal/confirmation required before design code
Parts:      1. Figma proposal/confirmation - references/design/design.md § Figma approval
            2. invoice list and filters - references/design/design.md § UX
            3. row motion and empty states - references/motion/motion.md
```

Answer unresolved items only; `defaults` accepts displayed ordinary defaults, never authority or design approval. Pass detail inline to skip answered questions:

```
/cykeek a fintech dashboard, screenshot attached
```

Then it works from the generated files for the rest of the project's life. You do not invoke it again for a normal task — the agent reads `AGENTS.md` and `DESIGN.md` and routes itself.

Two mechanisms keep that true as a session gets long. The **rules card** — twelve lines at the top of `AGENTS.md` — is read before any act that changes state, and the act opens with a receipt naming the card version and the section it followed; an act without one is a failure, however good the output. The **code gate** is five answers before the first line of any code change — what owns this, step or leap, what is hidden, what is refused, what proves it — which is what the twelve coding books reduce to once their ceremony is removed. The **design gate** is its twin for visuals, and it opens with behaviour rather than style: the job and the one action, the order of importance, the flow and every state, where the look comes from and which three defaults it refuses, and what proves it — then the design card at the top of `DESIGN.md` holds the answers — twelve lines, its own version — so a later session builds from them instead of re-deriving taste.

## Illustrative run — not execution evidence

```
/cykeek a marketing site for a scheduling tool, expressive motion, production
```

It detects an empty directory, so it asks only what it cannot infer. You answer the two it asks. It prints:

```
AGENTS.md      214 lines    18 routes active    delivery: production
DESIGN.md      287 lines    motion: expressive   density: comfortable
HEARTBEAT.md     34 lines    pending: 0
.cykeek/                    verify/workspace-map.md, coverage partitions, capability.md, tools.md recipes, architecture.md; state/manifest

Pending: no canvas link/system supplied; no invented starter or design code.

Next route: references/design/design.md § Figma approval, then references/motion/motion.md
Next: ask for the Figma canvas; prepare/show hero and pricing before code.
```

## Guardrails

- Never edits installed skills or agent config: no writes to `~/.agents`, `.claude`, `.cursor` or `.codex`.
- Never touches dependencies, lockfiles, lint or format config, or existing source. It reports a layout finding instead, and the extraction runs as its own bounded task.
- Never rewrites hand-written content outside its own markers.
- Never invents stack facts it did not detect; a missing config is a fact, not a mystery to solve.
- Never asks the same fact twice across sessions — `HEARTBEAT.md` is checked first.
- Never acts on remembered rules: the card is read, the section is cited, and a receipt that names a section which does not exist is caught at close.

## Requirements

Any client that discovers Agent Skills from `.agents/skills/`. No Node, no build step, no dependencies. The skill is Markdown, `references/INDEX.md` plus 16 self-contained knowledge folders (hubs, local references/assets, `deps.md`, per-folder `evals/`), one HTML asset, and the global validator `references/cykeek/evals/check-all.cjs` (Node optional).

Two model traits are not negotiable, because the contract rests on them: reasoning over its own evidence, and image input. Both are checked before a question is asked, and a session missing either is stopped with the fix — switch the model — rather than run degraded.

Task-required checks are scoped, never a global tool PASS. Record <=16-line capability evidence and compact `verify/tools.md` recipes after the setup Frame (ordinary work: Orient), audit-only in the reply. Every request requires proven subagents (probe once before dispatch); missing capability stops or needs the user's exact `run it serially` with independent review; serial approval never permits self-grading. Required visual/Figma routes block without access, other unused services do not. Refresh current session/resource evidence; connection restores no operation proof. No Node/build/dependency is required to use the Markdown skill; Node runs the optional validators; prose evals describe checks, not executed results.

## Layout

```
SKILL.md                          the skill itself
AGENTS.md, HEARTBEAT.md           repo contract and status (installed with the skill)
README.md                         this file
references/INDEX.md               the single knowledge index: read first, then one folder
references/<knowledge>/          16 self-contained knowledge folders (cykeek, android, apple-design, design, motion,
                                  glass, code, domain, infra, integrations, rea, rust, gpui, rune, windows, security)
  <knowledge>.md                  the hub, read at named sections only (line-capped, ends with source line)
  deps.md                         local knowledge, optional installed depth, prerequisites, cross-links, eval paths
  evals/evals.json                211 domain cases: 202 original preserved once with IDs/order + 9 evolution, 8 pipeline assertions each
  evals/check.cjs                 folder validator; evals/README.md explains ownership
  references/..., assets/...      local depth and assets (picker at references/design/assets/picker.html, copied verbatim; references/cykeek/assets/: evolve.cjs inbox helper, opencode-evolution.ts optional OpenCode adapter)
references/cykeek/evals/check-all.cjs  global validator: 16 folders, 211 unique IDs, pipeline consistency, paths, caps, source tails
```

## Editing

This repository is the source of truth. Edit `SKILL.md`, commit, and pull on each machine. There is no generated copy; the installed folder at `~/.agents/skills/cykeek/` is a byte-for-byte mirror, refreshed after every change.
