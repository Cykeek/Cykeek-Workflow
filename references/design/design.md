# Design

**Index** — Gate · Figma approval · Card · UX · Direction · Style · Copy · Responsive · Window · System · One change · Components. Read the sections the routing row names, not the file.

Read when building or reshaping a screen, choosing its direction, writing the copy, or reviewing a render. Motion decisions live in `references/motion/motion.md`; the design-review protocol is `references/cykeek/references/review.md` § Design review.

## Gate

Five answers, one line each, under the receipt, before the first layout decision. Answer 2 is never a colour/font; answer 4 never ends in "clean and modern". Record in the card, not chat. These answers frame the Figma proposal; they never approve application code. § Figma approval binds new/unconfirmed screens and revisions to confirmed designs.

1. **Job** — what is sold, who buys it, the one action (Book a room, Start a free trial; a place with no transaction: Get directions). A silent brief gets a proposal and a confirmation, not a guess shipped.
2. **Hierarchy** — what the screen makes obvious first, then the next three, in order. Two things competing for first means there is no first.
3. **Flow and states** — where the user enters, the steps, where they leave; and loading, empty, error, permission, denied, success. A state left undesigned is one the user meets first; § UX owns the state rule.
4. **Origin and refusal** — the subject's world the look comes from: its trade, materials, vernacular. Name the three defaults refused from § Style, and what replaces them.
5. **Proof** — rendered in the windows the product ships in, measured rather than assumed, plus the ladder states it claims; keyboard pass; contrast; every state; and the capture looked at, not the diff.

## Figma approval

The user decides the design in Figma before application design code exists. This applies to new/unconfirmed screens and every revision to a confirmed design: layout, styling, component/state, visual copy, tokens or motion. Pure non-visual changes and read-only reviews/inspection are unaffected; setup may write contracts recording pending approval, never application tokens/scaffold while waiting.

1. **Resolve the canvas.** Use the supplied/existing Figma link; otherwise ask for its canvas link and wait. Never silently create a file. A screenshot/live site informs a proposal, never replaces the canvas or authorizes approximation. Check MCP read/write/render access through `references/design/references/platform.md` § Figma § Gate; missing required access blocks dependent work, not non-visual records.
2. **Inspect and reuse.** Read the current Figma/project system: libraries, variables, styles, components, variants/states and matching project paths. Reuse it. An absent/conflicting system is a named gap and focused question, not clearance to invent starter tokens. New primitives/system decisions belong in the Figma proposal, with explicit user resolution, not a code sample.
3. **Prepare IN Figma.** Assemble/revise the proposed screen on that canvas using its system and mandatory Figma tool/companion-skill mechanics (`references/design/references/platform.md` § Figma). Existing unchanged drafts can be the proposal; do not redraw for ceremony. Figma-tool authoring scripts are allowed; application design code, HTML/React prototypes, scaffolding and token/theme writes are not.
4. **Show and wait.** Present the exact proposal link AND its render, identified by revision/capture and scope, including affected screens/components/states. Iterate in Figma until the user explicitly expresses satisfaction/confirms that exact shown design and scope. A brief, "continue", silence, green tests, agent-authored "approved" or task-state label is not design confirmation. Ambiguity gets one focused question; iteration caps stop, never waive the gate.
5. **Persist and bind.** `DESIGN.md` reference profile AND `.cykeek/verify/<task>.md` hold one matching approval identity: link, fileKey, node IDs, reviewed revision OR identified saved capture, exact scope, verbatim user confirmation and date. Record status as pending/confirmed/invalidated with reason. Carry the identity/evidence paths into contract rows and worker assignments; no design-code dispatch until valid.
6. **Revalidate before every design-code dispatch/resume.** Compare the current scoped nodes and referenced system to the reviewed revision/capture/spec; record check/date and any source drift. Changed source or a requested design revision invalidates affected approval, including consumers of changed shared tokens/components; return those rows to Figma proposal/confirmation before code. Unknown identity/access blocks; never relabel a stale render. Unaffected scopes may retain their evidence.

