# Windows

**Index** — The gate · The loop · The toolchain · Build recovery · The app shape · Design in XAML · Packaging and identity · Signing · Frameworks · Launch verification and testing · Performance · Debugging · Traps · The review · Never. Read the sections the routing row names, not the file.

## The gate

Three answers, one line each, before the first XAML file.

1. **Is this Windows?** A marker in the project — a `.sln`, a `.csproj` on `net8.0-windows` or later, `Package.appxmanifest`, `.vcxproj`, `.wapproj`, `winapp.yaml` — or the user asking for one. Neither: back to `references/code/code.md`.
2. **Which surface?** WinUI 3 with the Windows App SDK is the native path. WPF and WinForms are legacy (§ Frameworks). A console or service takes packaging only. A driver is a § Debugging customer, not a UI one. A non-.NET shell — Electron, Tauri, Flutter, Rust, MAUI, C++ — takes the same packaging and signing.
3. **Which identity?** Packaged by default for Store-like product work and a Visual Studio F5 loop. Unpackaged by default when the user wants a repeatable CLI build-and-run, or a `.exe` after every change. State the model once; the two paths do not coexist in one workflow.

| Marker | Surface | Identity default |
| --- | --- | --- |
| `.csproj` on `net*-windows` with `App.xaml` | WinUI 3 | packaged |
| `.csproj` with XAML and no Windows App SDK | WPF/WinForms | unpackaged |
| `Package.appxmanifest`, `winapp.yaml`, `.wapproj` | MSIX over any app | packaged |
| `package.json` + Electron, `Cargo.toml` + Tauri | non-.NET shell | packaged through `winapp` |

A session that opens XAML before answering these three is guessing at the surface.

## The loop

Audit → scaffold → build → launch → verify → ship. Three checks, independent: **environment readiness**, the **packaging model**, and **startup**. A build proves none of the others, and a spawned process proves nothing at all.

- Audit before scaffolding. An unknown machine is the most common way a Windows session burns an hour.
- Scaffold from the template, never from a remembered file list.
- Build the `.csproj`, not the folder.
- Launch the way the chosen model launches, then prove the window (§ Launch verification and testing).
- Ship only when the signature verifies and the installed package runs.

## The toolchain

Floors, and the command that proves each.

| Component | Floor | Check |
| --- | --- | --- |
| .NET SDK | 8.0.100 | `dotnet --list-sdks` |
| WinApp CLI | 0.7.0 | `winget install --id Microsoft.WinAppCli`, then `winapp --version` |
| WinUI template | shipped with the SDK | `dotnet new list winui` |
| Visual Studio workload | Managed Desktop, Universal, Windows App SDK C# | the installer's component list |
| Developer Mode | on | `HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\AppModelUnlock\AllowDevelopmentWithoutDevLicense` = 1 |
| Windows Sandbox | tests only, Pro, Enterprise or Education | the optional feature list |

Write the audit in four buckets: **present** · **missing** · **uncertain** · **recommended optional**. Uncertain is a real answer and is not present. Install only what is missing, ask before anything that raises UAC, and never restart a machine to make an audit pass.

The audit is a receipt: the versions go in one line, and the next session compares against them instead of re-deriving them.

## Build recovery

Two failures look like code and are not.

- `MSB3073`, or `XamlCompiler.exe` exiting non-zero: diff the project against a fresh `dotnet new winui -o <Name>` scaffold built for the same packaging model. The difference is the cause; a new baseline file is not a fix.
- A restored clone with no `.winapp/` folder: `winapp restore`, then `winapp update` when the SDKs need to move.
- `dotnet new winui` refuses: the template is absent — back to § The toolchain, and never hand-write `App.xaml`.

Template options are few: `-f net10.0|net9.0|net8.0`, `-un`, `-mvvm`, `-cpm`, `-slnx`. Do not invent a flag; an unsupported one is a fabricated API with a build error attached.

## The app shape

