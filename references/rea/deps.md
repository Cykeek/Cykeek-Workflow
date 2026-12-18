# Dependencies — rea

This folder is self-contained. Read it before its knowledge; the local reference is the contract, installed skills are optional depth, and nothing here needs installation.

## Local knowledge
- rea.md (hub)
- references/rea/references/rea-targets.md, references/rea/references/rea-evidence.md, references/rea/references/rea-environments.md, references/rea/references/rea-development.md

## External / installed depth
- optional reverse-engineer-anything, rea-bug-fix, rea-tool-design, rea-analysis-optimization, rea-ci-tests-audit, rea-changelog-update
- authorized target/replay environment, investigation engine/debugger/emulator only when available

## Prerequisites and limits
- name target, authorization, action, side effects, cleanup owner and finite stop before execution
- preserve evidence identity/coverage/claims; missing witness or engine = UNVERIFIED; never install an engine implicitly

## Cross-knowledge links
- references/cykeek/references/agents.md § Git; references/cykeek/references/workspace.md § Cleanup; references/windows/windows.md § Debugging

## Evals
- `evals/evals.json` — domain cases plus `pipeline` assertions.
- `evals/check.cjs` — dependency-free local validator; Node is optional.
- `evals/README.md` — schema and usage.

<!-- source: generated dependency manifest for references/rea/rea.md, evals/ and local references; upstream sources remain in the local hub source lines; restructure 2026-12-18 preserving local hubs and upstream source lines -->