Implementing/restoring an unchanged confirmed source may reuse its recorded scoped evidence after revalidation; no fresh proposal/confirmation is needed merely to restore parity. This exception permits no visual invention. Design confirmation is a pre-code condition, not the task's later `APPROVED`/`SHIPPED` states; neither grants commit/push permission. Prototype/picker/one-stop/compression/assumption rules cannot bypass it. `references/design/assets/picker.html` stays verbatim, usable only after confirmation if a code prototype is still needed. Independent review checks this gate separately from implementation parity (`references/cykeek/references/review.md`).

## Card

Twelve lines at the top of `DESIGN.md`. The gate is answered into it, and every return cites its version line the way the receipt cites the rules card. Replace it in place when the system changes; never append a second one.

```
Design card v1 · 2026-12-01
Kind        marketing page · dashboard · app · store · editorial
Sold        the one thing, in the buyer's words
Action      one label, used everywhere on the page
First       what the screen makes obvious first, then the next three
The one     the single memorable element, and where it sits
Palette     one accent, the neutral ramp, what is never used
Type        faces, the scale rule, what is never used
Refused     the three defaults refused, and what replaces them
Widths      320 390 768 1024 1440 — what changes at each; a capture is a measured window, never a forced width; Android uses window classes, `references/design/references/platform.md` § Prove it
States      loading · empty · error · denied · success
Review      audit or critique; the reviewer is never the builder
```

A card that cannot fill a line names it `assumed: ...`; never assume canvas/system/approval. Link the § Figma approval identity in the reference profile; the card version alone is no design confirmation.

## UX

A screen that is beautiful and unusable is a failed screen, and no type choice repairs it.

- **A job, not a page.** State the user's job in one sentence — "find last month's invoice" — and delete what does not serve it.
- **One main action a screen.** Secondary actions are quieter and visually subordinate. Two primary buttons means none.
- **Hierarchy by order, then weight, then space, then colour.** A box, a shadow or an accent stripe is the last resort, never the first move.
- **Group by meaning, not symmetry.** Proximity is the strongest grouping tool; a border is the weakest and costs the most.
- **Feedback on the press, not the release.** Anything clickable answers immediately; anything slow shows progress instead of freezing.
- **Undo over confirm.** Reserve confirmation for the irreversible, and use it rarely — a dialog people dismiss reflexively protects nothing.
- **Wayfinding.** Every screen answers where am I, where can I go, how do I get out. A dead end is a design failure, not a copy problem.
- **Names say what they do**, in the user's words: they manage notifications, not webhook config. Specific beats safe — "Progress", not "Home".
- **Real content is the test**: the longest name, the empty list, the thousandth row. Placeholder text hides the layout that breaks; § Responsive owns the edge rule and the worst-case fixture.

**Spend boldness in one place, then remove one accessory.** The memorable element is usually the subject itself, not a treatment applied to it.

- Open with the most characteristic thing in the subject's world — a photograph, the product, a live demo, the work, a headline.
- Structural devices — rules, numbering, borders, eyebrows — encode information or they go. Numbering only when the content is a sequence.
- One orchestrated motion moment beats scattered entrances (`references/motion/motion.md` § Choreography). A page where every section fades up reads as a template.
- Type is design, not delivery: a display face doing one loud thing, or one family set with real weight and scale discipline.

**Structure — the screen.**

- **One section per screen.** The hero alone on the first screen; each section one or two screens tall at 1440×900; no second heading peeking in.
- **Equal left and right content edges.**
- **Every visual renders** — never an empty ground — at 1440, 1024, 768 and 390.
- **No caption or description under any image, render or visual.** Licence credits are one footer line.
- Photographs lead on product, service and place pages; software leads with its own UI in a real frame, never a generic dashboard.
- A stand-in photograph or icon is declared as one; never passed off as the client's own, and never carrying another brand's mark.
- Responsive is a design state, not a shrink: at 390 one column, buttons full width, a real menu, nothing clipped, 44px targets.

