# Platform

**Index** — Android pointer · Figma · Libraries. Android depth lives in `references/android/android.md`; read named sections only.

## Android

See `references/android/android.md` for intake, exact task selection, selected-skill workflow, limits and proof.

## Figma

Read for Figma proposals or implementation. `references/design/design.md` § Figma approval binds new/unconfirmed screens AND confirmed-design revisions before application code; unchanged confirmed-source restoration reuses scoped evidence. The file is truth, render target, neither a build asset. Clone parity closes both directions: every rendered mark traces to a node, every source node has a row.

### Gate

Use the supplied/existing canvas link; if none, ask for it and wait, never silently create a file. Inspect/reuse current components/variables/styles/libraries; missing/conflicting system is a gap/question, not starter tokens. Proposal first IN Figma, then show exact link/render and iterate to explicit user satisfaction/confirmation (`references/design/design.md` § Figma approval).

Check the catalog; lazily attached MCP gets one bounded discovery attempt. Verify/map read nodes, variables, render, assets and write nodes in `verify/tools.md`. Missing MCP or required read/write access blocks dependent design work: name access/configuration needed and wait, no scaffold, screenshot approximation or code-first partial work. Non-visual inspection/reviews/setup contracts remain allowed.

Honour mandatory Figma companion skills BEFORE their tools: installed skill or server-provided skill/resource fallback, never an installation prerequisite. Follow tool session mechanics: known fileKey → create_session before file tools; search_design_system first system lookup, inspect libraries, reuse matches. Load `figma-use` before use_figma, `figma-design-to-code` before get_design_context; use source-specific generation mechanics only when applicable, never create application code to obtain pre-code approval.

Use Figma write tools to prepare/revise the proposal from current primitives, not an HTML/React prototype. Persist link/fileKey/nodes, reviewed revision or identified capture, scope, verbatim user confirmation/date in DESIGN profile/task ledger. Design-code dispatch/resume revalidates source/system identity, records drift and blocks invalidated scope; neither agent labels, brief/continue/tests nor task APPROVED/SHIPPED substitute for confirmation or permit commit/push.

Read-only intake may inform the proposal while approval is pending. Build below starts only with valid scoped confirmation; re-use the reviewed capture/spec while unchanged, refresh evidence when the proposal/source revision changes, never silently keep an old capture as approval of new content.

### Read the design

- **One source capture per reviewed revision, identified.** Take the initial render; missing/wrong-scope/too small calls the screenshot tool on exact `fileKey` + `nodeId`. Record `frame · fileKey · nodeId · captured · rendered WxH · original WxH · contentsOnly` in task ledger, PNG under `.cykeek/runs/<task>/`. Default temporary URL: download, not base64 unless fetching unavailable. A below-natural-size render is no pixel reference: `maxDimension` defaults 1024, ceiling 65536, aspect preserved; raise before fine-detail judgment, never compare scaled/full-size as pixels. `contentsOnly: false` matches canvas; `true` drops parented overlays, chosen per claim. Reuse while unchanged; a revision invalidates affected capture/approval, requires fresh render/confirmation, not one call per turn.
- **Sparse is not a result.** A response flagged sparse cannot be implemented from. Correlate its child node IDs against the screenshot, then request the visible children in **one parallel batch**.
- **Core nodes first.** Resolve the link to its frame, enumerate its top-level children in one batch, classify each as component instance, primitive, text, asset or state, and record its node ID. Recurse only where the ledger still has a gap.
- **An instance leads to its source.** Every instance — and every nested instance — is traced to its main component in the same file before building: layer structure, component properties, variants and states. The instance shows one configuration; the component source is the contract. Overrides are usage, never new variants.
- **Traverse to the leaves.** Mark every node covered, skipped with a reason, or missing. Done means the ledger accounts for every visible node and every component source — "I got the main sections" is a failed traversal.
- **Past the first viewport.** Long frames continue below the fold. Overlapping and scroll-revealed nodes are nodes. Variant states — hover, focus, empty, error — are nodes.
- **Reuse unchanged ledger nodes.** Source drift/approval revalidation can require a fresh scoped read; record why and replace stale evidence. Batch independent siblings/assets/renders. Round trips, not payload, are the cost.

The ledger is a `## Nodes` block at the top of `.cykeek/verify/<task>.md`:

```
frame: Dashboard 1440x1024 · node 12:4 · captured 2026-12-05 · 1024x728 of 1440x1024 · contentsOnly false
- [x] Header / nav            3 nodes · 1 component src
- [x] KPI row                 4 cards · Card src + 3 variants
- [ ] Chart panel             sparse -> 12 children requested
- [~] Footer                  not in this design, skipped
marks: 41 source / 44 rendered / extra: axis@100, baseline@0, tick@100 | FAIL
```

One row per visible node: `id · parent · source/component · box · layout · fill/stroke/effect · type · asset/state`. Build reads this closed spec after approval/source revalidation, not repetitive intake. Frame render identity, mark count and linked approval let an independent reviewer recount; current-source drift still requires revalidation, never assumed freshness.

### Build

