# UI SDK

**Index** — Read this first · Paths · Compose · A primitive · Agent-ready · Test · Style · Traps · A bug · Done. Read the sections the routing row names, not the file.

**UI SDK (`@ui-sdk/*`) ships behaviors, not markup.** Keyboard navigation, focus, selection, dismissal, popups, drag and the ARIA they need live in `@ui-sdk/core`; adapters render them for React, Vue, Svelte, Solid and web components. Its components carry no styles of their own, so the look stays yours and the behavior is not re-derived per screen. When a component is missing you build it from the same behaviors and it inherits the same keyboard, focus, server rendering and right-to-left support.

It is in beta and it is a dependency: use it when the project already has it, or when the user names it. This hub is the surface an agent reads; everything else is the installed package.

## Read this first

- **The docs ship with the package.** `node_modules/@ui-sdk/<framework>/docs/llms.txt` is the index — read it first, then one page per task (`docs/components/select.md`). Never read the whole `docs/` folder.
- **`docs/core.md` is for path 2 only**, and even then you search it by heading: it is over 300 KB. `docs/rendering.md` sits beside it. Agents read `docs/agents.md` for the bridge.
- **Never read `dist/*.js`**, not even to debug. The docs and the `.d.ts` JSDoc are the API; when they disagree with the code, the code wins and the docs page gets reported.
- **A page with no build step** (an Artifact) installs nothing: two tags load `https://ui-sdk.dev/web.js` and `web.css`, and `https://ui-sdk.dev/web.md` is the whole web-components documentation in one file. With `web.js`, leave out imports that only define elements.
- **Pin what is installed.** `@ui-sdk/web` and `@ui-sdk/core` at the same version; a component entry defines its elements when imported. The beta moves; the lockfile is the truth.

## Paths

| # | Path | Use when | Ends with | Read |
| --- | --- | --- | --- | --- |
| 1 | **Compose** | a shipped component does the job | the page built from its parts | `docs/components/<name>.md` |
| 2 | **A primitive** | none does, or the behavior is one we do not ship | one `<name>.ts` primitive and one small file per framework | `docs/core.md` by heading, `docs/rendering.md` |
| 3 | **Agent-ready** | an agent must find and drive the interface | the bridge wired, every control named, three attributes placed | `docs/agents.md` |
| 4 | **Test** | every path, before done | the keys pressed, focus returned, the agent test green | `docs/core.md` § Testing |

Most interfaces are paths 1, 3 and 4. Path 2 is for the one part of a page the library lacks, not a rewrite of the page.

## Compose

| Rule | Because |
| --- | --- |
| Import from the component's own entry, `@ui-sdk/react/select` — never a package root, never `@ui-sdk/core/internal/*` | the package has no root export, so the import does not resolve; `internal/*` only resolves inside the ui-sdk repo |
| Nest the parts the page's Composition shows; roots like `Popover` hold state without rendering | a part in the wrong place loses its context and its ARIA wiring |
| Change a part's element with `render`, never an `as` prop; a custom component there forwards props and ref | there is no `as` prop, so the element stays what it was and the binding with it |
| Start with `defaultValue`; control with `value` + `onValueChange(value, details)` only when the app needs the value | a controlled value with no callback is a field that cannot be typed into |
| Name every control with the component's label part (`FieldLabel`, `SelectLabel`, `DialogTitle`), or `aria-label` when there is no visible text | the label is the accessible name, and it is how an agent finds the control |
| Key list parts by their `value` or `id`, never an index | an inserted row re-labels every part after it |
| Style from `data-slot` and state attributes (`data-open`, `data-pressed`, `data-side`), and the component's CSS variables | a class selector breaks when a part is renamed; the attributes are the contract |
| Put `@layer ui-sdk;` at the top of the global stylesheet, above Tailwind's import | the library's layer stays below your styles instead of winning by order |

**Details on every change.** `details.reason` is what asked (`outside-press`, `escape-key`, `item-press`), `details.source` is how (`keyboard`, `mouse`, `agent`), and `details.cancel()` refuses the change. Select, Tabs and Radio report `null` when nothing is selected; multiple Select and Combobox use arrays.

