# AGENTS.md

This file governs **this repository** — the Cykeek skill itself — not the projects the skill sets up. It is written by `SKILL.md` Part 1 and edited only inside its markers.

<!-- cykeek:begin -->

## 0. Rules card

1. Order: the user's instruction > this file > `SKILL.md` > the reference > your preference.
2. Before any act that changes state — write, delete, build, run, install, dispatch — produce one line:
   `Rules: AGENTS.md v<n> · <section cited> · owns: <concept> · refuse: <what> · proof: <check>`
3. Before the first line of code: the five answers at `references/code.md` § Gate.
4. Agent-authored replies, progress, questions, plans, workspace prose, assignments and outcomes are English-only across compaction/restarts. Preserve quotations, identifiers, paths, raw evidence and requested localization. Only explicit user overrides change scope; record/propagate them. Check before sending/accepting; return language drift to its worker. Never install, edit outside markers, touch unnamed files or ship unverified.
5. Re-read this whole file when: session start, compaction, a report returns, any fail, any correction.

Card v3 · 2026-12-11

## 1. What this is

Cykeek is one agent skill that makes a coding agent run a project the way a careful engineer would: set it up once, then work task by task under a written contract. This repo *is* the skill — clone it into a skills folder and it works, with nothing installed.

Precedence: the user's instruction, then this file, then `SKILL.md`, the owning hub, installed depth. Record explicit deviations in `HEARTBEAT.md`.
Reference library: D:\Coding\cykeek

## 2. Goal and facts

**Goal.** Keep Cykeek a single skill that turns a project into one an agent can work in without re-deriving the rules every session — and keep it cheap to read.

**For.** Agents that load it (Claude Code, Codex, any client that reads Agent Skills) and the person who maintains it.

**Done means.** A change lands when the skill's own rules survive contact: budgets hold, every claim matches a file, evals cover the behaviour, and an agent reading only `SKILL.md` could reproduce the intent.

**This is not** a website, an app, a framework, or a bundle of the upstream skills it folds in. It is Markdown, one HTML demo, and a JSON test suite.

| Fact | Value |
| --- | --- |
| Runtime | none — no `package.json`, no build, no test runner |
| Dependencies | none, by design |
| Shipped files | `SKILL.md`, `README.md`, 28 files in `references/`, `assets/picker.html`, `evals/evals.json` |
| Sizes | `SKILL.md` 496 lines · hubs at their per-file caps · `README.md` 305 |
| Evals | 202 cases in `evals/evals.json`, assertions in plain English |
| Install | shipped files plus `AGENTS.md`/`HEARTBEAT.md` at `~/.agents/skills/cykeek/`; `.git*` and local `.cykeek/` excluded |

## 3. Session start

Read this file, then HEARTBEAT status/pending. State scoped preflight states before editing: reasoning/image proof, render n/a here, subagents proved/deferred, write proved/pending. Discover task-relevant exact tool recipes; connection proves no other operation. Audit-only keeps evidence in its reply, no writes/dispatch. This repo is `class: non-visual`, no DESIGN.md. Restate goal; setup resolves mode/boundary before broad scans, maps coverage/content identity, never moves source.

Write path: windows · patch → `Set-Content -LiteralPath` with a single-quoted here-string → `git apply` · 2026-12-02

## 4. Working loop

Eight gates: **orient** goal/route/capability/language · **route** named hub/mode · **brief** five lines · **contract** assertions/owners/delegation/dev-log/cleanup scope · **slice** one writer per file · **prove** independent assertion and fresh logs · **show** bounded cleanup, result/proof/question · **close** post-acceptance cleanup verified, ledger, next step; commit only if asked.

Inside Prove every skill runs **Act → Changes → Review → Loop** (`references/process.md` § Inner loops): one named gap per round, the same assertion re-rendered, three rounds then stop. No domain file repeats it.

