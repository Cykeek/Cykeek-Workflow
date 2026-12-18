# GPUI — the native design system

**Index** — The gate · The mental model · The tree · Tokens · The component · Interaction · Lists · Frames · Testing · Benchmarks · Traps · The review · Never. Read the sections the routing row names, not the file.

Read when a Rust project opens a GPUI window. GPUI is the framework; this file is the design system that sits on it — the same roles `references/design/design.md` § System names for the web, each with a mechanism, because a native window has no CSS to fall back on and no stylesheet to inspect afterwards.

Pinned to `gpui` 0.2.2 and Zed's `ui`/`theme` crates as of 2026-11. The API moved once and the training data did not: `Model`/`View` became `Entity<T>`, `ViewContext`/`WindowContext` became `Context<T>` and `Window`. When a name here disagrees with the docs, the docs win and this file is corrected.

## The gate

Three answers, one line each, under the receipt, before the first native screen. A screen without them is a screenshot of a guess.

1. **Which window** — its class (main, panel, modal, popover), its default size, its minimum size, whether it resizes. A window with no stated minimum is a clip waiting for a long word.
2. **Who owns the state** — the entity that outlives the screen, and the one child entity per hot region that redraws alone. Name both before the first `div`.
3. **Which token set** — the density, the appearance pair, and the rem scale the project already uses. A project with no `theme.rs` gets one before it gets a second view.

Not native: a CLI, a TUI, a webview shell. If the "UI" is `println!` or HTML, the row is `references/code/code.md` § Rust or `references/design/design.md`, and this file does not apply.

## The mental model

Hybrid, and the hybrid is the trap. GPUI retains **entities** — state, identity, focus, subscriptions — and rebuilds **elements** every frame: immediate-mode rendering over retained state. An agent that treats `render` as a setup hook, or state as something elements own, produces code that compiles and misbehaves for a week.

| Name | Holds | Where it appears |
| --- | --- | --- |
| `App` | globals, executors, the entity registry, the window list | the `cx` a `RenderOnce` sees |
| `Window` | focus, keyboard dispatch, layout, the animation clock, `defer` | the `window` argument, every time |
| `Context<T>` | the entity being rendered: `new`, `notify`, `observe`, `subscribe`, `listener`, `spawn`, `weak_entity` | `cx`, scoped to `T` |
| `Entity<T>` | a handle to `T`, read or updated through it | a field, never rebuilt |
| `WeakEntity<T>` | a non-owning handle | the only correct capture in a closure that outlives the frame |

Three ways to be an element, in the order to prefer them:

- **`Render` over an `Entity<T>`** — a screen or a region with state, focus, a subscription or a task. `fn render(&mut self, window: &mut Window, cx: &mut Context<Self>) -> impl IntoElement`.
- **`RenderOnce`** — a stateless reusable component. `fn render(self, window: &mut Window, cx: &mut App) -> impl IntoElement`. A component owns nothing, so it stores nothing.
- **`Element`** — only for what `render` cannot express: `request_layout` returns a `LayoutId`, `prepaint` stores what painting needs, `paint` draws. The order is binding: a hitbox registered after the content mask is a hitbox that misses.

A view that is 600 lines of `div` is a view that never chose the first two.

## The tree

```
src/main.rs        Application::new().run(|cx| ...) and nothing else
src/app.rs         the root entity: opens windows, holds globals
src/views/<f>.rs   one entity per screen or panel
src/components/    RenderOnce only — a button, a row, an empty state
src/theme.rs       the tokens: density, rem scale, colour roles, elevation
src/actions.rs     the Action types and their key bindings
tests/             #[gpui::test] beside the module it tests
```

- One screen per file, `src/views/`, named for what the user calls it.
- `src/components/` holds no `Entity` field and no `subscribe`. A component that needs either is a view; move it.
- Shipping it on Windows: the packaging, identity and signing path is `references/windows/windows.md` § Packaging and identity. The UI rules here do not change.
- `theme.rs` before the third view. Tokens invented per-file become four greys that almost match.
- `src/<name>.rs` as the lib root, never `mod.rs` — the Zed house rule, and the one that survives a rename.
- Actions live in one file with their bindings, so the keyboard map is readable in one place and testable without a window.

## Tokens

The design system, with a mechanism for every role. This is the section that makes a native app look deliberate rather than default.