**Framework idioms.** React: modules already say `"use client"`; your own file needs it when it uses state, handlers or `createParts`. Vue: kebab-case in templates, `v-model` for the main value. Svelte: `bind:` for a value the parent keeps, shared state through `setContext`, never `$state` at module level, props typed by an `interface Props`. Solid: read signals in JSX, and `optimizeDeps: { exclude: ["@ui-sdk/core"] }` in Vite. Web components: state through properties after `await customElements.whenDefined(...)`, change events lowercase and not bubbling — listen on the element or with capture.

**Forms.** Give a control a `name` and it submits; wrap it in `Field` with `FieldLabel`, `FieldDescription`, `FieldError`, and put `Input`, `Textarea`, `NumberInput` or `PasswordInput` inside. `FieldControl` is a bare native input — an agent cannot see or change it. For money, `step={0.01}`: a step of 1 rounds the cents.

**The map is in the docs, not here.** Before writing any `role=`, open `llms.txt` and look: a `div` with `role="listbox"`, `"menu"`, `"dialog"`, `"tablist"`, `"tree"`, `"toolbar"`, `"slider"`, `"switch"`, `"radiogroup"` or `"separator"` next to an installed package is almost always a bug. The eight components people re-roll: **Combobox** (search a list), **Command** (search and run), **Token Input** (`@` and `/` while typing), **Trigger Menu**, **Menubar**, **Toolbar**, **Tree**, **Calendar**. `AlertDialogClose value="confirm"` is the agreeing answer; a trigger that opens a dialog is not.

**When you control ours from outside**, use its controller (`createInputController`, or `.api` on the element), never a ref into its internals; when ours needs a specific field focused on open, pass `initialFocus`. For web components, `node_modules/@ui-sdk/web/custom-elements.json` lists every tag an entry defines, with its attributes, properties, events and parts — the types do not.

## A primitive

Write the spec before the code, because these five are where components go wrong: **focus** on open and on Tab (is the group one tab stop?), **selection** (does it follow focus, as in a radio group, or do arrows only move focus?), **Escape** (who owns it, and only when there is something to close or clear), **parts that leave** (where focus goes — `createFocusRecovery`), and **the ARIA role** (declared on the slot, never in `attrs`, so the type checker demands the focus, press and key wiring the role needs). Pick the pattern from the WAI-ARIA Authoring Practices; where one does not exist, choose and say so in the report. A control that cannot act right now is `aria-disabled`, not `disabled`, when it may hold focus — `disabled` drops focus to the page.

```ts
import { createFocusRecovery, definePrimitive } from "@ui-sdk/core"

const searchField = definePrimitive({
  name: "search-field",
  state: () => ({ value: "" }),
  api: (context) => ({
    set: (value: string) => context.store.set({ value }),
    recovery: createFocusRecovery({ fallback: () => context.element("input") }),
  }),
  slots: (slot) => ({
    input: slot({ attrs: (state) => ({ value: state.value }), on: { input: (event, { api }) => api.set(event.target.value) } }),
    clear: slot({ present: (state) => state.value !== "", press: ({ api }) => api.set("") }),
  }),
  agent: { actions: ["set"] },
})
```

**Use the blocks; do not rewrite them.** `createRovingFocus` for one tab stop and arrow keys (`move` for grids and trees), `createListbox` for a highlight that moves and filters as someone types, `createGridFocus` for cells, `createSelection`, `createTypeahead`, `createPopup` with `popupState`/`popupTrigger`/`popupContent` for anything that opens, `createReorder`, `bindDrag`, `bindScrollPicker`, `createInputHistory`, `createFocusRecovery`, `createTreeCollection`, `announce`, `isRTL`, `idPart`. A behavior that repeats across components becomes one `create<Thing>` in the library's shape, not a copy in each primitive. `patterns.md` in the package carries the tested snippets for what the blocks leave to you: grid arrows, derived state, selection in internal state, typeahead in a roving group, a focus-recovery fallback, two groups of one kind, a stepper.

**Render it with `createParts`** — `createParts(primitive, { root: "div", item: "div" })` from `@ui-sdk/<framework>/primitive` (`@ui-sdk/web` for web components). Write a part by hand with `usePart` only when it renders something of its own, a root with `usePrimitive`. The adapter only renders: no key handlers, focus moves, ARIA or `data-slot` in it. React's file starts with `"use client"`.

**Probe what the docs do not say.** A throwaway test that renders it in jsdom, fires events and logs the DOM and the change arguments, run with `--silent=false`, then deleted. Wait a tick after mounting, and stub what jsdom lacks before anything opens. That is how you learn where focus went, which reason a change reports, and what a part does when it is empty.