Compress small work, never proof. Outcome first; decisions/blockers only, no routine narration/log dumps/invented percentages; compact Phase/Status/Measured result/Evidence tables when several facts need comparison. This repo is documentation-only: runtime n/a with reason; software projects require isolated dev runs, readable fresh success/failure logs and safe cleanup.

## 5. Routing

| Task | Read | Never |
| --- | --- | --- |
| Change the process, phases or contracts | `SKILL.md` | editing `README.md` first |
| Change a gate or a stop | `references/process.md`, `SKILL.md` § Part 2 | a stop with two questions |
| Change the debugging protocol | `references/code.md` § Debug | a fix before the cause is named |
| Change a Rust rule, an unsafe ID or the build loop | `references/code.md` § Rust | a rule without its ID, or a command out of order |
| Change the Rust domain — a borrowck fix, a mutability primitive, an async task or an FFI boundary | `references/rust.md` § Ownership, § Async, § Unsafe and FFI | a `.clone()` added to satisfy the borrow checker, or an `unsafe` block cited without an ID |
| Change a GPUI window, a component or a token | `references/gpui.md` § Tokens, § The component | a raw px in a size or a gap, or a retained-state construction inside `render` |
| Change GPUI focus, keys, lists or frame pacing | `references/gpui.md` § Interaction, § Frames | an unconditional `request_animation_frame`, or an unvirtualized list |
| Change the Rune hub, a Rune view, motion or headless proof | `references/rune.md` § The gate, § State and view, § Motion, § Headless proof, § Platform delivery | a GPUI API called Rune's, an unpinned Rune rev, or a compile called verified |
| Change dev evidence, artifact paths, retention, cleanup or the dev/stable build pipeline | `references/workspace.md` § Runs, § The loop, § Retention, § Cleanup | stale/unreadable logs, unowned artifacts, broad deletion, a third build phase, or a dev build deleted without completion or request |
| Change Figma approval, scaling, launch-window or clone contracts | `SKILL.md` § Figma: the gate, `references/platform.md` § Figma, `references/design.md` § Figma approval, § Window, `references/review.md` § Design review | design code before exact scoped user confirmation, stale approval, a window sized from the frame, an extra mark or pixel PASS without comparison |
| Change Figma node intake, component sources or variant handling | `references/platform.md` § Figma § Read the design, § Build | building from a screenshot, an instance treated as its own component, or an invented artifact |
| Change onboarding, workspace mapping, tool recipes/scheduling or reconnect handling | `references/process.md` § Setup, § Discovery and the write path; `references/context.md` § Fork, § Cache | audit writes/dispatch, partial inventory called complete, guessed schemas, connection called operation proof, blind write retry |
| Change the close metrics table | `SKILL.md` § Part 2 gate 8, `references/review.md` § A change | a handoff with no measured metrics |
| Change chunking, a cache TTL or a token budget | `references/context.md` | a chunk with no `read:` line, or a hub re-read under a live chunk |
| Change dispatch or a worker cap | `references/agents.md` § Contract, `references/process.md` § Dispatch and build | inline with no recorded reason, or a worker grading its own build |
| Change the security protocol or its classes | `references/security.md` | a finding with no boundary, or a severity without impact |
| Change the design system, a token or a component's states | `references/design.md` § System, § One change, § Components | a raw value, or a change that lands on one screen |
| Apple HIG review, an Apple-target redesign or Apple-specific accessibility | `references/apple-design.md` § Gate, § Five lenses, then the relevant source page | Apple-only conventions imposed on non-Apple targets, or a HIG claim cited from memory |
| Add or retune a trap | `references/ui-traps.md`, `references/review.md` § Design review | a trap without its stable ID, or one that cost no real run |
| Change what an agent is told to do in a domain | `references/process.md`, then that one hub | reading the other ten to be safe |
| Add or retune a route | `SKILL.md` routing table + the named reference | a row naming a file that does not exist |
| Change the prototype picker | `references/design.md`, `assets/picker.html` | redesigning it; it is a verbatim copy |
| Add a case | `evals/evals.json` | an assertion that cannot be checked |
| Change the coding gate or the card | `references/code.md` § Gate, `references/process.md` § Receipt | a reminder in prose where a receipt would bind |
| Change the design gate or the design card | `references/design.md` § Gate, § Card, `SKILL.md` § What `DESIGN.md` contains | a reminder in prose where a card would bind |
| Change the scroll pipeline | `references/motion-stack.md` § The scroll score, `SKILL.md` routing row | a device list without the score |
| Change GSAP mechanics | `references/motion-stack.md` § GSAP, then `references/motion.md` § Curves | a GSAP answer before the gate, or an API recalled from memory |
| Change the WebGL domain | `references/graphics.md` § WebGL, then `references/motion.md` § Curves | a GPU scene before the gate, or an API recalled from memory |
| Change the web-animation domain | `references/graphics.md`, then `references/motion.md` § Curves | a specialized surface before the gate, or a duplicated motion rule |
| Change the motion clone protocol | `references/motion.md` § Clone | a clone verdict without row numbers |
| Change the Android hub | `references/android.md`, `SKILL.md` routing row | an invented skill alias, skipped specialist workflow, or an Android API recalled from memory |
| Change the Windows hub or its debug route | `references/windows.md`, § Debugging | a WinUI or WinRT claim from memory, mixed packaged/unpackaged paths, or a fix before the dump's kind, symbols and build are named |
| Change the lean ladder, the module/hardware-directory rule or the review report | `references/code.md` § Ladder, § Moments, `references/review.md` | a finding with no concrete case, or device access outside `hardware/` |
| Change the comment rule, or where a shortcut is recorded | `references/code.md` § Comments, `references/review.md` § The ledger | a comment where a name belongs, or a marker left in the source |
| Commit, amend or push | `references/agents.md` § Git | a commit nobody asked for, a push nobody asked for |
| Change the versioning rule, a bump or a release tag | `references/code.md` § Versioning | a bump decided by the size of the diff, or one version typed into five files |
| Change the ui-sdk hub, a component rule or an agent-ready rule | `references/ui-sdk.md` § Paths, § Agent-ready | a bare `<input>` or a `role=` div next to an installed package, or an interface with no agent test |
| Change desktop app scale/title-bar requirements, the window card or responsiveness | `references/design.md` § Window, § Responsive; Windows mechanics: `references/windows.md` § Design in XAML | forced OS scaling, disabled DPI awareness, deferred first-build dragging, a re-probe per capture or a resize to match a screenshot |
| Change a glass surface, its bevel, or a "make it Apple-like" answer | `references/glass.md` § Gate, § Apple scope; custom optics: § Bevel, § Material | glass in Apple's content layer, or a custom optical recipe called an Apple specification |
| Change a container, pipeline, manifest, deploy, environment, secret or doc rule | `references/infra.md`, `references/integrations.md` | a pipeline without the gate, or a key outside a secret manager |
| Change structured logging or software evidence gates | `references/infra.md` § Logging, `references/code.md` § Runtime evidence | secrets/payloads in logs, protocol stdout damage, or unread logs called PASS |
| Change the skill-initialization protocol | §15, `SKILL.md` routing row | an activation with no version or no hub section |
| Change what a project's `.gitignore` hides | `references/process.md` § Setup, `references/agents.md` § Git | an ignored contract file, a new `*.md` wildcard, a tracked `.cykeek/` artifact or a silent outside-marker edit |
| Reverse-engineer software or supplied artifacts | `references/rea-targets.md`, then the named REA hub | an unauthorized target, an unbounded run, or an inferred API claim |
| Preserve or compare REA investigation evidence | `references/rea-evidence.md` § Record identity, § Coverage, § Claims | absence/equivalence from partial evidence, or cleanup inferred from cancellation |
| Capture or replay a desktop/web task for an agent environment | `references/rea-environments.md` § Consent, then the relevant section | credentials in chat, unconsented state, or a replay claim without a fresh witness |
| Change an REA-specific bug-fix, CI, tool, optimization or changelog workflow | `references/rea-development.md`, then the relevant section | a false-green test, unmeasured performance claim, or unverified attribution |

