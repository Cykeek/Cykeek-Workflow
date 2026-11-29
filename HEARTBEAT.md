# HEARTBEAT.md

## Status

`SKILL.md` 496 lines · 15 references · `README.md` 298 · `evals/evals.json` 120 cases · install copy synced, 19 files hashed equal.
Last change: a native Rust UI has a design system of its own. `references/gpui.md` takes the official GPUI material — `gpui-test`, `gpui-bench`, the retained-entity/immediate-element model, and Zed's `ui`/`theme` token crates — into one hub: the gate, the mental model, the crate tree, tokens with a mechanism per role (16px rem base, 16/14/12/10 ramp, three densities, the fourteen-step ladder, four elevations, a twelve-step colour scale), the eight component states, focus and keys, virtualized lists, frame rules, `#[gpui::test]`, benchmarks, twelve trapped behaviours by ID, and the native review. `design.md` § System and the setup tailoring route into it: a `native window (GPUI)` class keeps density, elevation and type and drops the web viewport ladder. Two routing rows, one references row, one budget row and one tailoring row landed; four budget rows and one routing row merged, so `SKILL.md` is still 496. Evals 118–120 assert the gate before layout, the token resolution with no new `DESIGN.md` section, and the focus/list/frame traps.
Before that: the session got cheaper to run and cleaner on disk. `references/context.md` makes the disk the memory — a fifteen-line chunk at `.cykeek/context/<slug>.md` citing its sources at `path:line`, behind a twelve-line index the boot reads instead of the hubs, with fork-to-worker as the rule for any read heavier than a chunk and TTLs on the research card. `references/workspace.md` gives every log and capture an address under `.cykeek/runs/<task>/` — `<case>-<width>-r<round>` captures, a twelve-line `index.md`, a banned-name list, a retention rule and seven checks that the workspace is clean. Dispatch became the default in `agents.md` and `process.md`: independent rows leave in one message, inline needs one of three named cases and `mode: inline — <reason>` in the ledger, and an empty worker column with no reason fails the close. Evals 111–117 assert the run artifacts, the orphan capture, the round retention, chunk reuse, fork returns, card staleness and the dispatch default. `SKILL.md` paid for the two new rows and three budget rows by compressing the brief `Shape` block, the HEARTBEAT template, the STOP block and three lists — it is still 496 lines.
Before that: the code hub carries a Rust domain — the four-command loop, `#[expect(..., reason)]` over `#[allow]`, unsafe rules by stable ID, the workspace and MSRV rules — routed from one `SKILL.md` row, with evals 108–110.
Before that: an agent in an already-set-up workspace no longer needs to invoke the skill. The generated `AGENTS.md` §1 carries a literal `Reference library:` line naming the installed folder, so every routing row's `references/...` path opens from the project; capability.md records `library: <absolute path>` beside the write path. Eval 107 asserts that a normal task reads `AGENTS.md` alone, that the path exists, and that a dead reference is a FAIL. AGENTS.md §11 names the check. Before that: the four setup artifacts are local by design — one marked `.gitignore` block names `AGENTS.md`, `DESIGN.md`, `HEARTBEAT.md` and `.cykeek/`, the git gate refuses to stage them, and `README.md` stays outside the decision. The proof is nine checks, the ninth being locality.
Before that: the setup proof (nine checks, `.cykeek/verify/workspace.md`), the state pointer and the manifest, and DESIGN provenance with a seeded component index — each in `git log`.

## Pending

| Observed | Target | Status |
| --- | --- | --- |
| `.gitignore` lists `skills/` | `.gitignore` | closed — kept as a guard |
| install copy predates four hubs and the older `SKILL.md` | `~/.agents/skills/cykeek/` | closed — 19 files hashed equal in one run with write access outside the workspace |

## Promoted

Counts in prose are checked against files before they are written (§7.2). Intake asks before it writes; the brief precedes any file. Both live in `SKILL.md`, not here.