**Compose ours at two public seams:** render ours inside yours, controlled from your state and forwarding `reason`, `event` and `source` into your change; or wrap ours and add behavior from outside through its controller. Never bind a slot of yours to an element one of ours already binds.

## Agent-ready

**An interface is agent-ready when an agent can find every control by name, call what it needs, and the app sees each change as the agent's and can refuse it.** The bridge is `createAgent` from `@ui-sdk/<framework>/agent`, created once in the browser, in client code only. `agent.snapshot()` lists components, state and actions; `agent.act({ steps })` runs them; `agent.query` finds one. `agentTools` is the same three tools as schemas, for your own model. `registerTools(agent, { allow })` is WebMCP, and it does nothing where `document.modelContext` is absent. `allow` is the confirmation gate: it returns `true`, `false` or a promise, and without it a marked step fails with "Needs a person". A snapshot entry carries `component`, `ref`, `label` and `actions`; `offPage` marks an entry that is not on the page, and the entry whose `component` is `"more"` comes last.

| Check | The failure it prevents |
| --- | --- |
| **Every control has a unique name.** The label part or `aria-label`; two "Name" fields in two sections need a distinguishing ref or row text; give each row's button its own verb, "Open Water the plants", never the bare title; a label inside a dialog must differ from the page's, since the page behind it is still seen | a step matches every label holding its words, and the page's own copy collides with it |
| **Everything an agent should use is one of our parts.** A plain `<button>`, `<input>`, `<select>` or `FieldControl` is invisible to `snapshot()`; a custom stepper's next step must be a `Button` | the page is drivable except for the one control that matters |
| **State flows through `on<Key>Change`.** Never through `onClick` or `onKeyDown`, and a popup's content comes from `payload` or app state, not a trigger's click | agent changes call the component's API, so a DOM listener never runs |
| **Mark what needs a person, with three attributes only.** `data-agent-confirm="<what it does>"` on the element that does it — the confirming button, not the trigger or the content — written from app state; `data-agent-secret` on a value an agent may set but never read; `data-agent-hidden` on a region it must not see. A decorative element is `aria-hidden`, which hides it from agents too | a destructive act with no consent, a password an agent reads back, recovery codes in the transcript |
| **Your own primitives declare `agent:`** — `{ actions, closed, items, reveals, shown, secret }`; `actions` always | only methods named like `setValue` or `open` are offered, so the real action disappears |

`details.source === "agent"` tells an agent's change apart and `details.cancel()` refuses it — in web components, `preventDefault()`. `minLength` does not stop an agent's value, because browsers only check it while a person types: use `pattern` or real validation. A Dialog with several triggers has no name while closed; `keepMounted` on its content keeps the title. A Menu cannot take a name, so give each row its own, with a trigger named for the row.

**Prove it with a test, every interface.** In jsdom with the framework's testing library, after the stubs: create the bridge, render, filter `snapshot()` to on-page entries, assert every `label` is truthy and the expected ones are present, then `act` two steps and assert the DOM moved. A passing wiring test on an undrivable page is the failure this path exists for.

## Test

`@ui-sdk/core/testing` checks keyboard, focus, ARIA, server output and reading direction. Test what you wired, not what the library already tests.

| You built | Test with |
| --- | --- |
| an interface from our components | the framework's testing library for names, values, callbacks and what submits, plus the agent test. Do not run `checkPattern` on our components |
| a primitive | `mount` with `keys`, `type`, `click`, `hover`, `drag`, then `checkPattern`, `checkServer`, `checkDirection`; and render a page that uses it |
| anything with popups, layout, or focus moving between fields | also a real browser |

`checkPattern(element, pattern)` checks roles, names, states, references and keyboard in one error that lists every problem: `listbox`, `menu`, `menubar`, `tabs`, `radio-group`, `toolbar`, `tree`, `dialog`, `alertdialog`, `disclosure`, `accordion`, `combobox`, `slider`, `switch`, `checkbox`. Open a popup before checking it, and use safe actions — a menu check activates an item.

Set up Vitest with `environment: "jsdom"`, `setupFiles` and `css: false`, merging the app's Vite config; the setup file holds the jsdom stubs, `__UI_SDK_STRICT__ = true` (which turns development warnings into failures) and cleanup after each test.