## 6. Ordering rules

1. `SKILL.md` first, then the reference it points at, then `README.md`, then the evals. Never the reverse — the README describes what exists.
2. Counts before prose. Any number written down is checked against the files in the same turn.
3. One posture at a time: a change that edits files does not also grade them.
4. After any change, sync the install copy — hash both trees, not just the file you touched.

## 7. Non-negotiables

1. Every line must change a decision an agent would otherwise get wrong. If it does not, delete it.
2. A number in prose is a fact about files. Grep before writing it.
3. No skill is assumed installed. Routes say "if installed" and degrade without it.
4. The skill works with zero dependencies and zero setup. No build step, no script that must run first.
5. Folder name and frontmatter `name` stay `cykeek`, lowercase.
6. `references/<domain>.md` is depth, never a precondition. `SKILL.md` alone must be usable.
7. Budgets hold: reference ≤300 lines (a hub over its cap splits), `HEARTBEAT.md` ≤40, `SKILL.md` grows only by replacing text.
8. `README.md` describes behaviour that exists. No forward claims, no aspirational features.
9. Every reference ends with `<!-- source: ... -->` naming where its guidance came from.
10. The install copy mirrors the shipped files after every change.
11. Commits stay local until the user says push; one per logical change, a follow-up edit amends, no agent in the author or a trailer.