**Structure — the code.**

- Colocate what belongs together: component, tests, hook, types in one folder.
- Prefer composition over configuration. A card with six variant props is a card that should have been children.
- Keep a component to one job; split past ~200 lines.
- Separate data fetching from presentation: a container owns loading, error, empty and success; the leaf renders.
- Choose the smallest state tool that works: local state → lifted (2–3 siblings) → context (theme, auth, locale) → URL (filters, pagination) → server cache → global store. Never drill props deeper than three levels.

**Accessibility.**

- Every interactive element is a real `<button>`, `<a>` or `<input>`. A `div` with `onClick` is not a control.
- Every control has an accessible name: visible label, else `aria-label`. Icon-only buttons always carry one.
- Keyboard: logical tab order, visible focus, Escape closes overlays, focus moves into a dialog and returns to the trigger on close, and focus is trapped while it is open.
- Menus, dialogs, tabs, listboxes and comboboxes follow the WAI-ARIA APG pattern exactly — do not invent the semantics.
- Loading regions get `aria-busy`; status changes get `role="status"`.

**States.** Every async surface has five, and each is designed before the happy path is called finished — this section owns the state rule.

| State | Shows | Implementation |
| --- | --- | --- |
| Loading | a skeleton of the real layout, not a spinner over nothing | `aria-busy`, `role="status"` |
| Empty | what belongs here, why it is empty, the action that fills it | never error styling |
| Error | what failed, whether the data is safe, the retry | `role="alert"`, input kept |
| No permission | who can grant it, and how | no dead control, no silent failure |
| Success | the result, then the next step, in the verb the button used | an optimistic update ships with its rollback |

## Direction

- Fix the **kind** first, because it decides the rest: **software** (SaaS, AI, dev tool, fintech), **gaming**, **hardware**, **product** (any other physical thing), **service** (people are hired: clinic, firm, studio), **place** (people come to it: cafe, bakery, shop, gym).
- Distinctive choices come from the subject's industry, materials and vernacular — not from a style you like this week.
- **Plan in six lines**: kind; 4–6 named hex values with one sentence on why they fit the trade; typefaces and roles; layout concept and alignment; three principles that make this page this client's; the one thing.
- **Read the plan against the brief**, then propose it in Figma before code. Anything identical for every similar page is a default: revise it there, confirm the shown revision under § Figma approval.
- A reference is evidence, not a template: study two or three screens, record the structural decisions, rebuild them in this client's tokens and content. Never copy code, copy, imagery or a signature effect.
- Type: one family, or two clearly distinct. Tracking tightens as size grows (`-0.02em` at display, `0` at body); leading is inverse to size; measure under 80 characters; body 16px minimum, sized in `rem` so it scales with the user's setting.
- Colour: one accent, a neutral ramp that does the work, semantic names. Contrast and colour-alone rules are § System's.

## Style

§ System owns tokens: project values, never invented defaults. No system or a conflicting system is a gap/question. If the user asks for a new one, resolve/propose it in Figma and confirm its exact scope first; only then derive application tokens and record them in `DESIGN.md`. Pending contracts may record sources/gaps, not invented starter values.

| Token | Derived from |
| --- | --- |
| Space | one unit (4 or 8px); every margin and padding a multiple |
| Type | a ratio between steps (1.125–1.333), 6–8 sizes, tracking and leading per step |
| Radius | one scale with hierarchy — controls, cards, containers — not one value everywhere |
| Colour | neutral ramp + one accent + semantic aliases; no raw hex in a component |
| Elevation | border first; one shadow for what truly floats; nothing else |

**The generated-looking defaults.** These read as AI whether or not they serve the brief. Each is legitimate somewhere; none is a choice when it appears regardless of subject.