| Role | Mechanism | Value |
| --- | --- | --- |
| Base unit | `rems()` everywhere, never `px()` for size | 1rem = 16px (`BASE_REM_SIZE_IN_PX`), so `ui_scale` moves the whole window |
| Type ramp | `text_size()` from the ramp | 16 large · 14 default · 12 small · 10 xs (1, 0.825, 0.75, 0.625 rem) |
| Density | one global, three values | Compact · Default · Comfortable, and nothing derives spacing from it except the ladder |
| Spacing | the ladder, `Base<n>` | 0, 1, 2, 3, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48 — fourteen steps, each a (compact, default, comfortable) triple |
| Elevation | `ElevationIndex` | surface · editor surface · elevated · modal; shadow on the last two only, alpha per appearance |
| Colour | semantic scale, twelve steps | step 1 is the app background, step 2 the surface; the rest are roles, not shades |
| Appearance | one pair, tested together | light and dark from the same roles; a colour literal is a bug in both |
| Hairline | the only `px` | a 1px border or divider, because 1px is a device fact, not a token |

Two rules keep it a system. **A value that appears twice is a token; a value that appears once is a constant, named for what it is.** And **a role that needs a new step is a role that was not designed yet** — add the role, not a thirteenth colour.

Zed's `ui` crate is the reference implementation and not a dependency: the name `ui` on crates.io is an empty crate. Copy the shape into `theme.rs` — a `Density` enum, a text ramp, a spacing ladder that resolves through density, four elevations, colour roles — and keep the names, because they are what a later reader searches for.

`DESIGN.md` still owns the decisions; this table is how they are spelled in Rust. Map them: section 0 card → the gate answers, 3 colour → the scale, 4 type → the ramp, 5 space → the ladder, 6 elevation → the four levels, 9 density → the global, 11 components → the next section.

## The component

A component ships with its contract or it ships as a one-off. Eight states, each with a mechanism, before the first one is coded:

| State | Mechanism | Check |
| --- | --- | --- |
| default | the base style | contrasts in both appearances |
| hover | `.hover(|s| ...)` | pointer only; nothing depends on it |
| active | `.active(|s| ...)` | the fill changes, the layout does not |
| focus | `.focusable()` + `track_focus` | visible ring, keyboard reachable |
| disabled | a flag, not a colour swap | not focusable, not clickable, still legible |
| loading | a label or spinner in place | no layout shift when it ends |
| empty | a drawn state with the next action | never a blank box |
| error | the cause in the user's words | the retry is on the same surface |

- Anatomy in one line: leading, label, trailing, and what each is for. A component with an optional slot nobody uses loses the slot.
- Sizes come from the ramp and the ladder, never from a number chosen at the call site.
- `on_click`, `on_hover`, `id`, `track_focus`, `key_context` are the whole interaction surface for a leaf; anything more is a view.
- The `ElementId` is part of the contract: stable, unique, derived from the item — not an index, not a counter.
- Keyboard is the floor, not the enhancement: Enter and Space activate, Escape dismisses, Tab reaches it, Shift+Tab leaves it where it came from.

## Interaction

- Store every `FocusHandle` as a field built once with the entity. A handle created inside `render` is a handle that resets focus, caret and animation on the next frame.
- `window.focus(&handle)` moves focus; `track_focus` makes an element the target; `key_context` decides which bindings apply while it has focus.
- Actions are typed and bound once in `actions.rs`; a key handler that matches a `KeyDownEvent` by string is a binding nobody can list.
- Overlays: save the focused handle before opening a `deferred` or `anchored` surface and restore it on close. Focus lost behind a popover is the most reported native bug there is.
- Tab order follows the element tree. If the design needs a different order, the tree is wrong.

## Lists

- Past a few dozen rows, plain children in a scroll container is the bug: layout and paint are O(n) every frame.
- `uniform_list(count, |range, window, cx| ...)` when rows share a height; `list` when they do not. Both virtualize; neither owns the data.
- The item id is the row's identity: `ElementId` from the key, never from the position, or hover and press travel to the wrong row on reorder.
- One `ScrollHandle` per list, isolated from any outer scroll. A nested handle that inherits the outer one scrolls both.
- Build rows from borrowed data. Cloning the vector into `render` is a per-frame allocation that shows up as a stutter at a thousand rows.

## Frames

- **Notify the smallest entity that changed.** A shell that calls `cx.notify()` for a row's hover rebuilds the window for a hover.
- **No retained state in `render`**: no `cx.new`, no `focus_handle`, no `subscribe`, no `observe`. Those belong in the constructor. In `render` they fire every frame.
- **No side effects in `render`**: `window.defer(cx, ...)` for anything that updates another entity, opens a window or touches the platform.
- Animations run through the clock: `Animation::new(Duration)` with `.with_easing(..)` and `.with_max_fps(..)`, applied with `with_animation(id, ..)`. Gate them — visible, active, and off entirely under reduced motion.
- `window.request_animation_frame()` asks for the next frame. Called unconditionally in `render`, it is a spin loop that pegs a core while the window sits idle.
- Spawn the long work on the background executor and hold the `Task`; a dropped `Task` is a cancelled job that reports nothing.

