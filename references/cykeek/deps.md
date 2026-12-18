# Dependencies — cykeek

This folder is self-contained. Read it before its knowledge; the local reference is the contract, installed skills are optional depth, and nothing here needs installation.

## Local knowledge
- cykeek.md (orchestrator hub)
- references/cykeek/references/process.md, references/cykeek/references/agents.md, references/cykeek/references/context.md, references/cykeek/references/workspace.md, references/cykeek/references/review.md, references/cykeek/references/evolution.md
- assets/evolve.cjs (inbox helper)
- assets/opencode-evolution.ts (optional OpenCode host adapter, no repo dependency)

## External / installed depth
- subagent dispatch capability for builders and an independent reviewer (required for every request; probe once before dispatch)
- reasoning and image-input model traits at preflight
- task-specific tools discovered lazily, never assumed installed

## Prerequisites and limits
- preflight proves capability before routing; missing required capability stops or needs exact `run it serially` with independent review
- no optional installed skill is a prerequisite; reference remains the contract

## Cross-knowledge links
- all sibling knowledge folders through references/INDEX.md

## Evals
- `evals/evals.json` — domain cases plus `pipeline` assertions.
- `evals/check.cjs` — dependency-free local validator; Node is optional.
- `evals/README.md` — schema and usage.

<!-- source: generated dependency manifest for references/cykeek/cykeek.md, evals/ and local references; upstream sources remain in the local hub source lines; restructure 2026-12-18 preserving local hubs and upstream source lines -->