- `App.xaml` and `App.xaml.cs` own process start, the Windows App SDK bootstrap and the main window.
- `MainWindow` hosts a `Frame`; the shell is a `NavigationView` once there are more than two destinations.
- Pages are views, view models hold state, resources hold style. A page that talks to the network is a page that gets rewritten.
- Services and DI compose in `App`: one place, named once. One project until a second one answers a question the first cannot.
- Lifecycle, notifications and deployment need package identity. An unpackaged app that asks for them fails with `E_ACCESSDENIED`, not with a message about identity.
- Before citing a WinRT or WinUI member, prove it exists: `winapp find-api <name>`, `winapp find-api members <type>`. The Windows App SDK moves; a member recalled from memory is a member that may not be there.

## Design in XAML

Read `references/design/design.md` § System for design decisions and § Window for desktop scale/title-bar policy; this section owns Windows mechanics.

| Decision | In WinUI 3 |
| --- | --- |
| One system, theme-aware | `ThemeResource` and the system brushes, never a literal hex; light and dark both ship |
| Stock before custom | a built-in control, composed, templated or restyled, before a custom control; CommunityToolkit before a bespoke surface system |
| A command surface | `CommandBar` with primary and secondary commands, before a `Grid` of buttons |
| Grouped content | `NavigationView`, a `ListView` with a `DataTemplate`, an `ItemsRepeater` for large or virtualized sets |
| Elevation | `ThemeShadow` on a card in a layer that supports it; a second border to imply elevation is the double-card failure |
| Material | Mica on the window backdrop where supported, acrylic on flyouts and transient surfaces, never acrylic over an opaque layer |
| Responsiveness | `VisualStateManager` states at the shell and the page — wide, medium, narrow; the page reflows, the window does not squeeze the content |
| Motion | theme transitions and connected animation for continuity; a duration from `references/motion/motion.md` § Curves, not a number invented in XAML |
| Keyboard and focus | tab order explicit, focus visuals never removed, `AccessKey` and accelerators on the primary commands |
| Screen readers | `AutomationProperties.Name` on everything interactive; an unlabelled `Image` is invisible to Narrator |
| Localization | every string a resource; the layout survives a forty percent longer translation |
| Text | the type ramp in `references/design/design.md`; a hard-coded `FontFamily` is a theme bug |

- **App scale is not Windows DPI.** `references/design/design.md` § Window requires default 100% app zoom and a Settings > Display selector (100%, 125%, 150%, 200%; persisted choice/reset to 100%) — project policy, not a Microsoft mandate. Reuse existing settings and the installed toolkit's supported zoom/layout mechanism; 100% means multiplier 1.0 atop native DPI, not forced 96 DPI. Preserve accessibility text scaling, labelled keyboard access, visible focus and usable hit targets.
- **Preserve native DPI handling.** Use toolkit-supported DPI awareness, preferring per-monitor V2 (PMv2) when supported; let the toolkit handle DPI changes rather than applying its scale again. Never disable awareness, apply inverse-DPI sizing, double-apply OS scaling or mutate Windows display settings.
- **Stock title bar first, draggable from the first runnable build.** Custom chrome wires empty title-bar space to the toolkit/OS native drag and hit-test mechanism, excluding caption buttons and embedded controls; retain native caption actions, resizing and keyboard window movement where supported. Calculate regions after initial layout; recalculate after layout/size, app-scale or DPI changes have settled, converting measured logical bounds to native coordinates exactly once. Never replace native dragging with a pointer-driven window-position loop.

### The landmines