- Cream `#F4F1EA` + high-contrast serif + terracotta accent; near-black + one acid-green accent; broadsheet hairline columns.
- The SaaS-card kit: every block an identical rounded card, one radius regardless of hierarchy, the same grey shadow, gradient washes as decoration; default violet/indigo; every corner maximally rounded; uniform card grids; generous padding everywhere; layered shadows.
- Template chrome: a letter-spaced ALL-CAPS eyebrow above every heading; meta strings joined with `·`; `WORD — fragment` labels; tinted near-black instead of black; monospace for small labels; `→` appended to every link.
- Typographic tells: one word of a headline in italic or a second colour; all-caps labels; a label above content that adds no meaning.
- Lorem ipsum and placeholder content where real data belongs.

## Copy

Words exist to make the screen usable. Bring the same restraint to them as to spacing.

- Active voice; a CTA states exactly what happens — "Save changes", not "Submit". One action keeps one name through the flow: Publish, then Published.
- Errors say what happened and what to do, in the interface's voice. No apology, no "Oops!", no exclamation mark. An empty screen is an invitation.
- Sentence case, plain verbs, no filler, one job per element. Cut rather than rewrite: a rewrite may only state what the screen already shows.
- Never invent a number, speed, customer or benefit you cannot point to in the code.

| Cut | Keep when |
| --- | --- |
| Eyebrow labels, pills, chips above headings | never |
| Decorative numbering, `01 / 02` | the list is a real sequence — steps, install, orders |
| A subtitle under every heading; reassurance footnotes | it states a concrete fact the screen does not |
| Helper text narrating what is visible | a constraint the user cannot guess |
| Badges, status dots, pulsing dots | bound to real data or real state |
| Emojis and icons in headings, KPIs, feature lists | it is the control itself, or carries meaning the text cannot |
| Edge accent stripes on cards | it encodes real state — alert, error, warning |
| `→` on links and buttons | it leaves the site, or is icon-only |
| "Click here", "Learn more", "Read more" | — name the destination or the result |
| A legend where a direct label fits | more than four series, or marks too close to label |

Charts: the title names the metric, not the chart type; one encoding per quantity — a bar, its printed value, a gridline and a tick saying the same thing is three too many; scaffold never competes with data. Headings and card titles inside an app stay at five words or fewer.

**Copy tells carry a severity, and one tell proves little.** Ban — one is a tell: invented specifics ("Batch No. 047" as decoration), the stat strip (three figures over one-word labels — each number belongs in the sentence it proves), virtue words about ourselves (honest, calm, genuinely — show it with a fact instead), the default cast (Priya, Marcus, Acme, Northwind, Portland — person names only from the brief), unsourced proof figures ("3x faster", "10,000+ teams"), process talk ("Below, you'll find" — the page never talks about itself). Cap — fine once, a tell repeated: a response-time promise, "Since [year]", a two-fragment heading. Context — counts beside other tells: em dashes, exclamation marks, the house voice. Clusters and repetition are the signal, not any single line.

**Every ban needs a positive move beside it,** or the model reaches for the nearest substitute: no em dashes must not become comma splices, no "not X but Y" returns as "rather than", "be specific" must not become invented numbers — the fact sheet or a plainer line, a fact in place of any adjective.

**Leave the not-tells alone:** perfect grammar, plain "is" and "has", title case when it is the client's house style, a narrow superlative the brief can prove, a refrain repeated on purpose, copy the client wrote themselves. Selling on a sales page is the genre; the test is whether it stands on facts.

The full dated tell list, the copy-lint counter and the register/moves/voice guides are upstream depth in `taste-copywriting`; the hub carries the decision, the skill is never a prerequisite.

## Responsive

Mobile first, then expand. Verify at 320, 390, 768, 1024 and 1440. This section owns the edge rule: worst-case data renders at every width before the layout is done.

