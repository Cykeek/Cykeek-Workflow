# REA — authorized artifact investigation

Read only the section the task needs. Authorization, evidence identity and coverage gates apply before any target execution.

## Local references

- `references/rea/references/rea-targets.md` — scope and gate, resolve the target, route by artifact, preserve identity, static/runtime boundaries, format limits, proof.
- `references/rea/references/rea-evidence.md` — record identity, coverage, claims, reuse, recovery, report.
- `references/rea/references/rea-environments.md` — consent, secrets/sign-in, web recording/coverage, desktop setup/capture, task checks, export and fresh replay.
- `references/rea/references/rea-development.md` — bug fixes, analysis optimization, reuse, tool design, CI/tests audit, measurement, changelog.

## Rule

REA applies to authorized shipped artifacts or runtime behavior, never complete-source work. Before execution name target, action, side effects, cleanup owner and finite stop. Connection/static permission proves only that operation, not runtime/live access. Partial evidence proves neither absence nor equivalence; timeout/cancel proves no cleanup. Missing engine or current witness = `UNVERIFIED`, never implicit installation.

## Evals

`evals/evals.json` holds the REA cases and the always-on `pipeline` checks. Local check: `node evals/check.cjs`.

<!-- source: morluto/rea v7.0.0 (MIT) pinned 6d2404983fbc2d5d9778510cecb49e20bc08d948; indexed from references/rea/references/*.md -->
