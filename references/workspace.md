# Workspace — one tree, and the artifacts that live in it

**Index** — The tree · Runs · Names · Never · Retention · The loop · The clean check · Rust, concretely. Read the sections the routing row names, not the file.

## The tree

`.cykeek/`, nine entries and no more. Everything the session produces that is not source is here, which is why `git status --short` can stay clean while a build, a log and six screenshots happen.

```
.cykeek/
├── state.md          10   the pointer: task, gate, ledger, next
├── manifest.md       12   what setup wrote, at which version
├── verify/           40   one ledger per task · one capability file per session
├── context/          12   the index · then one 15-line chunk per workstream
├── research/         25   one card per unknown technology
├── components/       60   one spec per component
├── decisions/             dated records, archived heartbeats
├── runs/                  one directory per build-and-capture task (§ Runs)
└── tmp/                   scratch — empty at close
```

A file that fits none of these belongs in `decisions/`, or nowhere. The tree is not a style preference: it is what makes a captured screenshot findable a week later, and what keeps an agent from writing `final-v2.png` into the project root because it had nowhere else to put it.

## Runs

One directory per task that builds, runs or renders something — the executable loop, not the design loop:

```
runs/<task-slug>/
├── index.md     12   task, command, binary, round, cases, links
├── build.log         the command line first, then its output verbatim
├── run.log           the binary, its exit code, the first wrong line
└── captures/         <case>-<width>-r<round>.png
```

`index.md` is the run's identity, and it is what the ledger cites:

```
task: checkout-empty-states
command: cargo run --quiet -- --checkout empty
binary: target/debug/cykeek-sample
round: 2 · 2026-11-28 14:02
window: card w1 · 1536x824 @1.25 · chrome · dark
exit: 0
cases: V1 1440 PASS · V2 390 PASS · V3 1440 UNVERIFIED — no hover on a headless run
captures: captures/V1-1440-r2.png, captures/V2-390-r2.png
repro: cargo run --quiet -- --checkout empty
```

Twelve lines is the cap; these nine are the ones a later session would otherwise re-derive by running the thing again.

## Names

`<case>-<width>-r<round>` — the case ID from the V table, the measured window's CSS width, the round it belongs to. `V2-390-r3.png` reads as a sentence; `Screenshot 2026-11-28 140233.png` reads as a filing problem. The width is what the window measured, not what the case wished for: height, DPR, zoom and surface live in the run's `index.md`, because 1536 at 0.75 zoom is 1152 and signs a different layout.

- Directories and files: lowercase kebab, no spaces, no capitals, no dates in the name. The ledger carries the date; the filename carries the identity.
- Round numbers are mandatory. A capture without `r<n>` cannot be told from its replacement, which is how `final.png` and `final-final.png` are born.
- One capture per case per viewport per round. A second is a new round, not a suffix.
- The width is the card's number (`design.md` § Window); a new card id — a resize, a zoom change, a kill — starts a new round, and every capture it invalidates is listed under the card's `stale:`.
- Banned outright: `screenshot.png`, `test.png`, `final.png`, `copy/`, `old/`, `new/`, `assets/tmp/`, anything ending in `(1)`.

## Never

- An artifact in the project root, in `src/`, in `dist/`, or anywhere a commit could pick it up. The four cykeek files are ignored by design; a screenshot beside them is not.
- Build output copied out of `target/`, `dist/`, `node_modules/` or `.next/`. The binary stays where the toolchain put it; only its path is written down.
- An artifact that no ledger row names. A capture with no row is an orphan, and an orphan is deleted at close, not filed.
- A log without its command line on the first line. A log you cannot reproduce is a screenshot of a terminal.
- A second copy kept just in case. The ledger cites one path; a duplicate is a second truth.

## Retention

- The newest round per case survives; superseded rounds are deleted at close, after the ledger reads PASS or the deviation is approved.
- `tmp/` is empty at close. A target directory redirected there is deleted, not kept warm: it can be rebuilt, and a stale one hides a stale binary.
- A run directory that `verify/<task>.md` no longer names is deleted, not archived.
- `verify/`, `context/`, `research/`, `components/` and `decisions/` are the record and are kept. `runs/` is evidence for a task, and it lives as long as the task does.

## The loop

| Step | Act | Artifact | Stop if |
| --- | --- | --- | --- |
| Build | the project's own command, from the manifest or `README` | `build.log` | the command differs from the one written down |
| Run | the binary or the dev server, once | `run.log` | no exit code recorded |
| Capture | one per case, inside the window the case measured | `captures/<case>-<width>-r<round>.png` | a window resized to fit the case, or no measurement in `index.md` |
| Record | PASS, or the measured delta, with the path | `verify/<task>.md` | no path cited, or an adjective instead of a number |
| Prune | superseded rounds, `tmp/` | — | anything still outside `.cykeek/` |

Five steps, five artifacts. A build that skipped the run is a compile check; a run that skipped the capture is a claim; a capture that skipped the record is a screenshot nobody will find.

## The clean check

Seven verdicts, each one a command or a glance, run before the task closes — the artifact half of the setup proof:

1. `git status --short` names no artifact.
2. Every capture in `runs/` is cited by a ledger row, and every cited path exists.
3. One `index.md` per run, and its `round:` matches the newest capture.
4. `tmp/` is empty.
5. Superseded rounds are gone.
6. The project's `.gitignore` block still names `.cykeek/` — a block edited away is the one failure that survives a clean sweep.
7. No build output was copied anywhere.

A red verdict is not a note for later: it is the task's close, blocked.

## Rust, concretely

- `target/` stays where cargo puts it. When the project must stay spotless, set `CARGO_TARGET_DIR=.cykeek/tmp/target` for the run — and delete it at close.
- `cargo build` then `cargo run` tee'd into the log files, with the command echoed first: `cargo run --quiet 2>&1 | Tee-Object runs/<task>/run.log` on PowerShell, `| tee` on POSIX. Never paste the output into the transcript; cite the log.
- `Cargo.lock` is source for a binary and is committed. It is not an artifact and does not belong under `runs/`.
- A GUI window is a viewport like any other: one capture per case, at its width, named by the V table (`code.md` § Rust, then the capture rule above).
- A backtrace is evidence: the first five frames and the error line go in `run.log`; the whole thing stays in the terminal.

<!-- source: folder discipline from references/process.md § Setup and references/agents.md § Caps; artifact naming from the V-case loop in SKILL.md § Visual tests; Rust build and target conventions from morganlinton/BeautifulRust (MIT) § 9 and actionbook/rust-skills (MIT) — cargo workspace, target layout -->