- `min-width: 0` on flex and grid text columns, `minmax(0, 1fr)` in grids, `overflow-wrap: anywhere` on emails and URLs, `flex-shrink: 0` on avatars and icons, `tabular-nums` on changing numbers.
- Long words, one-letter names, missing fields, counts at exactly 1, empty lists and 1,000+ rows are the states that ship broken. Render at least one of each before calling the layout done.
- 200% zoom is a layout test: text grows, boxes do not.

**On a phone.**

- `100vh` is wrong on mobile browsers — use `100dvh` or `svh`.
- Sticky hover: wrap hover styles in `@media (hover: hover) and (pointer: fine)`, or a tap leaves the state stuck.
- Kill the tap flash with `-webkit-tap-highlight-color: transparent`; set `touch-action` on drag axes.
- Inputs must be 16px or larger, or iOS zooms the page on focus.
- Respect the notch: `env(safe-area-inset-*)` on fixed bars.
- Prevent long-press selection on controls: `-webkit-user-select: none` where it is not text.

**Stress it before shipping.** Take the component's values and their real limits from the schema, the migration or the API type. Build one worst-case fixture beside the demo one, enter it at the same data boundary (never by editing markup), and put a dev-only **Demo / Worst case** toggle where it can be flipped. Then check the failure signatures:

| What you see | Cause | Fix |
| --- | --- | --- |
| Avatar squashed to an oval | flex child shrinking | `flex-shrink: 0` |
| Text overflows instead of wrapping | `min-width: auto` | `min-width: 0` |
| Email runs past the edge | no break opportunity | `overflow-wrap: anywhere` |
| Trailing action pushed off-screen | middle column too greedy | constrain the middle, keep actions fixed |
| Row height jumps | line clamp missing | clamp to a fixed number of lines |
| "1 members" | no plural handling | `Intl.PluralRules` |
| Layout collapses at 200% zoom | fixed px containers | size in rem and let boxes grow |

Report the breaks before fixing them — several are design decisions, not bugs.

**Before you say done.** Run the project's own commands — lint, type-check, test, build — in the order its `package.json` or `Makefile` gives. Install nothing to verify: a toolchain added for one check is a dependency every later session pays for. Where none exists, review against this list and name what you could not run.

- [ ] renders with no console error
- [ ] every control reached by Tab, in order, with a visible focus ring
- [ ] screen reader conveys the structure — headings, landmarks, labels
- [ ] correct at 320, 390, 768, 1024 and 1440
- [ ] loading, empty, error and permission states exist where they apply
- [ ] the project's tokens, not invented values
- [ ] the render looked at, not just built — and the deltas named
- [ ] Android work: use `references/android/android.md` § The gate and § Prove it for the declared surface; web widths, 44px targets, sticky hover and `100vh` do not transfer

## Window

A window is measured once per process, named once, and cited for the rest of the session. The card lives at `.cykeek/verify/window.md`; a capture, a V case, a review and a report read it rather than probing again.

```
card: w1
process: tab 7f3a · Chrome 141 · alive
window: 1536x824 @1.25 · chrome · dark
measured: 2026-11-28 14:02
stale: V2-390-r2.png — resized after the capture
```

