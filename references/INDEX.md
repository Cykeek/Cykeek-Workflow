# references — knowledge index

One folder per knowledge. Every folder contains its hub, local references/assets when needed, `deps.md`, and `evals/` with domain cases plus the always-on `pipeline` assertions. Read this index, then open only the matching folder.

| Knowledge | Folder | Read when |
| --- | --- | --- |
| cykeek | `references/cykeek/` | any task; preflight, Frame, routing, contracts, process, context, workspace, review, git |
| design | `references/design/` | UI, design systems, Figma, UI traps, ui-sdk, agent-ready interfaces |
| motion | `references/motion/` | motion, scrolling, GSAP, WebGL, SVG/Lottie, page transitions |
| glass | `references/glass/` | glass / Apple-like surfaces, custom optics |
| apple-design | `references/apple-design/` | Apple HIG review/redesign |
| android | `references/android/` | Android app/module or explicit Android request |
| windows | `references/windows/` | Windows app, installer, MSIX, WinDbg, Windows packaging |
| gpui | `references/gpui/` | GPUI window/view/component/token/interaction |
| rune | `references/rune/` | Rune window/view/state/motion/headless proof |
| rust | `references/rust/` | Rust borrowck, unsafe/FFI, async, performance |
| code | `references/code/` | code gate, debugging, React, tests, migration, versioning, release |
| domain | `references/domain/` | domain modelling and data systems |
| security | `references/security/` | security audit or boundary question |
| infra | `references/infra/` | builds, CI, containers, deploy, logging, config, secrets, docs |
| integrations | `references/integrations/` | APIs, webhooks, databases, vendors |
| rea | `references/rea/` | authorized artifact investigation, evidence, capture/replay, tool development |

Global validator: `node references/cykeek/evals/check-all.cjs` (Node optional).
Each folder also carries `deps.md` (local knowledge, external depth, prerequisites, cross-links) and `evals/` with domain cases plus the always-on `pipeline` assertions. Read only this index and the one matching folder; do not crawl root files or sibling folders. Per-folder check: `node references/<knowledge>/evals/check.cjs`. Global check: `node references/cykeek/evals/check-all.cjs`.

<!-- source: references/ knowledge index; folders and cases from evals/evals.json at commit 4bf2427; layout and pipeline per 2026-12-18 restructure; restructure 2026-12-18 preserving local hubs and upstream source lines -->
