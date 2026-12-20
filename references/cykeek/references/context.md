# Context — chunks, not transcripts

**Index** — The rule · The chunk · The index · Write · Read · Fork · Cache · Budgets · Never. Read the sections the routing row names, not the file.

## The rule

The transcript is a cache; durable decisions live on disk, read by name. Compress expensive reading into <=15-line chunks with provenance and freshness, not copied files. Audit-only is the exception: Frame/evidence/curation stay in the reply, zero chunk/index/map writes, write probes or mutations; after the subagent probe it dispatches read-only workers/reviewer. Reduced reading is not measured token/cost savings without telemetry.

## The chunk
### Debugging and Error Recovery (adapted from debugging-and-error-recovery, ubench)
- One line — no fix before the cause is named, because a symptom fix is a second bug waiting for its own report. (≤3 lines)
- The order is: reproduce, locate, explain, fix, verify.
- Source: references/cykeek/verify/absorb-agent-skills.md § debugging-and-error-recovery (adapted)

`.cykeek/context/<slug>.md`, fifteen lines. One file per workstream, not per turn.

```
chunk: <slug> · <date> · <owner>
read: <path:line>, <path:line> — at most five
inputs: <content identity/instruction boundary; coverage partition link>
settled:
- <what is now true, one clause>
- <what is now true, one clause>
open: <the question this chunk did not answer, or: none — closed>
reuse: <the row or task that reads this next>
cost: <n> files, <n> lines
```

`read` gives line-precise provenance; unsourced claims belong in `open:` with the missing check, never `settled:`. At most three settled lines; further detail is a linked partition or another chunk. `inputs` records observed content/instruction identity, including relevant local/untracked files; a base commit/count/date alone is insufficient. `open` names exclusions/unknowns or `none — closed` only for this scope. `reuse` names the consuming row, never a universal understanding claim.

## The index

`.cykeek/context/index.md`, twelve lines, one line per live chunk:

```
# Context
- <slug> · <one clause> · live
- <slug> · <one clause> · stale — re-check <path:line>
```

The index is the only context read by default: addresses/status, not a summary or raw inventory. Setup's <=40-line `.cykeek/verify/workspace-map.md` links coverage partitions under existing `verify/` and decision chunks here; ordinary work opens only its relevant chunk/partition (`references/cykeek/references/process.md` § Setup). Do not inflate boot/index with inventory, schemas or nested instructions.

## Write

Outside audit-only, write a chunk after substantive multi-file/hub/web reading, worker return, multi-round gate or before compaction risks losing a decision. Respect writer ownership and setup's Frame-before-records gate; workers assigned read-only return cited facts for the orchestrator to persist. Partition inventories stay under `verify/`, not in chunks; chunks carry decisions/provenance, never secret/binary/vendor/dependency contents. Audit-only writes no chunk/index/map, keeps evidence in the reply, and runs read-only workers/reviewer after the subagent probe.

## Read

- Orient reads the index only. `state.md` says what is in flight; the index says what is already known.
- Route reads the index, then at most one chunk — the one whose slug matches the row being worked.
- A `live` chunk retires its hub only for unchanged covered inputs. Check current identity/instruction scope; changes invalidate dependent claims/chunks and affected map/contracts, not every topic.
- A `stale` chunk names affected inputs to re-read. Refresh their claims/line provenance and dependencies only; equal line counts/clean Git cannot prove unchanged content. Unchanged setup refresh leaves contract/map bytes unchanged; session evidence updates separately.
- Never reopen every chunk to refresh the index. Keep it <=12 lines by linking coverage partitions or archiving superseded chunks, never by falsely marking current evidence stale.

## Fork

Delegation is mandatory for every request: after the subagent probe the orchestrator decomposes into bounded parts and dispatches workers (<=3 active, one writer/file, cited knowledge folders/sections/assertions/caps), owns contracts/map/ledger, combines outputs and dispatches an independent reviewer at gate 6. Assign question/paths, instruction boundaries, exclusions and finite output bound; return <=15-line cited chunk plus <=8-line outcome, not raw reading. Read-only workers return facts without writing; no nested dispatch by default.

Audit-only probes subagents once, then dispatches read-only workers and an independent reviewer after the probe; zero writes/records/mutations/write probes, reports limits without independent acceptance; task-relevant read-only connection checks remain allowed. Explicit `run it serially` resolves required serial work; independent review still required or acceptance UNVERIFIED. Independent reads may run concurrently; dependencies/shared tabs/documents/files/builds/rate-limited side effects serialize (`references/cykeek/references/process.md` § Discovery). Inventory pagination/truncation must resolve before whole coverage claims; the map records indexed-only/excluded/blocked areas, not deep-read-all fiction.

## Cache

`.cykeek/research/<slug>.md` carries `fetched: <date> · ttl: <days>` under its title. Inside the TTL the card is read, not rebuilt.

| Source | TTL | Because |
| --- | --- | --- |
| stable std or language API | 30 days | it does not move between patch releases |
| a crate's docs and examples | 7 days | a minor release changes the answer |
| release notes and a changelog | 365 days | history does not change |
| the project's lockfile, config or source | 0 | check current content identity; reuse only unchanged scoped claims |
| a measured window card | the browser process | a resize, a zoom or a theme change replaces it; a kill is the expiry |
| tool schema recipe / operation proof | current session/resource | recipe mechanics reusable; reconnect/schema/auth/resource/ref change invalidates affected live evidence |

A stale card re-checks affected claims, not the topic. The window card (`references/design/design.md` § Window) refreshes when process/size/zoom/theme changes. `verify/tools.md` recipes keep exact served paths/schemas/gates, never reusable live IDs/refs; revalidate before calls. Connection evidence proves no other operation; unproven planning may be gated, first authorized operation/result/readback supplies proof. No unsafe write retry to refresh a cache.

## Budgets

| Read | Cap |
| --- | --- |
| the boot — `AGENTS.md`, `HEARTBEAT.md`, `state.md`, `context/index.md`, `capability.md` | 318 lines, once |
| one hub, at the sections the routing row names | 300 lines |
| one chunk · the index | 15 lines · 12 lines |
| the orchestrator's own reads per round | 60 lines per bounded slice, never an inventory-coverage cutoff or mandatory fork |
| live chunks per task | 5 — the sixth means the task is two tasks |
| setup workspace map / coverage detail | 40-line linked map; paginated partitions under `verify/`, never boot/index expansion |

## Never

- A transcript summary instead of a durable chunk, except audit-only's required reply-only evidence.
- A chunk with no `read` line, or a `settled:` claim the sources do not carry.
- A chunk that copies a hub, a file, or a diff instead of citing it.
- Re-reading a hub a `live` chunk covers, or every chunk before starting.
- Pasting search results, a whole file or a diff into the transcript when a `path:line` would do.
- Letting a worker's report carry its raw reading. The chunk and the measured outcome are its report.
- Token/cost/100% efficiency claims without telemetry, or complete coverage from capped inventories.

<!-- source: actionbook/rust-skills (MIT) — docs/context-optimization.md, skills/meta-cognition-parallel, cache/config.yaml, agents/docs-cache.md; token discipline from references/cykeek/references/process.md § Discovery and the write path, caps from references/cykeek/references/agents.md; scoped content identity, optional setup forks, audit-only evidence, coverage partitions and recipe freshness: original Cykeek onboarding/tool contract -->