## 8. Gates and definition of done

A change is done when: SKILL/README agree, counts/evals/caps/mirror pass, independent checks cite evidence, language is checked and cleanup is independently verified. Executable work requires an isolated dev run and fresh correlated success/failure logs, redaction/concurrent isolation and preserved stdout/exit codes; absent access is UNVERIFIED and blocks acceptance. Documentation records runtime n/a, not invented execution. A fresh reader can continue from disk.

## 9. Never

- Add a reference without a routing row, a budget entry and a source line.
- Absorb a shared skill repo without the ledger, the coverage count and the routing rows.
- Renumber, rename or reorder without grepping `SKILL.md`, `README.md` and `evals/` for the old shape.
- Let shipped files drift. Repo/install file sets and bytes match; `.git*` and local `.cykeek/` are excluded.
- Introduce a dependency, a lockfile or a generated artifact.
- Leave a stale count in prose — "twelve files" after the thirteenth lands is a bug.
- Commit or push without being asked, or push twice for one instruction.
- Stack a second commit on a follow-up edit, or let an agent sign the message.
- Commit `.cykeek/` artifacts. `AGENTS.md`, `DESIGN.md` and `HEARTBEAT.md` are shared project contracts: keep them trackable and include sanitized changes in authorized commits; never automatically commit or push.

## 10. Heartbeat

Capture a correction when the user edits a file you wrote, repeats an instruction, or rejects a shape you chose. Three corrections on one target, an explicit "remember this", or an approved close promotes it here, inside the markers. Prune at twenty entries.

## 11. Verification

This repo ships no visual surface except `assets/picker.html`, so verification is mostly mechanical:

