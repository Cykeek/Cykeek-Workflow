# Context — chunks, not transcripts

**Index** — The rule · The chunk · The index · Write · Read · Fork · Cache · Budgets · Never. Read the sections the routing row names, not the file.

## The rule

The transcript is a cache; the record is on disk and is read back by name. A session that re-reads what a previous one settled pays twice for one answer, and every file pasted into a context is paid for again on every later turn. So the expensive reading is done once, compressed to fifteen lines, and the fifteen lines are what the next reader — a worker, a later round, a later session — actually opens.

## The chunk

`.cykeek/context/<slug>.md`, fifteen lines. One file per workstream, not per turn.

```
chunk: <slug> · <date> · <owner>
read: <path:line>, <path:line> — at most five
settled:
- <what is now true, one clause>
- <what is now true, one clause>
open: <the question this chunk did not answer, or: none — closed>
reuse: <the row or task that reads this next>
cost: <n> files, <n> lines
```

`read` names where each claim came from, at line precision. A claim with no source is a rumour and belongs in `open:` with what would settle it, not in `settled:`. Three settled lines is the cap: a fourth is its own chunk. `open:` is never blank — a chunk with nothing open has finished its task and says `none — closed`, which is also how a later session knows not to reopen it. `reuse:` is the token argument written down: it names who pays fifteen lines instead of three hundred.

## The index

`.cykeek/context/index.md`, twelve lines, one line per live chunk:

```
# Context
- <slug> · <one clause> · live
- <slug> · <one clause> · stale — re-check <path:line>
```

The index is the only context read by default. It is a directory, not a summary: a line that needs a second line to be understood is a chunk nobody will open.

## Write

Write a chunk when a task read three or more files, one hub, or one web page; when a worker returns; when a gate takes more than one round; or before a turn long enough that a compaction would lose it. Write it before the work continues, never after — a summary written from the memory of a memory is fiction, and it will be trusted.

## Read

- Orient reads the index only. `state.md` says what is in flight; the index says what is already known.
- Route reads the index, then at most one chunk — the one whose slug matches the row being worked.
- A `live` chunk retires its hub for the area it covers. Opening the hub anyway is a rule violation, not diligence; the chunk cites the lines that mattered.
- A `stale` chunk names the single file to re-check. Re-check that file, rewrite that line, keep the chunk — do not reopen the topic.
- Never read the index to refresh it, and never read every chunk before starting. If the index is longer than twelve lines, two chunks are stale.

## Fork

Any read heavier than the chunk cap runs in a worker. The assignment is the question plus the paths; the return is the fifteen-line chunk and the eight-line outcome (`agents.md` § Caps). The orchestrator never imports a worker's raw reading — the chunk is the interface. That is the whole trade: the worker pays for the files once, the orchestrator pays fifteen lines every time, and the files never enter the parent's context at all.

This is also how a subagent earns its cost. A worker whose return is a paragraph and a pasted diff has moved tokens, not removed them; a worker that returns a chunk plus a measured outcome has removed them.

## Cache

`.cykeek/research/<slug>.md` carries `fetched: <date> · ttl: <days>` under its title. Inside the TTL the card is read, not rebuilt.

| Source | TTL | Because |
| --- | --- | --- |
| stable std or language API | 30 days | it does not move between patch releases |
| a crate's docs and examples | 7 days | a minor release changes the answer |
| release notes and a changelog | 365 days | history does not change |
| the project's lockfile, config or source | 0 | always read the disk; a cache here is a lie |
| a measured window card | the browser process | a resize, a zoom or a theme change replaces it; a kill is the expiry |

A stale card re-checks one claim, not the topic: the nine slots stay, one line changes, and the date moves. A card rebuilt from scratch because it aged is the expensive way to do nothing. The window card (`design.md` § Window) is the harness's version: read before every capture, rebuilt only when its process, size, zoom or theme changed.

## Budgets

| Read | Cap |
| --- | --- |
| the boot — `AGENTS.md`, `HEARTBEAT.md`, `state.md`, `context/index.md`, `capability.md` | 318 lines, once |
| one hub, at the sections the routing row names | 300 lines |
| one chunk · the index | 15 lines · 12 lines |
| the orchestrator's own reads per round | 60 lines |
| live chunks per task | 5 — the sixth means the task is two tasks |

## Never

- A transcript summary in chat where a chunk file belongs.
- A chunk with no `read` line, or a `settled:` claim the sources do not carry.
- A chunk that copies a hub, a file, or a diff instead of citing it.
- Re-reading a hub a `live` chunk covers, or every chunk before starting.
- Pasting search results, a whole file or a diff into the transcript when a `path:line` would do.
- Letting a worker's report carry its raw reading. The chunk and the measured outcome are its report.

<!-- source: actionbook/rust-skills (MIT) — docs/context-optimization.md, skills/meta-cognition-parallel, cache/config.yaml, agents/docs-cache.md; token discipline from references/process.md § Discovery and the write path, and the caps in references/agents.md -->