1. `x:Bind` compiles to a one-time binding. `Mode=TwoWay` is explicit, and a `TextBox` needs `UpdateSourceTrigger=PropertyChanged` to commit per keystroke.
2. `Converter={x:Null}` crashes at runtime, not at build. Omit the property instead.
3. An attached property set from C# uses its static setter, not the CLR property.
4. Acrylic and `ThemeShadow` render only on the surfaces that support them; elsewhere they silently do nothing.
5. A `Grid` row set to `Auto` that holds a list measures it to its content — use `*` and let the list scroll.
6. A window sized in device-independent pixels is a different size per DPI. Verify available OS DPI scales at 100, 150 and 200 percent, independently of app zoom (§ Launch verification and testing).
7. An `x:Bind` to a static function is cheaper and clearer than an `IValueConverter` for formatting.
8. Two elements owning the scroll of one gesture — a `ScrollViewer` inside a `ScrollViewer` — produce a wheel that does nothing half the time.

## Packaging and identity

`winapp package <build-output>` produces the MSIX. In project mode it defaults to Release, can publish and package in one step, and emits a `.msixbundle` per architecture.

| Need | Command |
| --- | --- |
| Windows files added to an existing project | `winapp init` |
| a manifest only | `winapp manifest generate` |
| new icons | `winapp manifest update-assets ./logo.png` |
| a restored clone | `winapp restore`, then `winapp update` |
| identity for a build-output executable | `winapp run <build-output>` |
| identity for an executable outside it | `winapp create-debug-identity <exe>` |
| package and sign in one step | `winapp package <build-output> --cert ./devcert.pfx` |

- Self-contained is not single-file: `PublishSingleFile` and self-contained are different switches with different failures.
- Two packaged worktrees collide over one identity. Give each its own, or package one at a time.
- The Store takes the same manifest and a certificate it trusts; it does not take a development certificate.
- An installed package must be trusted to launch at all — an untrusted signature fails before the first line of the app runs.
- `Identity Version` in the manifest is four parts, the last fixed at 0, and may only rise — it is the package version, not the product's semver, which travels in `InformationalVersion` (`references/code/code.md` § Versioning).

## Signing

- The certificate's publisher must equal `Publisher` in `Package.appxmanifest` exactly. Most X.500 names work as `CN=…` or `OU=…, O=…, C=…`; a multi-valued RDN (`CN=A+OU=B`) and a backslash cannot be represented, and produce a package that will not install.
- `winapp cert generate` makes a self-signed certificate for local testing only, and its default PFX password is `password` — publicly known. Never ship a certificate still on that password, and never commit a `.pfx`.
- `winapp cert install` trusts the certificate and raises UAC. That prompt is the only reason the flow needs admin.
- Production signs with a CA certificate or Azure Trusted Signing, and the publisher still matches.
- Verify before installing: the chain, the publisher, the hash. A signed package that fails at install is a publisher mismatch or an untrusted chain, in that order.

## Frameworks

Windows packaging is not .NET-only. Same manifest, same signing, a different build output.

| Framework | Install | Output, identity path |
| --- | --- | --- |
| Electron | `npm install --save-dev @microsoft/winappcli` — the npm package, not the standalone CLI | `npx winapp node …`, `.winapp/bindings/` for the SDK from JavaScript |
| WPF, WinForms, console | `winget install Microsoft.WinAppCli` | `bin/<config>/<tfm>/`, then `winapp run <dir>` |
| .NET MAUI | `winget install Microsoft.WinAppCli` | the per-TFM publish output |
| C++, CMake or MSBuild | `winget install Microsoft.WinAppCli` | the build tree, then `winapp run` |
| Rust | `winget install Microsoft.WinAppCli` | `target/release/`, then `winapp run` |
| Flutter | `winget install Microsoft.WinAppCli` | `build/windows/x64/runner/Release/` |
| Tauri | `winget install Microsoft.WinAppCli` | `src-tauri/target/release/` |

A WPF or WinForms app moves to WinUI 3 only on purpose: shell, navigation and resources are rewritten, and a page-by-page port keeps two toolkits alive in one binary. That is a plan with rows, not a refactor.

## Launch verification and testing

A process that exits zero is not a launch. All four hold before it counts:

1. a top-level window exists and responds;
2. the title is the expected one;
3. the event log holds no unhandled exception for the session;
4. the window renders at the DPI and theme the review uses.