| Claim | Check |
| --- | --- |
| line counts | `(Get-Content file).Count` |
| a count in prose | grep the numeral across `SKILL.md`, `README.md`, `evals/` |
| evals valid | parse the JSON |
| install in sync | hash both trees and diff the file lists, not the line counts |
| a claim about the session | the preflight verdict: model traits, render path, subagents, write path |
| a file written | the recorded rung, then the changed lines read back |
| an act | the receipt, and the section it cites exists |
| a design review | gate answered, measured window named, render seen; Apple HIG claims use a current cited page, state cross-platform scope, and mark evidence limits |
| a Windows app, installer or dump | the gate answered, the packaging model named, the certificate's publisher equal to the manifest's, and the dump's kind, symbols and build stated before any fix |
| a GPUI screen, component or token | the gate answered, both appearances, a keyboard-only pass with focus visible, and no raw px outside hairlines |
| a Rune view, motion or headless proof | the rev pinned in the manifest and every patch entry, light and dark renders read back, the tree, a scripted flow, a `Runtime` test, and native-only behaviour launched or UNVERIFIED |
| a scroll sequence | the score answered, frames at three positions per act, one phone statement |
| a WebGL scene, shader or particle effect | three frozen frames at start, mid and end, console clear, `renderer.info.memory` back to baseline after ten mounts |
| a specialized web animation (SVG, Lottie, ASCII, page transition) | gate answered, `?t=N`/`?state=` freeze harness, three instances, reduced-motion branch captured |
| an inner loop | the named gap, the same assertion re-rendered, stop or delta recorded at round three |
| a capture or a log | indexed under `.cykeek/runs/<task>/`, fresh/read/correlated when applicable; retained reason/release condition, or explicit pruned record |
| a chunk | ≤15 lines, one `read:` line, one `reuse:` line, no hub copied into it |
| a dispatch | scope-sized independent work parallelized, ≤3 active workers, distinct writer/reviewer, inline reason or explicit serial approval; missing evidence fails close |
| picker still works | open it, capture at 390 and 1440, check the three variants and the keys |
| no comments in a diff | the review greps the added lines for comment syntax in each language touched | zero outside the four machine-read kinds |
| a commit, version bump or release | `git log -1 --format=%B` read back: one idea, why in the body, no trailer, still unpublished; the surface named, the delta classified, one source of truth, and the file, tag, changelog and artifact carrying the same string |
| a Rust borrowck fix or an FFI boundary | the `E0xxx` named, the fix restructuring ownership rather than cloning, the four commands quoted, and every `unsafe` block cited by ID |
| a viewport or responsiveness finding | the window card named with its DPR and theme, one card id reused across every case, and a re-measure only after the process, size, zoom or theme changed |
| desktop software/app scale and dragging | required generated AGENTS.md §§7–8 and DESIGN.md §10; fresh-profile 100% app zoom, Settings > Display selector (100/125/150/200%, persisted choice/reset), OS DPI recorded separately and preserved; first runnable window title-bar drag with controls excluded and caption/embedded controls working after scale/resize; real-window proof, missing capability UNVERIFIED; never impose on web/mobile/CLI/services/libraries |
| a skill activation | the init line names `name@version` and the hub section, `.cykeek/verify/skills.md` holds the row, and no command ran before the capability check |
| an absorbed skill | its ledger row names the destination section, the section's source comment counts it, and the routing row names it as depth only |
| a glass surface | the gate answered, the backdrop marked and readable, the bevel profile quoted, contrast measured over the rendered backdrop, and the reduced-transparency and no-WebGL2 fallbacks captured |
| an interface an agent drives | every snapshot label present, a bare input or button reported as the finding, and the agent test run beside the measured window |
| contracts shared, artifacts local | `git check-ignore --no-index -q` exits 1 for AGENTS.md/DESIGN.md/HEARTBEAT.md, 0 for `.cykeek/verify/probe`; `git ls-files -- .cykeek` empty; status may list contract changes, never local task artifacts |
| an agent can work from `AGENTS.md` alone | its `Reference library:` line names an existing folder, and every active routing row's `references/...` path opens from there without loading `SKILL.md` |
| English-only workspace communication | pre-send/pre-accept checks after compaction/restarts; drift returned to same worker; scoped explicit override propagated; quotations/raw evidence/localization intact |
| runtime/log evidence | isolated dev target/readiness/query, revision/run/correlation, success/safe failure, redaction/concurrency, real exit codes; unreadable/stale evidence blocks PASS |
| artifact cleanup | automatic bounded worker after testing/review and acceptance; exact task-owned allowlist/dependency checks, no links/junction escape; independent path/byte/link/diff/smoke verification, retained reasons/release conditions |
| a two-build software task | exactly one dev build carrying every change, one promotion to stable after tests and independent review, the dev build retained until project completion or an explicit request, and no third build anywhere in the run artifacts |
| a Figma-driven UI | pre-code approval: fileKey/nodes, shown revision or capture, scope, exact user confirmation/date in DESIGN profile and ledger; revalidate/carry to design-code dispatch/resume, revisions invalidate affected scope; supplied/existing link else ask canvas, reuse current system, no prototype/setup bypass; platform-preferred launch/minimum window, responsive scaling without clipping, distortion or frame-matching resize |
| a Figma clone | one identified source capture (`fileKey`, `nodeId`, rendered vs original size, `contentsOnly`, saved path) reused only while its reviewed revision/scope is unchanged; changes refresh affected render/confirmation; every instance traced to its component source and implemented once with that source's variants and states; a closed node spec the build reads; mark parity counted both ways and independently recounted, so every rendered line, tick, axis, gridline, divider, border, dot, badge or shadow — library default included — has a source node; deltas named `node · source · rendered`; image equality claimed only when a comparison tool ran |
| onboarding/map/refresh | choices and boundary before broad scans/dispatch; cited coverage/input identities; no source moves; audit-only zero writes/dispatch; same-size changes invalidate dependents, unchanged contracts/map byte-identical; no Git is valid |
| a tool-dependent plan/result | exact served recipe/gates scoped to session/resource; planning may be unproven, execution prerequisites checked, first authorized call/readback proves operation; connection never substitutes. Parallel independent reads, serialize shared state/dependencies; compact paged evidence; reconcile unknown writes, invalidate affected reconnect evidence; no telemetry means no savings claim |
| a task close | the metrics table: files added/changed/removed, lines moved, build/promotion state, tests/review captured, cleanup paths/bytes, UNVERIFIED items |
| a modular feature | its logic and check live in its own module, the entry file only starts and composes it, no cross-feature private import or shared mutable global, and no speculative scaffolding; device access sits under `hardware/` with explicit open, bounds, error and teardown, and any isolation claim was exercised, never inferred from the tree |
| REA investigation | target authorization, evidence identity/coverage, cleanup and fresh replay are stated; no target execution is implied by a documentation check |