## Testing

`#[gpui::test]` expands to a plain `#[test]`, so `cargo test` and `cargo nextest` run it. It wraps the body in a deterministic scheduler and can run the same test across seeds.

| Need | Use |
| --- | --- |
| app and window context | `&mut TestAppContext` |
| a seeded RNG | `StdRng` — seeded from the test seed |
| async work | `BackgroundExecutor`, dispatched by the same scheduler |
| one failure reproduced | `SEED=<n>`; a sweep without editing: `ITERATIONS=<n>` |
| pending work in the scheduler | `PENDING_TRACES=1`, then read the trace |
| a platform-free run | `ZED_HEADLESS=1` |

- `run_until_parked()` drives the executor; a `window.defer` queued in one `cx.update_window` needs the next one to run — that gap is the usual "my effect never fired".
- Assert on the model, then on the render: entity state, then what the window produced. A test that only reads state does not prove the screen.
- The official `gpui-test` skill, if installed, is the depth on seeds and parking failures. It is not a dependency; this table is the contract.

## Benchmarks

- The question is responsiveness, not throughput: input latency, dropped frames, a hang. Work that finishes fast while blocking frames is still regressed.
- `#[gpui::bench]` with a `BenchAppContext`, on the production path — the same event, queue, background preparation and foreground application a user triggers.
- Report frames and their distribution, not one average. A mean hides the hitch the user sees.
- Keep a `bench-support` feature separate from `test-support`, and prove the first pulls in nothing from the second.
- The official `gpui-bench` skill, if installed, is the depth on fixtures and frame data.

## Traps

Twelve that compile. Each has a name because a review has to cite one.

| ID | Trap | Fix |
| --- | --- | --- |
| `GPUI-01` | updating an entity that is already updating, through `observe` or `subscribe` | `window.defer` the second update |
| `GPUI-02` | mutating another entity inside `render` | move it to a handler or `defer` |
| `GPUI-03` | `cx.new` or `focus_handle` inside `render` | construct once, store on the entity |
| `GPUI-04` | a closure capturing a strong `Entity<Self>` | `cx.weak_entity()` or `cx.listener(..)` |
| `GPUI-05` | dropping a `Subscription` or a `Task` handle | keep both as fields; dropping cancels |
| `GPUI-06` | `cx.notify()` on the shell for a local change | notify the child entity |
| `GPUI-07` | `cx.notify()` when nothing changed | compare first; a no-op notify is a rebuild |
| `GPUI-08` | `request_animation_frame` every frame | request from the animation, once, while it runs |
| `GPUI-09` | decoding an SVG or an image per frame | cache an `Arc<Image>` on the entity |
| `GPUI-10` | a thousand rows as plain children | `uniform_list` or `list` |
| `GPUI-11` | `ElementId` from an index | an id from the item's key |
| `GPUI-12` | a flex child that refuses to shrink, and truncates nothing | an explicit zero minimum on that child |

## The review

A native design review adds six checks to `references/cykeek/references/review.md` § Design review, and none replaces it:

1. Both appearances captured, at the same stop, from the theme switch rather than a hardcoded colour.
2. Keyboard only — Tab reaches every control, focus is visible on each, Escape leaves a modal and returns focus.
3. All eight states drawn for one component, in a file or a demo window, not described.
4. The density switch: compact does not clip a label, comfortable does not double a gap.
5. The window sizes it ships in, captured: the default size and the minimum. Nothing truncates, no horizontal scroll appears, the resize grip still lands.
6. No raw pixel in a size, a gap or a font; hairlines excepted. A `px(12.)` in a view is a token that escaped.

## Never

- Start a view before `theme.rs` exists, or add a colour literal to settle an argument.
- Build a screen from a React or web mental model: there is no cascade, no `useEffect`, no hydration — there is an entity, a frame and a notify.
- Call `cargo add ui`. The crate name on crates.io is an empty placeholder; copy the token shape instead.
- Leave `request_animation_frame` unconditional, or a `notify` unconditional, and call it polish.
- Hide a panic behind `unwrap()` in a view. The window is the one place an error has to become a message.
- Call a screen verified because it compiled. The build proves the code runs; the window proves what it looks like.

<!-- source: zed-industries/zed .agents/skills/gpui-test and .agents/skills/gpui-bench · crates/gpui (view.rs, element.rs, app/context.rs, elements/{div,uniform_list,animation}.rs) · crates/ui/src/styles/{spacing,typography,elevation,units}.rs · crates/theme/src/{scale,ui_density}.rs · docs.rs/gpui 0.2.2 · gpui.rs · zed-industries/gpui#2 failure modes (2026-11) -->