- **Order: probe → card → cases → captures → review.** A finding raised before the card exists is a hypothesis; a review that cites no card is not a review.
- **Probe once, with one call:** `[innerWidth, innerHeight, devicePixelRatio, visualViewport.scale]`, plus the zoom, the chrome and the theme. The first measurement writes the card; every later capture and case quotes `card: w1`, never a new probe.
- **One live process, one card.** A second tab, browser or device gets its own id — an overwrite makes two windows look like one. A native card records the window class and size on Android; on desktop, physical px, logical size, OS DPI/scale, app scale and theme separately. App scale is not the OS DPI value.
- **The card stays fresh until one of four changes:** the process is killed or restarted, the window is resized, the zoom or DPR moves, the theme flips. Then measure again, write a new `card:` id, and list every capture that no longer matches under `stale:` — a stale capture is re-taken, never relabelled.
- **Compare the card to the layout before calling it broken.** 1229 CSS px at 125% zoom has already switched a 1280 breakpoint; the gap between the card's number and the case's expectation is the finding, and a resize that makes the screenshot agree is not.
- **Reuse is the default.** The same window is not re-measured per finding, per stop or per round; one card covers the session, and a second probe without one of the four changes is the duplicate process to refuse.
- **No tool, no card.** Without a browser or native-window measurement tool the card reads `UNVERIFIED — no window`, every capture inherits it, and a number recalled from an earlier session is not a measurement.
- **The app launches at the platform's preferred default window size, enforced as the minimum.** The OS/toolkit default for the app's class is the launch size; below it the window will not go. At any larger size the UI scales to the width × height actually available — the layout adapts, it is not wrapped in a fixed-size canvas or letterboxed. A Figma or design frame is never used as the launch size; design frames are shared at many resolutions (`references/design/references/platform.md` § Figma).
- **Desktop software/app requirements, not web or mobile rules.** Put the following in generated `AGENTS.md` §§7–8 and `DESIGN.md` §10; a website, mobile app, CLI, service or library gets neither a desktop scale selector nor a title-bar requirement. Setup writes the contract, not application source; the first runnable desktop build must satisfy it.
- **100% app scale by default.** This is the app's zoom/layout multiplier at 1.0, not a claim that the monitor is 96 DPI. Preserve native OS DPI awareness and accessibility text scaling; never force Windows display settings to 100%, disable DPI awareness, apply inverse-DPI sizing or double-apply the OS scale. Required Settings > Display has a labelled, keyboard-accessible scale selector: 100%, 125%, 150%, 200%, reset to 100%; reuse existing settings and toolkit scaling, persist an explicit choice, do not reset it on each launch. Windows mechanics: `references/windows/windows.md` § Design in XAML.
- **Draggable on the first runnable build.** Prefer the native title bar; custom chrome must wire its empty title-bar space to the toolkit/OS window-drag mechanism before the first launch, never just draw a strip or move the window in a pointer loop. Caption buttons, menus, search, tabs and other interactive controls are excluded from drag hit testing. Keep native minimize/maximize/restore/close, resizing and keyboard window movement where supported; no unrequested custom chrome.
- **Prove both in a real window.** Fresh test profile: first launch is 100% app scale; select every offered scale, inspect text/layout/hit targets, relaunch to verify persistence, reset to 100%. Drag empty title-bar space and test caption/embedded controls before and after scaling and resize/maximize/restore. Windows: keep app scale at 100% while testing available OS scales (100%, 150%, 200%) and a mixed-DPI monitor move when available; refresh the window card on DPI/app-scale change. Never alter the user's display settings for proof; use an authorized test environment. Missing modes, monitors or native input are individually UNVERIFIED; compilation, a screenshot or headless rendering proves no drag/DPI interaction.

## System

The project's tokens are the source — this section owns that rule (§ Style gates a new system through Figma confirmation). No arbitrary `13px`/`2.3rem` or raw hex where a semantic token exists. Setup records extracted values with `file:line`, missing/conflicting values as gaps; no invented starter system or application token writes before § Figma approval. Later new values cite the confirmed Figma source and reason, never an unreviewed default.

- One `h1` per page, no skipped heading levels, no heading styles on non-headings.
- Contrast 4.5:1 for body, 3:1 for large text. Never colour as the only signal — pair it with text, icon or shape.

**The system is the source of truth.** Invent no colour/font/shadow/gradient/motion outside it without § Figma approval of the proposed change. Never seed over an installed system. **Build** extracts the shipped UI's system; absent/conflicting source is a gap, not a starter kit. **Migrate** moves screens to an existing system: default audit writes nothing, ends with inventory/plan/offer; "clean it up" is no clearance. **Change** moves one layer. Visual migrations/token changes require scoped Figma confirmation for affected consumers; unchanged approved parity work reuses evidence. Pure non-visual semantics remain outside the design gate, but semantic removal/restructure still needs its own check.