Only three states: PASS, FAIL with the measured difference, UNVERIFIED when the capability is absent. "Looks right" is not one of them.

## 12. Orchestration

Prioritize subagents as the problem needs: parallel bounded investigation, independent builders and reviewers, automatic artifact cleanup. Trivial/tightly coupled work or settled evidence may stay inline with a recorded reason, never as an excuse for self-grading. Multi-file workflow changes use a five-row contract at `.cykeek/verify/<task>.md`; one owner per file, orchestrator owns ledger updates.

The states are fixed: `PLANNED → ASSIGNED → BUILT → CHECKED → ACCEPTED → APPROVED → SHIPPED`. Caps: 40-line contract, 12-line assignment, 8-line outcome, 3 rows per batch, 4 rounds. Stops: two rounds with no net delta, four rounds in total, a third attempt at one row. One writer per file; whoever builds never grades; no worker is released before `APPROVED`.

Split is the default: independent rows leave together, ≤3 active workers, reuse workers across roles without grading their own work. Every assignment carries the current card/language scope, assertions, dev/log and artifact context. Missing capability stops dispatch; serial requires explicit `run it serially` recorded in capability/HEARTBEAT/ledger. After writers/readers finish, assign cleanup within an available slot; exact task-owned disposables only (`workspace.md` § Cleanup), independently verified before close; approval evidence stays until acceptance.

## 13. Research