Press Space on every switch and checkbox you placed, not one. Press Cancel as well as the confirming button in every dialog and assert what happened. Submit each required field empty. Assert names in the page's own markup, not in a fixture, and assert that state attributes you never set, like `aria-disabled`, are absent. jsdom has no layout and no color: contrast and geometry are a real-browser check. A bug found while testing code you were only asked to test gets `test.fails` and a one-line reason, the report names it, and the suite stays green.

## Style

Components render nothing until styled. `@ui-sdk/core/web.css` is the optional default look; with Tailwind, import it as `@import "@ui-sdk/core/web.css" layer(components);` after Tailwind's import, so it sits above the reset and below the utilities. It sets `color-scheme: light dark` and writes colors with `light-dark()`; a light-only design sets `color-scheme: light`.

Theme it by setting the `--ui-*` tokens on `:root` (`--ui-background`, `--ui-foreground`, `--ui-muted`, `--ui-border`, `--ui-input`, `--ui-primary`, `--ui-destructive` and their foregrounds), or restyle a part on top with your own CSS. Never `!important`.

`web.css` is also the only place its sizes and icons are written down — read `dist/web.css` when a part looks wrong. Popups carry `data-starting-style` before they enter and `data-ending-style` while they leave, stay mounted until the exit finishes, and expose `--anchor-width`, `--available-height` and `--transform-origin`. Put exit styles on `data-ending-style`.

**Color is a check, not a taste.** Text needs 4.5:1 against what is behind it; control edges, focus rings and state fills need 3:1. Measure in a real browser.

## Traps

| ID | Symptom | Fix |
| --- | --- | --- |
| US-01 | a `div` with `role="listbox"` (or menu, dialog, tablist, tree, toolbar, slider, switch, radiogroup) next to an installed package | use the component; the map is in `llms.txt` |
| US-02 | `import { … } from "@ui-sdk/react"`, or `@ui-sdk/core/internal/*` | the component's own entry; `internal` never resolves in an app |
| US-03 | `as` to change a part's element | `render`, forwarding props and ref |
| US-04 | list parts keyed by index | key by the item's `value` or `id` |
| US-05 | state drawn by an inline style or a generated id | `data-slot` plus the state attribute, or a token |
| US-06 | a change handled in `onClick` or `onKeyDown` | `on<Key>Change`; agent steps call the API and skip the DOM |
| US-07 | a bare `<input>`, `<button>` or `FieldControl` where a part belongs | `Input` inside a `Field`, `Button`; an agent cannot see the bare one |
| US-08 | `data-agent-confirm` on the trigger or the dialog content | on the button that does the act, with a verb the trigger does not use |
| US-09 | contrast judged in jsdom, or behavior learned from `dist/*.js` | a real browser for color; a throwaway probe for behavior |
| US-10 | a second component system, or ui-sdk installed unasked | the project's existing system; ui-sdk only when present or named |

## A bug

Sometimes the fault is not the app. Check it is ours — the docs page says it will not do that, the error comes from inside `@ui-sdk/*`, or the types and the page disagree. Search the issues. Write the minimal reproduction: package and version, framework and version, the smallest page, expected and actual, what you already checked. Show it to the user and ask once. Nothing is filed or commented on without a yes; then work around it so the task still finishes, and name the workaround in the report.

## Done

1. **Typecheck.** If the root `tsconfig.json` has `"files": []` and `references`, `tsc --noEmit` checks nothing: use `tsc -b`, or `-p <app config>`. Svelte runs `svelte-check`, Vue runs `vue-tsc`.
2. **Test** — the keys, the focus return, the agent path. A suite that passes on a broken page does not count.
3. **Read the diff's comments.** Zero, outside the four machine-read kinds; a comment that restates the code is deleted, not shortened.
4. **Report** each command with its exit code, what you could not check, and what the docs or types got wrong.

**Never** — a `role=` div next to an installed package; a root or `internal` import; a bare `<input>` in a path an agent drives; a component or interface without its test; an issue filed without a yes; two component systems in one project.

<!-- source: vercel-labs/ui (Apache-2.0) — @ui-sdk/core's own skill, SKILL.md 65 lines plus 8 references (build-interface 188, create-component 89, agent-ready 137, testing 173, patterns 247, styles 67, web-components 79, report-a-bug 92), distilled not copied; docs at ui-sdk.dev. The repo's four internal contributor skills (write-code, unslop, expert-review, write-docs) are routes: they only apply inside vercel-labs/ui. -->