From the first runnable build, also prove `references/design/design.md` § Window in a real window:

- Fresh test profile: launch at 100% app scale; select every offered scale, inspect text/layout/hit targets, relaunch to prove persistence, then reset to 100%. Record app scale separately from OS DPI in the window card; refresh it on either change.
- Drag empty title-bar space using native input; verify caption and embedded controls before and after app scaling, resize, maximize and restore. A drawn strip, screenshot, compilation or headless render proves no native drag/DPI interaction; absent native input is UNVERIFIED.
- Keep app scale at 100% for available OS DPI modes (100%, 150%, 200%) and a mixed-DPI monitor move where available. Never alter the user's Windows display settings for proof; use an authorized test environment. Missing modes, monitors or interactive desktop are individually UNVERIFIED.

Then leave the verified instance running, so the user sees exactly what was proven.

- Launch through the path the model has. Unpackaged runs from `dotnet run` or the built executable; packaged deploys and registers, through F5 or `winapp run`. A packaged app started by its loose `.exe` path is not the packaged launch.
- `winapp ui list-windows`, `winapp ui search` and `winapp ui invoke` drive an installed app; `winapp devtools` inspects it. This is how a capture becomes evidence instead of a claim.
- Windows Sandbox runs a test isolated — launch, inspect, act, verify, clean up — and exists only on Pro, Enterprise and Education. On Home, say so and test in a clean profile.
- CI proves the build, the tests and the package. It cannot prove the window: a hosted runner has no interactive desktop, so a UI assertion there is UNVERIFIED, never PASS.
- A Windows visual target takes `SKILL.md` § Visual tests with the DPI scale in the viewport column.

## Performance

- Startup costs are the bootstrap, the resource dictionary size and eager page construction. Measure the first launch after a reboot, not the second.
- The UI thread: work over sixteen milliseconds in a handler is a dropped frame; a synchronous service call is a stall the user feels.
- Lists virtualize through `ItemsRepeater` or a virtualizing `ListView`. A `StackPanel` of five hundred rows is a two-second layout.
- Native AOT trims startup and blocks reflection-heavy libraries. Measure the published binary, not the debug one.
- Assets and unused framework references dominate package size. Measure the `.msixbundle`, not the build folder.
- A debug-trust launch is slower than a normal one and is not a performance measurement.

## Debugging

A Windows crash, hang or bugcheck is a dump problem before it is a code problem. The ladder, in order:

1. **The dump type and architecture** — kernel or user, x64 or arm64, full or minidump. A minidump with no heap answers no heap question.
2. **The build and the symbols** — version, commit, and a symbol path that resolves. Unresolved symbols make every later step a guess.
3. **The faulting frame** — `!analyze -v` for a bugcheck, `.ecxr` then `k` for a user dump, `!analyze -hang` for a hang.
4. **The owning component** — which module, which thread, which lock or IRP.
5. **The reproduction** — the smallest sequence that reaches the same frame.

Normalize before hypothesizing: kernel or user, x64 or arm64, first-chance or second-chance, complete or trimmed. A pattern match routes the investigation; it does not prove the cause.

Five phases, one line each, before any fix: **OBSERVE** what the dump shows · **NORMALIZE** the four facts above · **HYPOTHESIZE** one mechanism, stated so it can fail · **TEST** with the command that would refute it · **REPORT** the cause with its confidence and what is still unknown.