A request naming a technology you cannot state from memory starts with a card, not a contract: check the repository and `node_modules` first, frame one claim, climb from versioned docs to real implementations, and write `.cykeek/research/<slug>.md` — nine slots, 25 lines, each answered or named `unknown`. Five queries maximum. No dependency enters without a version, a licence and a cleanup path; a twenty-line spike proves the API before the app is touched. Search results never enter the transcript. The card carries `fetched:` and `ttl:` — 7 days for crate docs, 30 for stable std, 365 for release notes, 0 for the project's own config — and a card inside its window is read, not rebuilt (`references/context.md` § Cache).

## 14. Absorbing a shared skill repo

When the user shares a skill repo, the unit is not a link: every skill lands somewhere, or the ledger says why not.

0. **Manifest** — read `.claude-plugin/marketplace.json` and each skill's `plugin.json` before any body: name, version, licence, claimed scope. A plugin with no skill body, or a demo, is recorded as not absorbed with its reason.
1. **Inventory** — every skill, its path and its line count, one row each in `.cykeek/verify/absorb-<domain>.md`.
2. **Classify** — each item is a *rule* (changes a decision), a *mechanism* (a command, version, key or API), a *trap* (symptom → fix), or a *route* (depth that only matters installed). An item that is none of the four is recorded as not absorbed, with the reason.
3. **Allocate** — one hub section per item, under that hub's cap, never two. A duplicate becomes a cross-link: Windows design defers to `design.md` § System, native tokens to `gpui.md` § Tokens.
4. **Compress** — the decision, the mechanism that enforces it, the failure it prevents. A table where three items share fields, one line per trap, no copied tutorial.
5. **Route** — `SKILL.md` rows keyed by the artifact being produced, naming the upstream skill as depth that happens to be installed.
6. **Prove** — the ledger's rows equal the count the hub's source comment claims, the hub's index reaches every one of them, and each absorbed skill passed §15 once, its version in the row.

The token law: the hub carries the decision, the routing row carries the skill name, the skill is never a precondition and never a second copy. Thirty-three upstream skills became one hub of 232 lines and thirty-nine became one of 179, and a session reads one section of it. Twenty-three marketplace skills became two hubs of 165 and 87 lines, sections in `code.md`, `review.md`, `security.md` and `process.md`, and four persona routes; the demo plugin stayed out, with its reason in the ledger. One glass skill became a hub of 175 lines, and the library it documents stayed a route.

## 15. Initializing an installed skill

An installed skill arrives knowing nothing about this project's contract, ledger or gates. Initialization runs before its first command, on the skill's own manifest, not its reputation.

1. **Manifest first** — read its `SKILL.md` frontmatter and its `plugin.json` or marketplace entry. Record `name@version`; a skill with no version is `unknown@0` and is cited that way in every report.
2. **Owner** — name the hub section that owns the domain (§5) and the project file the change lands in. If no hub owns it, the skill is depth: follow its mechanics, never its policy.
3. **Precedence** — the user > this file > `SKILL.md` > the hub > the skill. A skill that contradicts a gate, the zero-comment rule, a budget or a stop is refused in one line, with the section number cited.
4. **Capability** — every binary, package or endpoint the skill names is checked before use (`Get-Command`, `Test-Path`, a `--version`). Absent is `UNVERIFIED`, never "try it and see".
5. **State it** — one line, then work: `skill: <name>@<version> · hub: references/<file>.md § <section> · adds: <mechanism> · refuses: <policy it would set>`.
6. **Record it** — `.cykeek/verify/skills.md`, one row per activation: date · skill · version · hub · what it added. Move legacy `.cykeek/skills.md` rows without loss; never overwrite existing history. A skill used twice in a session keeps its first row.

A persona skill is a lens (`references/agents.md` § Four lenses), not a process: it changes who is speaking, never what is required. Never run a skill's setup, install or migration command before steps 1–4, and never let its quick start reorder §0.

<!-- cykeek:end -->
