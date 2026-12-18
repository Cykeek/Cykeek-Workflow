# Dependencies — infra

This folder is self-contained. Read it before its knowledge; the local reference is the contract, installed skills are optional depth, and nothing here needs installation.

## Local knowledge
- references/infra/infra.md

## External / installed depth
- optional logging-best-practices, docker-wizard, cicd-pipeline-builder, k8s-generator, deployment-manager, environment-manager, git-hooks-manager
- project build/CI/container/runtime toolchain and secret manager

## Prerequisites and limits
- gate before pipelines/deploys; secrets outside source; logs structured, no payloads/secrets, protocol stdout preserved

## Cross-knowledge links
- references/cykeek/references/workspace.md § Runs; references/code/code.md § Runtime evidence

## Evals
- `evals/evals.json` — domain cases plus `pipeline` assertions.
- `evals/check.cjs` — dependency-free local validator; Node is optional.
- `evals/README.md` — schema and usage.

<!-- source: generated dependency manifest for references/infra/infra.md, evals/ and local references; upstream sources remain in the local hub source lines; restructure 2026-12-18 preserving local hubs and upstream source lines -->
