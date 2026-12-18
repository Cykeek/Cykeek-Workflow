# Dependencies — windows

This folder is self-contained. Read it before its knowledge; the local reference is the contract, installed skills are optional depth, and nothing here needs installation.

## Local knowledge
- references/windows/windows.md

## External / installed depth
- optional winui-app, winapp-package, winapp-signing, winapp-identity, windbg-diagnostic-method, windbg-*-triage
- Windows SDK/WinAppCli/WinDbg, signing certificate, packaged/unpackaged target evidence

## Prerequisites and limits
- gate before packaging/debugging; certificate publisher equals manifest; dump kind/symbols/build named before fix; packaged/unpackaged paths never mixed

## Cross-knowledge links
- references/design/design.md § Window; references/code/code.md; references/rea/rea.md

## Evals
- `evals/evals.json` — domain cases plus `pipeline` assertions.
- `evals/check.cjs` — dependency-free local validator; Node is optional.
- `evals/README.md` — schema and usage.

<!-- source: generated dependency manifest for references/windows/windows.md, evals/ and local references; upstream sources remain in the local hub source lines; restructure 2026-12-18 preserving local hubs and upstream source lines -->
