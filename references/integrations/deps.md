# Dependencies — integrations

This folder is self-contained. Read it before its knowledge; the local reference is the contract, installed skills are optional depth, and nothing here needs installation.

## Local knowledge
- references/integrations/integrations.md

## External / installed depth
- optional api-connector, database-query, aident-skill
- task provider MCP/API credentials from a secret manager; no keys in source

## Prerequisites and limits
- gate first; write needs idempotency key; queries need limits; no live system probe without permission

## Cross-knowledge links
- references/infra/infra.md; references/security/security.md

## Evals
- `evals/evals.json` — domain cases plus `pipeline` assertions.
- `evals/check.cjs` — dependency-free local validator; Node is optional.
- `evals/README.md` — schema and usage.

<!-- source: generated dependency manifest for references/integrations/integrations.md, evals/ and local references; upstream sources remain in the local hub source lines; restructure 2026-12-18 preserving local hubs and upstream source lines -->