**Layers and names.** Tokens → primitives → components → patterns → product; a change stays at its layer. Tokens are named by role, not appearance (`surface-danger`, not `red-600`), and every surface token is paired with its foreground. Raw values — `#fff`, `rgb(`, `text-gray-500`, `p-[13px]`, `style={{ padding: 12 }}` — each map to a semantic token or a listed exception.

**Tolerances.** Colour merges inside delta E OKLCh 2 and spacing merges inside 2px are decisions. Border width, weight and easing have no tolerance — those are gates.

**On a native window.** The same roles resolve through the native framework's own mechanisms: `references/gpui/gpui.md` § Tokens for GPUI's density, rem base, text ramp, spacing ladder and four elevations, and `references/rune/rune.md` § Layout and tokens for Rune's tokens and kit theme. The card, the states and the review are unchanged; only the mechanism is different.

## One change

One change lands at its layer and sweeps every consumer: token rename moves users; primitive contract fix finds every caller. Visual value/structure changes invalidate affected consumers' design approval and return to Figma before code; purely non-visual renames do not. Unchanged approved-source restoration revalidates scoped evidence. "Legacy did it too" never keeps a data bug; announce behaviour fixes.

| The change | What else moves |
| --- | --- |
| token name or role | every surface that uses it — mechanical, one commit |
| token value | the tolerance check, then the captures of every surface it touches |
| a primitive's contract or prop | every call site, the pinned test names, the doc entry |
| a pattern | its screens, and the checks that pin them |

**A ban ships with its check.** A rule counts only once it is seen failing: plant one violation in a scanned folder, run the check, see it name the rule, delete the plant — in the same change. The allowlist and the ratchet only shrink. A baseline is never edited to make a diff pass: a check that flags correct code is fixed in the check, proved with a planted case, never by bending the code. A fix that recurs twice becomes a check rule, not another sentence. A count no script produced, or a check never seen failing, is not reported.

## Components

A missing primitive is a gap row for the system's owner, never a workaround inside a surface. A family that is not ready is not migrated; its screens stay on legacy. The index at `.cykeek/components/index.md` names one canonical component per family with its path; a new component extends that row or files a gap, never a second canonical.

Every component ships with its contract: a registry row and a doc entry (props, slots, states), its disabled, required, error and long-text states captured, a "what fires when" behaviour table per interactive primitive, tone parity across every status tone plus muted, and pinned role names so tests survive a redesign. The idle label stays put when work starts — a spinner inside the same box and `aria-busy` set, never `{saving ? "Saving..." : "Save"}`.

**Readiness before fan-out** — a gap found after screens consume the system costs a sweep; found before, it costs a row. Five audits hold or carry a recorded exemption: slot and prop parity, behaviour contracts, tone parity, pinned strings, and one hardest call site per family rendered. **The writer never grades itself** — the verifier is a different agent. **Migration** moves the shared layer first, then one pilot by hand beside its codemod (run twice — the second run changes nothing), then one surface per worker with a named MAY EDIT list. **Legacy is deleted at zero callers**, in one change with its adapter and allowlist rows; a module another package or a public API exports becomes a gate instead.

<!-- source: merged from references/design/design.md and ui-engineering.md — their sources: frontend-design, design-taste-frontend, unslop-ui, web-design-guidelines, checklist-design, frontend-ui-engineering, emil-design-eng, apple-design, mobile-native, break-ui; § System, § One change, § Components — design.how (MIT, Arlan Marat): build-design-system, design-system-boss, migrate-design-system, distilled not copied; § Window desktop app-scale/drag requirements — user policy, Windows mechanics sourced in references/windows/windows.md; taste-copywriting (MIT, Leonxlnx, v2.6.0) — the copy-tells list and the standalone copy skill, adapted into § Copy -->