- **Approval before editing.** Validate § Gate's identity/scope/confirmation and unchanged source first. Inspect project paths/dependencies for matching components/assets/tokens; reuse/compose. No invented wrapper/style fallback for an unresolved system gap; return design changes to Figma, not a code-first approximation.
- **Adapt, don't paste.** Returned code is a high-fidelity non-interactive prototype. Translate absolute positioning into the project's layout system unless fixed positioning is the only faithful option, and make the interactive parts interactive.
- **Code Connect** applies precisely at its mapped node: reuse the connected component unless it truly cannot be configured or extended. Styling effort is not an exception.
- **Assets are exact.** Every visible static asset — image or SVG — goes in the exact slot it occupies in the design, substituted only for an exact match already in the codebase. Never omit, redraw, extract paths from, or inline one. Keep API- and data-supplied imagery dynamic.
- **Download every asset** as the design response describes, so no temporary Figma URL survives in the code. Do not reach for other tools to download. Supplied SVGs carry root `width`/`height` that must not be overridden when changing wrappers — no blanket `100% × 100%`. Avoid reading asset bytes unless the task requires it.
- **Build the component, not the instance.** Implement each Figma component once as the project's component, carrying the variants and states its source defines, and compose screens from instances. Reuse an existing project component when it already matches — a second copy for one instance override is the duplication to refuse. When the design is ambiguous — a missing source, an unclear variant, a conflict with the project — ask one focused question before building a guess.
- **Nothing appears that the design and project do not have.** No extra component, variant, state, wrapper, asset or file "for convenience", and no decorative geometry: line, rule, gridline, tick, axis, divider, border, dot, badge, shadow or gradient that no source node contains. A chart, gauge or library default that renders its own marks is stripped or reported before review — "the component ships it" and "the chart needs an axis" are not sources. If the screen needs something the design lacks, that is the question, not an invention.
- **Build in dependency order**: tokens, primitives, components, shell, screen.
- **The frame is proportions, not pixels.** A shared frame may be drawn at any resolution; take layout, spacing ratios, hierarchy and component structure from it, and scale responsively to the window the app actually runs in (`references/design/design.md` § Window). Nothing is distorted, clipped or padded to match the frame's count, and the app's window is never sized from the frame.

### Verify

- Verify only the requested screen or component. Record — do not alter — pre-existing mismatches outside it.
- **Mark parity, counted both ways.** Inventory the visible marks the source frame contains and the marks the render shows — lines, rules, ticks, axes, gridlines, dividers, borders, dots, badges, shapes, icons, text runs, shadows. Write `marks: <source> / <rendered> / <extra>` per section. Any rendered mark without a source node is a FAIL, never a chart convention or a component default. Any missing source mark is a FAIL. The builder writes the count; the independent reviewer recounts it from the render.
- **Measured delta only.** Compare by node: geometry, typography, colour, effect and asset, each against the source value; the screenshot decides presence and scope. Name the delta as `node · source · rendered`. When no pixel-comparison tool exists, say so and record the case UNVERIFIED rather than claiming image equality.
- Every visible asset is checked four ways: a non-empty local file, the right design slot, the right callsite, and correct rendered geometry. One mismatched or misproportioned asset is a FAIL.
- Compare to the confirmed source capture at recorded scale; rows per frame/section in task ledger. Iterate until parity or explicit scoped deviation acceptance; a deviation revising the design returns to Figma confirmation before its code, never retroactive approval of a code-first redesign.
- **Component map.** Record one row per Figma component — source node, variants and states covered, implemented path — and verify every rendered instance against its component source render, not only the frame screenshot.

## Libraries

Read before hand-rolling something a library already does well, or when the project already uses one.

### Choose before you build

A toast, drawer, dropdown, dialog, combobox or command menu is weeks of edge cases — focus trapping, escape handling, scroll lock, collision-aware positioning, interruptible motion. Use the library. Hand-rolling is how a `<div>` dropdown with no focus management ships.

- Default primitives: Radix or Base UI. Default styling layer: shadcn/ui. Default sheet: Vaul.
- Choose one system per project and stay in it. Adding a second component library doubles the tokens, the bundle and the inconsistency.
- No library the project does not already have, unasked. "Recommended by a blog" is not a reason. The project's existing components win over any of this; check before installing anything.

### shadcn/ui

- It is a **registry**, not a dependency: components are copied into your repo and then belong to you. Edit them freely; do not expect upstream updates.
- `components.json` defines aliases, style and tokens. Read it before adding anything.
- Add with the CLI so paths, aliases and dependencies stay consistent. Do not hand-copy from docs.
- Style through CSS variables and Tailwind tokens, not by patching every component. If you must patch, patch the one component that needs it.
- A design system or `DESIGN.md` maps onto the token layer first — colour, radius, spacing — and only then onto components.

### Toasts (Sonner)

- Mount `<Toaster />` once, at the root. Two toasters means duplicated toasts.
- `toast()` for a message; `toast.promise()` for async flow; `toast.loading()` then update by id rather than stacking messages.
- Give every toast a stable `id` when it can fire repeatedly, and `dismiss()` it explicitly.
- Toast styling comes from the Toaster's props and tokens — portal and z-index problems are why a toast hides behind a modal.
- Keep toast copy short and past tense; it reports, it does not explain.

### Vaul (sheets and drawers)

- Use it for any bottom sheet or drawer gesture. It encodes velocity-aware dismissal, overlay fading tied to drag progress, and the iOS timing curve.
- Mark interactive children `data-vaul-no-drag`.
- A small floating drawer overrides the transition to ~200ms; the 500ms iOS timing only reads right full-width and edge-attached.

### ui-sdk

A project on `@ui-sdk/*` reads `references/design/references/ui-sdk.md`: compose the behaviors it ships, build the missing one on `@ui-sdk/core`, then make the page agent-ready and test its keys. Its components render no styles of their own — the look is still `references/design/design.md`'s.

<!-- source: Android pointer to references/android/android.md; Figma (Arlan Marat — figma-design-to-code, figma-use); libraries (shadcn, ask-sonner, pick-ui-library, ui-sdk); formerly merged from references/android/android.md, references/figma.md, references/libraries.md -->
