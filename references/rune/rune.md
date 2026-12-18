# Rune

**Index** — The gate · Mental model · Project and revision · State and view · Layout and tokens · Motion · Input and windows · Accessibility · Performance · Headless proof · Platform delivery · Traps · The review · Never. Read the sections the routing row names, not the file.

Read when a Rust project draws its own interface with Rune ([anomalyco/rune](https://github.com/anomalyco/rune)) rather than with GPUI or a platform toolkit. Rune is its own framework — its own renderer, text, layout and springs — and `references/gpui/gpui.md` is a different framework: no API, token or trap travels between them. Rune is pre-release, so the project's pinned rev is the authority for every name below, and this file is corrected against it, never the reverse.

## The gate

Three answers, one line each, under the receipt, before the first Rune screen. A screen without them is a screenshot of a guess.

1. **Which rev** — the commit pinned in `Cargo.toml` and in every `[patch.crates-io]` entry, or, in an existing app, the one `Cargo.lock` resolves.
2. **Which stack** — core `rune`, or `rune-kit` for standard controls. An existing dependency already answered; a new app is asked, never assigned.
3. **Which proof** — the headless renders, tree and scripted flow the change will produce, the `Runtime` test, and the native behaviour that needs a real window.

## Mental model

- **The view is a function of state.** `fn view(&S, &mut Cx<S>) -> El` builds targets and does nothing else: no I/O, no blocking, no clock it was not given, no `El` or handler stored in state.
- **One frame:** input arrives and queued handlers run with `&mut S` (and a `Tx` when they ask); `poll(&mut S, clock, &mut Tx) -> bool` runs before every frame; if state changed, the view re-runs, Rune diffs the keyed tree, lays it out with Taffy and retargets each property's spring; the renderer draws the animated values.
- **Hover and press retarget tracks; they never re-run the view.** Motion, focus rings, scroll offsets and presence are Rune's; data, identity and modes are the app's.
- **An idle window draws nothing.** `poll` returns true only when visible state changed; a poll that always returns true is a busy loop wearing a frame's clothes.

## Project and revision

Rune is pre-release and consumed as a git dependency of the `dev` branch. The manifest at the pinned rev is the source; the shape is:

```toml
[dependencies]
rune = { git = "https://github.com/anomalyco/rune", rev = "<sha>" }
rune-kit = { git = "https://github.com/anomalyco/rune", rev = "<sha>" }  # only when chosen
```

- **One rev everywhere.** The dependency and every `[patch.crates-io]` entry name the same commit. Never `branch = "dev"`, never a bare git dependency: `cargo update` moves the lock and the patch table drifts out of step.
- **A new app takes the newest `dev` commit** and records the SHA and its date; **an existing app keeps its rev** unless the task is the upgrade. `Cargo.lock` (`source = "git+…?rev=…#<sha>"`) is the truth for what actually built.
- **The patch table is Rune's, not yours.** Read Rune's root `Cargo.toml` at the pinned rev and copy every entry; the list changes between revs, so a table from memory or from another project is wrong even when it compiles.
- **The toolchain comes from Rune's `rust-toolchain.toml`** at that rev, or newer. Pin the app's edition and MSRV as `references/code/code.md` § Rust requires.
- **rune-kit is asked for, not assumed.** An app that depends on it has chosen; an app with hand-built controls has chosen the other way; neither is migrated unasked. It is a components layer over core `rune`, not a second framework.
- **The CLI is optional:** `rune new`, `rune dev`, `rune check`, `rune doctor`, configured through `rune.toml` or `[package.metadata.rune.dev]`. An absent CLI changes nothing; the pinned rev's reference app and checkers are the depth.

## State and view

- **`AppSpec` is the app.** `rune::run(AppSpec { … })` carries the window and the view, `scenes`, `setup`, `poll`, `on_key` and `min_size`; read the pinned rev for the full field list instead of extending it from memory. `AppSpec::new(title, size, init, view)` covers the simple start.
- **Scenes are how headless reaches a state.** Give every state worth seeing one: empty, typical, many, long text, error, open overlay. A state reachable only by three clicks is a state the render cannot show.
- **Handlers sit on the element** that owns the interaction (`on_press`, kit `on_toggle`, `on_edit`, `on_submit`); `AppSpec::on_key` routes window shortcuts, matched with `Chord` or `Key::Command(c)`, never raw modifier flags that differ by platform.
- **Slow work is off the UI thread:** `setup`'s `Waker`, `App::on_ready`, `AppHandle::update`, `Latest` or `rune::task`. Fence stale answers; a late result that overwrites newer state is the bug.
- **Modes are state machines** (`rune::machine`); timers go through the transaction, never a counter in `poll`.
- **Keys are identity.** Key everything that persists, moves, animates, is scrolled to or is tested from a domain id (`task-{id}`), never an index that shifts. Keys are one namespace; reach app elements inside kit components by path (`task-3/check`).

## Layout and tokens

- **Tokens before literals:** `tok` for framework roles, the kit's theme when rune-kit is chosen. A raw value survives only with a reason.
- **Bounded scroll viewports** and `row`/`col` layout; long content is `virtual_rows`, not a thousand children.
- **The design decisions are `references/design/design.md`'s.** This file only says how Rune spells them, and `DESIGN.md` still owns the card, the states and the review.
- **Resources are declared.** A font or family the app did not add to `AppSpec` is not a font the app has.

## Motion

- **Declare, never step.** Targets plus springs and transitions (`.motion(..)`, `tok::motion`), never timers, wake loops or per-frame state. Rune's spring keeps position and velocity across interruption; a hand-rolled tween does not.
- **Nothing animates on the first frame.** Land launch state with `tx.instant()`; a change that must not animate is settled in one transaction, and colour changes take their own spring.
- **Reduce Motion is honoured by the runtime:** spatial travel is replaced with a reduced fade. Keep it that way, and test the branch.
- **Per-frame values are not state:** `Live<T>`/`LiveText` for meters, cursors and camera, never a `poll` mutation.
- **Prove motion with the motion gate and a `Runtime` test** that samples travel, not with one screenshot.

## Input and windows

- Focus order follows the tree, the focus ring is visible, and every icon-only control has a label.
- Text fields, IME, clipboard, menus, dialogs and file pickers are platform behaviour: verify in a real window or report UNVERIFIED.
- Windows, overlays, panels, trays, chrome and materials are Rune's; drag and drop, cross-window focus and display scaling are launched before claimed.

## Accessibility

- Accessible by construction: roles, labels, checked/expanded/disabled states, focus order and a keyboard path for every action.
- Verify in the `--tree` accessibility output or `Runtime::accessibility_json`, and trigger assistive actions in a test. A label nobody can read is the same bug as no label.

## Performance

- **Zero work at rest:** `poll` true only on visible change; looping animations pause when hidden; a repeating timer that finds nothing is deleted.
- **No file I/O or blocking on the UI thread** in a frame, an input handler or an animation; move it to a task and wake through the `Waker`.
- **Bound every cache** in entries and bytes, decoded pixels included; `memo(id, version, ..)` for rows that rarely change, a raster cache only for settled subtrees.
- **Measure before optimizing:** headless runs print per-frame CPU time, instance counts and layout nodes; a profile copied from Rune's root `Cargo.toml` is the release baseline.

## Headless proof

Debug builds always expose the headless flags; release builds need the `tooling` feature. `--snap` renders with the real renderer and layout engine and needs no display server.

```sh
$APP --list-scenes
$APP --snap out/<scene>-light.png --scene <scene> --theme light --scale 2
$APP --snap out/<scene>-dark.png  --scene <scene> --theme dark  --scale 2
$APP --tree out/tree.json
$APP --script scripts/<flow>.json --snap out/<flow>.png --at mark:end --scale 2
```

- **Read the PNG back as an image** before judging it; a render nobody looked at proves nothing. Light and dark, every scene the change affects.
- **A `Runtime` test asserts behaviour:** `App::headless_runtime`, state after input, accessibility actions, and the rendered state sampled across frames.
- **Headless proves the view, not the platform.** Native text input and IME, menus, file dialogs, drag and drop, focus across windows, materials, display scaling and platform chrome need a real launch; without one the claim is UNVERIFIED.
- **A compile is not evidence that a view works.**

## Platform delivery

- **macOS:** `cargo run` gives a bare binary with no bundle, icon or URL schemes. Development and distribution go through the bundle; `rune_mac::launch()` runs first in `main`, `Info.plist` declares URL types, and the GPU is prewarmed there rather than assumed.
- **Windows:** `rune::single_instance("com.example.myapp")` first in `main`; URL schemes register at install. MSVC needs the C++ build tools, GNU needs MinGW-w64's binutils on `PATH`. Packaging, signing and identity are `references/windows/windows.md`'s.
- **Linux:** the window libraries (`libxkbcommon`, Wayland and X11), a Vulkan driver or the CPU fallback, and the `dbus` feature for the portal, tray and dark-mode detection. Wayland destroys a closed window, so `open` recreates it.
- **Web, iOS and Android:** Rune targets them, but their delivery is read from the pinned rev's guide, never inferred from the desktop answer.
- **Startup:** keep `init`, the first view and the first frame cheap, and start slow work after the first frame.

## Traps

Twelve that survive a compile. Each has an ID because a review cites one.

| ID | Trap | Fix |
| --- | --- | --- |
| `RN-01` | `branch = "dev"` or a bare git dependency | pin the rev in the manifest and every patch entry |
| `RN-02` | a patch table from memory or another project | read Rune's `Cargo.toml` at the pinned rev |
| `RN-03` | `poll` returns true every frame | true only when visible state changed |
| `RN-04` | I/O, a lock or a blocking call on the UI thread | a task, the `Waker`, `Latest` or `rune::task` |
| `RN-05` | animation stepped from timers or per-frame state | springs and transitions |
| `RN-06` | an `El` or a handler stored in state | the view builds it; state holds data |
| `RN-07` | index keys in a list | keys from domain ids |
| `RN-08` | a long list as plain children | `virtual_rows` |
| `RN-09` | a per-frame value written into state | `Live<T>`/`LiveText` |
| `RN-10` | an unbounded raster cache | bound entries and bytes |
| `RN-11` | a compile or one screenshot called proof | a render read back, the tree, a script, a `Runtime` test |
| `RN-12` | a native-only behaviour claimed from headless | launch the real window, or UNVERIFIED |

## The review

A Rune review adds these to `references/cykeek/references/review.md` § Design review, and none replaces it:

1. The rev: one commit in the manifest and every patch entry, matching `Cargo.lock`.
2. The stack: an existing choice honoured; a new one asked, never migrated.
3. The view: a function of state, with no I/O in the view, `poll` or a handler.
4. Zero work at rest: `poll` true only on visible change, no looping timer.
5. Headless: light and dark renders for every affected scene, each read back; the tree inspected; a scripted flow; a `Runtime` test.
6. Native-only behaviour launched and checked, or explicitly UNVERIFIED.
7. No GPUI API, token or trap cited as Rune's; `references/gpui/gpui.md` is never opened as a Rune contract.

## Never

- `branch = "dev"`, a bare git dependency, or a patch table from memory.
- Adopt or migrate rune-kit without asking.
- Perform I/O, block, or store an `El` or a handler in the view.
- Step an animation from a timer, or return true from `poll` every frame.
- Key a list by index, or render a thousand rows without virtualization.
- Call a view verified because it compiled, or a native behaviour verified because it rendered headlessly.
- Apply a GPUI API or token to Rune.

<!-- source: lassejlv/skills build-rune-apps at 348933e (no licence declared; decisions distilled, no text, scripts or assets copied) · anomalyco/rune (MIT, Copyright (c) 2026 Anomaly) README, crates/rune/README and Cargo.toml at 6afa58c, read 2026-12-08 · Rune is pre-release: every API claim is checked against the project's pinned rev -->
