# integrations evals

- `evals.json` holds the **integrations** domain cases (original IDs preserved) and the `pipeline` assertions that apply to every request in this knowledge folder.
- The pipeline checks enforce always-on orchestration: Frame before Route, decomposition into parts with cited sections, worker dispatch after preflight probe, combine, independent reviewer after combine, concise curation, gate order, and verified close.
- Run the local schema/pipeline validator from this folder: `node evals/check.cjs` (Node optional; no runtime dependency or install step).
- Cases are plain-English assertions; a PASS requires observed evidence, not a run record. Behavioral evaluation remains UNVERIFIED until exercised.
- `evals.json` cases keep original IDs; `pipeline` repeats the always-on orchestration assertions in every knowledge folder.

<!-- source: generated eval guide for references/integrations/evals; domain cases from evals/evals.json at commit 4bf2427; pipeline assertions per 2026-12-18 restructure; restructure 2026-12-18 preserving local hubs and upstream source lines -->
