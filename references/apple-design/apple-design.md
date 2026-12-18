# Apple design

**Index** — Gate · Sources · Scope · Five lenses · Focused reviews · Improvement · Heritage · Code audit. Read only the named sections.

Read for an Apple HIG review or redesign, including a cross-platform app asked to follow Apple conventions. `references/design/design.md` owns the visual system and window proof; `references/cykeek/references/review.md` owns read-only review; `references/glass/glass.md` owns material implementation. This hub adds Apple-specific source and review lenses without replacing those owners.

## Gate

Use `references/design/design.md` § Gate before design work and `references/cykeek/references/review.md` § Design review for rendered evidence. Before an Apple-specific finding, name platform, framework, app purpose, artifact and limits, and the review question. Infer what evidence supports; ask only when an unknown changes the verdict. A screenshot cannot prove code behavior, exact contrast without sampled colors, or unshown states. Mark limits, not findings.

## Sources

- Read current Apple Human Interface Guidelines pages before citing a rule; do not rely on memory or copied excerpts. Begin with accessibility, layout, typography, color and the platform overview; add pages for visible or requested patterns. A focused review usually needs 8–12 pages, not the entire HIG.
- Cite the page and heading actually read. Keep quotations brief; distinguish Apple guidance from reviewer judgment. If the official page or required platform detail cannot be checked, mark the claim UNVERIFIED.
- The pinned upstream index maps included pages to official sources: [`hig-lookup.md` at `ab027f02f51572fcf494cbc182dd26b888a1d2bd`](https://github.com/dickwu/apple-design-skill/blob/ab027f02f51572fcf494cbc182dd26b888a1d2bd/references/hig-lookup.md). Use it to find a topic, then cite Apple's page. It is navigation, not authority over current Apple text.
- Apple owns the HIG text. This hub does not reproduce its 123 guideline pages. Do not mirror them, run the upstream pull script, or represent this project as Apple-endorsed.

## Scope

Apple platform conventions apply to native Apple targets. On Android or web, broadly applicable principles may help; do not label Apple-only component behavior a requirement there. For Flutter, React Native, Tauri or Electron, translate terms into the project's framework and separate shared principles from platform-specific behavior. Choose per component whether a cross-platform product follows each platform or one intentionally shared pattern; state the trade-off.

| Apple term | Translate by intent |
| --- | --- |
| Tab bar | Mobile top-level navigation; framework-native bottom tabs or tab navigator |
| Sidebar / split view | Desktop or tablet navigation plus detail pane |
| Toolbar | Actions for the current view, not top-level navigation |
| Sheet / popover | Temporary focused task / contextual transient surface |
| Semantic color | Role-based theme token adapting to appearance and contrast |
| Dynamic Type | System text scaling or the framework's accessible text setting |
| VoiceOver | Platform screen-reader semantics and accessible names |
| Safe area | Insets keeping content clear of system UI and window chrome |
| Size class | Layout responds to available space, not hard-coded device identity |
| Menu bar / Dock menu | Native desktop app menu with commands and standard shortcuts |
| Widget / Live Activity | System surface fed by the app, not an in-app screen |
| Liquid Glass | Floating functional material; implementation stays in `references/glass/glass.md` |

## Five lenses

Resolve access and confusing behavior first; refine craft second. Severity follows demonstrated user impact, not taste.

| Lens | Check | Priority |
| --- | --- | --- |
| Accessibility | Text scaling; measured contrast; no color-only meaning; named controls; screen-reader order; keyboard path; equivalent cues; reduced motion/transparency; increased contrast | Critical when access fails |
| Platform | Recognizable navigation/actions; safe areas and adaptive layout; keyboard, pointer, touch; system settings; appropriate components | High when behavior misleads or blocks |
| Visual craft | Semantic color; coherent type; alignment and grouping; progressive disclosure; consistent icons; purposeful motion; product-specific point of view | High–Low by friction; label taste as judgment |
| Interaction | Immediate acknowledgement; useful progress; inline feedback before alerts; undo for reversible actions; clear modal exit; dynamic validation; choices over typing | Medium unless task/data at risk |
| Content | Labels name outcomes; familiar terms; errors state cause and recovery; empty states offer next step; consistent capitalization; no filler or unexplained jargon | Medium unless meaning is lost |

Measure actual colors and sizes rather than estimating from compressed screenshots. Check the largest supported text setting, visible states, desktop keyboard use and the surrounding flow. Familiar controls can carry navigation while identity comes from relevant content, type, imagery, tone and a restrained signature. A quiet utility can be the right point of view. Remove decoration or structure that communicates nothing; numbering, dividers and labels must encode information.

## Focused reviews

Load relevant official HIG pages from the index above; these are starting sets, not a second copy of their rules.

| Request or surface | Start with |
| --- | --- |
| App icon | App icons, icons; silhouette, legibility, variants, unnecessary text or UI replica |
| Accessibility audit | Accessibility, VoiceOver, typography, color, motion; screen-reader order, keyboard, switch control, equivalent cues |
| Dark appearance | Dark mode, color, materials; both appearances, semantic colors, imagery, increased contrast |
| Liquid Glass | Liquid Glass, materials, color and component page; `references/glass/glass.md` for implementation and reduced-transparency proof |
| Apple Pay | Apple Pay, buttons; verify official button/mark and branding requirements, including in-app web checkout |
| Navigation | Tab bars, sidebars, split views, toolbars, search, layout; hierarchy, reachability, location, adaptive states |
| iPhone Duo | Device guidance, split views, toolbars, tab bars; outer/inner displays, partial fold, Split View; source alone cannot prove render |
| Onboarding / permissions | Onboarding, launching, accounts, privacy; immediate utility, contextual request, honest purpose |
| Forms / entry | Data entry, text fields, pickers, toggles, keyboards; input type, validation, order, avoid asking what the system supplies |
| Generative AI | Generative AI, machine learning; disclosure, expectations, control, correction/reversal, disabled state |
| Widgets / notifications / Live Activities | Relevant pages; each system presentation and appearance, including constrained layouts |
| Retro Mac / classic iOS | Heritage below, branding, accessibility and current platform guidance |
| One component | That component's page, plus platform and accessibility guidance |

## Improvement

When asked to improve a design, review first; then:

1. Name product, audience, job, and the materials or vernacular that make it specific.
2. Set a compact system before layout: named color roles and light/dark contrast; type roles and scale; compact/regular sketch; one signature element; one motion beat or none.
3. If the plan would fit another product unchanged, replace the default and say why. Keep familiar navigation and controls absent evidence to change them.
4. Make fixes actionable in the user's framework: measured contrast, exact type role, component/property, affected state.
5. Order access, platform conventions, craft, polish. Remove an accessory; verify smallest supported size, keyboard focus, reduced motion/transparency and large text.

Reuse project tokens and components (`references/design/design.md` § System, § One change, § Components). This hub does not create a second design system or authorize edits during a read-only review.

## Heritage

Use history to explain a current principle or shape a requested retro identity, never to override current guidance. Older editions repeatedly value familiar mental models, direct manipulation, consistency, visible actions, user control, immediate feedback, forgiveness, stable layouts and accessible reliability. Ask what a person expects, whether an action's result is visible, whether errors recover, hidden behavior is discoverable, and a mode is clear and easy to leave.

For a retro Mac or iOS look, name the era; borrow color, type, iconography or one material as brand layer. Keep today's navigation, control behavior, sizing, text scaling, contrast, dark appearance, reduced motion and assistive labels. Check archived guidance if fidelity matters; do not caricature from memory. Fixed layouts, top-only reach and alert-first warnings are historical, not current rules: cite current HIG pages.

## Code audit

Search likely implementation sites, open each match, confirm rendered behavior and cite `path:line` plus the official HIG page. A search hit is a lead, not a finding. Include in-scope web checkout/sign-in surfaces; ask for missing source.

- **Apple Pay:** inspect button construction, marks, labels, styling and availability. Check current Apple requirements; a convincing recreation does not prove compliance. Prefer the platform/payment SDK's official control.
- **Glass:** inspect content vs floating functional layer, variants, grouping and reduced transparency. Defer optics and implementation to `references/glass/glass.md`.
- **Adaptive layout:** inspect fixed dimensions, device-model branches, non-adaptive custom bars and reserved regions. Verify framework behavior and render actual display states; source alone is not visual proof.

Do not invent framework APIs or App Review outcomes. If version, source, runtime or current official rule is unverified, state the missing evidence. Existing code-review and security gates still apply.

MIT License

Copyright (c) 2026 Peilin Wu

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

<!-- source: dickwu/apple-design-skill@ab027f02f51572fcf494cbc182dd26b888a1d2bd — 1 skill and 3 companion guides adapted under MIT, Copyright (c) 2026 Peilin Wu; 1 lookup index linked, 1 curated Glass guide mapped to references/glass/glass.md; 123 Apple-owned HIG pages linked-only, outside MIT; review and design-system mechanisms defer to references/cykeek/references/review.md and references/design/design.md -->
