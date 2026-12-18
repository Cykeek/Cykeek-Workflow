# Cykeek — orchestrator knowledge

Shared knowledge for every request. Read this index, open only the named section in a local file, and then work inside the owning sibling knowledge folder.

## Every request

The orchestrator owns the sequence and never builds or grades. Every request, including audit-only and trivial one-line work, runs:

1. **Orient** — read `AGENTS.md`, `HEARTBEAT.md` status/pending and the pointer; restate the goal and scoped preflight states; record task-relevant tool recipes.
2. **Frame** — capture the request verbatim, observed vs expected, goal, scope/non-goals, constraints, unknowns, acceptance assertions, risk, owning knowledge folder and deps; replace the old Brief/Triage split. Decompose the problem statement into independent parts with exact cited sections, write scopes, output schemas and caps.
3. **Route** — open one owning knowledge folder at its index; name only relevant sections; Figma approval first for new/unconfirmed or revised design work; unknown technology goes through `agents.md` § Research card.
4. **Contract** — rows are parts; owner, independent reviewer, delegation reason, tool gates, isolated dev/log/cleanup scope; mandatory worker dispatch after preflight probe; `<=3` active, one writer per file.
5. **Slice** — workers build contracted rows only; orchestrator integrates state.
6. **Prove** — orchestrator combines outputs, deduplicates and records conflicts; an independent reviewer then checks the combined result against Frame and the cited skill sections; delta returns to the same builder; max three rounds.
7. **Show** — orchestrator curates the concise result, assigns bounded cleanup, shows measured proof and asks one question.
8. **Close** — after acceptance, released-evidence cleanup is independently verified; release workers, close metrics/ledger; commit only if asked.

Caps: assignment 12 lines · worker/reviewer outcome 8 lines · ledger/contract 40 lines · show block 5 lines · 3 active workers · 3 rounds per assertion. Curation keeps exact paths, commands, hashes, measured deltas and UNVERIFIED; drops restated rules, reference bodies, narration, duplicate summaries, transcripts and log dumps.

Audit-only mode: zero writes, records, write probes or cleanup mutations; read-only workers and reviewer are mandatory after the preflight subagent probe.

## Local references

- `references/cykeek/references/process.md` — gates, Frame, receipt, discovery/write path, setup, inner loops, workflows, dispatch, stops, resume/close.
- `references/cykeek/references/agents.md` — contract states/rows/orders, dispatch, reviewer schema, ledger, research card, git.
- `references/cykeek/references/context.md` — chunks, index, forks, cache TTL.
- `references/cykeek/references/workspace.md` — runs, the dev/stable loop, retention, cleanup.
- `references/cykeek/references/review.md` — review a change, design review, repo audit, shortcut ledger.

## Evals

`evals/evals.json` holds the orchestration cases and the always-on `pipeline` checks. Local check: `node evals/check.cjs`. Global structure/path/ID check: `node evals/check-all.cjs`.

<!-- source: index of references/cykeek/references/*.md; each depth file retains its own source line (obra/superpowers MIT; merged orchestration/research/git; original Cykeek policy; actionbook/rust-skills MIT; DietrichGebert/ponytail MIT etc.) -->