| Symptom | First move | Skill, if installed |
| --- | --- | --- |
| A bugcheck `0x…` | `!analyze -v`, then the parameters' meanings | `windbg-kernel-bugcheck-triage` |
| An IRP stuck, a driver hang | `!irp`, the device stack, pending IRPs per thread | `windbg-kernel-irp-lifecycle-triage` |
| A deadlock or lock wait | the lock and wait-chain commands, then every thread's wait reason | `windbg-kernel-lock-deadlock-triage` |
| A Driver Verifier finding | the verifier's bugcheck and the rule behind it | `windbg-kernel-verifier-triage` |
| An unhandled user exception | `.ecxr`, `k`, the exception record | `windbg-user-exception-triage` |
| Heap corruption | `!heap -s`, `!heap -flt s`, page heap enabled on a repro | `windbg-user-heap-corruption-investigation` |
| A mutex held across `co_await` | the async stack, then the thread holding the mutex | `windbg-user-mutex-held-across-co-await` |
| Intermittent, not reproducible | Time Travel Debugging: record, replay, step backwards | `windbg-user-ttd-reverse-debugging-triage` |
| Out of memory, commit limit | `!vm`, the commit charge, the largest allocation | `windbg-user-virtual-memory-exhaustion` |
| A hang with no bugcheck | the wait chain: who holds what, which thread waits on which | `windbg-user-wait-chain-analysis` |

A dump is read, not interpreted: cite the module, the offset and the frame. A report that says "likely a race" without a stack will be wrong twice.

## Traps

| ID | Trap | Fix |
| --- | --- | --- |
| WIN-01 | a bootstrap run before the audit | audit first, install only what is missing |
| WIN-02 | a template flag recalled from memory | `dotnet new winui --help`, then only what it lists |
| WIN-03 | packaged and unpackaged paths mixed in one workflow | state the model once, launch the way it launches |
| WIN-04 | a publisher copied from another certificate | generate with `--manifest`, or copy the manifest's string exactly |
| WIN-05 | an identity-requiring API called unpackaged | identity first; `E_ACCESSDENIED` is the symptom |
| WIN-06 | `dotnet build` called a launch | a window that responds, or it did not launch |
| WIN-07 | custom chrome where a `CommandBar` belongs | stock surface first, custom only for a named reason |
| WIN-08 | a literal hex where a `ThemeResource` belongs | theme-aware resource, both appearances checked |
| WIN-09 | a `ScrollViewer` inside a `ScrollViewer` | one scroll owner per gesture |
| WIN-10 | a path past 260 characters breaking the build | enable long paths or shorten the tree |
| WIN-11 | a development certificate, or its default password, shipped | dev certificates stay local; production signs with a CA |
| WIN-12 | a fix proposed before the dump's kind, symbols and build are named | ladder first, cause second |

## The review

- Both appearances, at available OS DPI scales 100%, 150% and 200% with app zoom held at 100%, and at a narrow window; test app-scale choices separately (§ Launch verification and testing).
- High contrast: the system colours, and no custom brush that ignores them.
- Keyboard only: every action reachable, focus visible, tab order matching the reading order.
- The longest translation, and the right-to-left layout where the product ships one.
- The installed package: identity granted, signature trusted, the Start-menu entry launches.
- The review reads the build that shipped, not the debug build that was verified.

## Never

- Open XAML before the gate's three answers.
- Install anything before the audit calls it missing.
- Treat `dotnet build` as a launch, or a spawned PID as a window.
- Ship a package signed by a certificate whose publisher differs from the manifest.
- Commit a `.pfx`, or a password that came with one.
- Offer a fix before the dump's kind, symbols and build are named.
- Assume a Windows skill is installed. The mechanism is here.

<!-- source: microsoft/win-dev-skills (MIT) — windbg-diagnostic-method and its ten triage skills · microsoft/winappCli (MIT) — the winapp plugin's 14 skills and the winui plugin's 7 · openai/skills .curated/winui-app (Apache-2.0, 16 references) · Microsoft Learn: WinUI 3, Windows App SDK, MSIX, WinDbg; DPI/title-bar mechanics fetched 2026-12-09: https://learn.microsoft.com/en-us/windows/win32/hidpi/high-dpi-desktop-application-development-on-windows · https://learn.microsoft.com/en-us/windows/apps/develop/title-bar · https://learn.microsoft.com/en-us/windows/win32/dwm/customframe · user desktop scale/first-build drag policy: references/design/design.md § Window -->
