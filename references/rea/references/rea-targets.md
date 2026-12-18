# REA target routing

**Index** — Scope and gate · Resolve the target · Route by artifact · Preserve identity · Static and runtime boundaries · Format limits · Proof.

## Scope and gate

Use REA only when the claim depends on a shipped artifact, decompilation, requested runtime evidence, or a comparison with behavior not established by complete source. A complete source repository uses ordinary repository tools; do not run REA readiness or provider commands for it.

Cykeek's authorization gate applies first: inspect only software or artifacts the user owns or has authorized for lawful examination. If authorization is unclear, stop and ask; refuse unauthorized or unlawful targets. REA analysis is not permission to broaden a live target, execute, attach to, mutate, publish, or bypass controls.

No setup or tool installation belongs in routing. Use the connected server's advertised tools and schemas. An unavailable provider is `UNVERIFIED`; continue supported static or inventory work, name the missing evidence, and never substitute another target.

## Resolve the target

1. Name the human-readable app or artifact, absolute path or selected endpoint, requested question, and whether the question is static, runtime, or comparative.
2. Bind one clear artifact. Preserve its path, kind, version/build, and SHA-256 or other returned digest. A nearby fixture, saved report, or path mentioned in unrelated evidence does not select the target.
3. If the user says only “my app”, ask which app. If several installed artifacts match, ask which one unless one clear artifact can be resolved from the request.
4. Resolve archive members and source selections explicitly. A package path is not its extracted companion; a member path is not every file with that name.
5. Before a runtime action, state target, input, expected result, failure signal, stopping condition, and declared side effects. Keep the action within those fields.

## Route by artifact

| Target supplied | First route | Scope and boundary |
| --- | --- | --- |
| Apple app bundle, resources only | `open_bundle_resources`; then the advertised plist, interface-builder, asset-catalog, or keyed-archive reader | Resource-only route; does not resolve or start `CFBundleExecutable`. Preserve `resource_root`, per-resource hashes when returned, and null executable identity. |
| Native executable, library, Mach-O, ELF, PE, analysis database | `open_binary`; then the advertised native analysis tool | Static code, metadata, strings, exports, decompilation, and selected relationships. Use a matching native runtime workflow only for requested execution evidence. An existing IDB/I64 is accepted only by the supported IDA profile; REA analyzes a private copy. |
| Headerless native image | `open_binary` with `format: "raw-binary"`, explicit `architecture`, and `entry_point`; then a provider that advertises this format | Caller-specified mapping only; file offset zero maps to `entry_point`. Provider/architecture support varies; unsupported combinations stay UNVERIFIED, never infer the header or address. |
| Managed PE/CLI assembly | `inspect_managed_artifact` | Managed metadata, members, and decompilation. Do not treat managed declarations as runtime behavior. .NET NativeAOT is native analysis first; optional metadata recovery must match the native artifact and host/layout boundary. |
| ASAR, extracted JavaScript tree, Electron bundle | `analyze_javascript_application` | Analyze the supplied package/tree. For ASAR, inventory with `open_binary` plus `inspect_artifact` first, then select exact member paths. Use source recovery only when readable source is needed; recovered code is not executed. |
| User-owned browser page or requested browser action | `list_browser_targets` for passive work; `capture_browser_scenario` for agent-performed declared actions | Passive observation does not click, navigate, evaluate, or recover prior network activity. A scenario records only declared actions and their effects. Use screenshot capture when pixels are part of the question. |
| User-owned Electron runtime | `list_electron_targets`; check `inspect_electron_fuses` before a main-process Inspector attempt | Static bundle analysis and runtime observation are separate. Disabled inspection fuses leave main-process inspection unavailable; do not infer runtime reachability from static IPC syntax. |
| Android APK code, classes, methods, references | `inspect_android_package`; then class, method, JNI, or reference tools | Manifest, DEX, decompilation, and static references. An APK archive inventory is separate: `open_binary` plus `inspect_artifact`. The APK is not launched; an emulator is not required for static work. |
| UEFI firmware volume or NVAR store | bundled `inspect_artifact` | Format-aware declarations and inventory. Do not infer device behavior from a missing table or section. |
| External firmware image requiring scanning or extraction | `inspect_firmware_regions` or `extract_firmware` on a supported Linux host | Extraction uses caller-supplied Binwalk or Unblob and a caller-selected new absolute output directory. Keep extracted output separate from the target and distinguish extraction from interpretation. |
| ESP32-family app or bootloader image (`0xE9`) | `inspect_artifact` without a provider | Treat image layout and declarations as static artifact facts; do not claim execution or device behavior. |
| ZIP, APK, AAB, IPA, MSIX/AppX, DMG, PyInstaller executable, or other package | `open_binary`, then `inspect_artifact` | Inventory and hash members first. For PyInstaller, the application layer is distinct from the native bootloader. Inventory does not establish code reachability or policy. |

Target-free dedicated artifact tools may take an explicit local path and do not need an active native session. Use the dedicated format route when advertised; do not open an unrelated native session merely to inspect a file.

## Preserve identity

- Carry the original artifact digest, exact path, logical member path, provider/profile, source selection, and returned Evidence ID through every follow-up.
- Select a returned node or member identity before requesting its details. A path can represent multiple graph roles; do not collapse same-path or same-address alternatives.
- Keep source completeness separate from page exhaustion. Record selected files, omitted files, unavailable sources, partial analysis, and unresolved relationships.
- For Android, preserve package identity, DEX class/method descriptors, overload index, mapping status, ABI/library path, and JNI slot or relocation provenance. A supplied R8/ProGuard mapping is not proof it belongs to the APK build.
- For JavaScript, preserve module identity, role, source range, digest, source-map basis, and exact selected paths. Dependencies are not implicitly analyzed.
- For ASAR unpacked companions, preserve digest contradictions. Default integrity failure is not a reason to discard them; use the advertised record-and-continue policy only when retaining contradictions is intended, consistently across inspection, analysis, and extraction.
- For comparisons, analyze each version once and compare compatible complete evidence. Accept only digest, source-map, structural, or supported semantic matches; minified names and ordinals are not persistent identity.

## Static and runtime boundaries

Static evidence can establish artifact identity, declarations, syntax, recovered references, inventories, and decompiled candidates. It does not establish execution, reachability, defaults, policy enforcement, network behavior, or user-visible causality.

- Android manifest entries, decompiled text, JNI candidates, and incoming references remain static. Reflection, dynamic loading, registration, and unresolved calls remain unknown.
- JavaScript BrowserWindow, preload, `contextBridge`, IPC, utility-process, and native-binding syntax supports a pairing only for a unique exact literal. Dynamic or ambiguous channels remain unresolved.
- Native `open_binary`, decompilation, xrefs, and static value flow do not observe runtime values. Indirect targets and incomplete frontiers remain unknown.
- Runtime captures, debuggers, Frida, browser scenarios, and process runs execute the declared target and may write files, show UI, use the network, or alter state. Use them for requested runtime evidence or an in-scope question static evidence cannot settle, only with authorization and the required host capability. Process capture is not a security sandbox.
- Static differences are candidates, not causes. Co-change, matching patterns, timing, or correlation does not prove causality; use explicit static/runtime mappings and report the inference as such.

## Format limits

Format-aware inventory beats filenames, strings, or layout guesses. A missing table, member, section, route, reference, or declaration is only absence from the inspected boundary when source coverage is complete; with partial or selected coverage, report `unknown` or `UNVERIFIED`.

| Format boundary | Required qualification |
| --- | --- |
| PyInstaller, Bun compile, Deno compile | Inspect the application container/module graph or virtual filesystem, not just the native prefix. Undecoded snapshots and unsupported stored content remain unknown; extraction is not execution. |
| Managed IL versus NativeAOT | Managed member evidence cannot substitute for native code evidence. Optional NativeAOT metadata recovery is limited by supported host/layout; metadata names alone do not prove method correspondence. |
| Android/JNI and obfuscation mappings | Candidate presence is not unique binding. Preserve global pairing ambiguity, partial scans, unresolved registration, and mapped/ambiguous/unmapped status. |
| Native providers | Consult the selected provider's capability and relationship coverage. A listed provider or successful open does not establish that callers, indirect targets, annotations, or decompilation are supported. |
| Archives and firmware | Preserve nested member occurrence paths, hashes, integrity contradictions, unsupported compression/layouts, and incomplete extraction. Inventory metadata or runtime options are not automatically stored files. |

Do not claim:

- application-wide coverage from selected JavaScript files, a truncated result, an exhausted page, or an unavailable source;
- absence of a class, route, export, relationship, API, or behavior from incomplete search or unresolved dynamic loading;
- runtime behavior from static declarations, decompiled pseudocode, an archive inventory, or a requested capture that did not record the relevant event;
- equivalence from fuzzy names, function ordinals, minified identifiers, or incompatible/incomplete comparison pages;
- security, trust, or signature validity from package identity, certificates, hardening declarations, or credential-marker hits alone.

Read returned limitations, coverage, unknowns, and cleanup status before narrowing a claim. A client truncation is a display limit, not canonical completeness. Preserve partial Evidence and inspect a retained view or export rather than repeating identical analysis.

## Proof

Route proof is a compact record containing:

1. authorization and one unambiguous target;
2. artifact class and first route from the table;
3. identity fields and exact source/member selection;
4. format limitations and coverage boundary;
5. `static`, `runtime`, or `comparison` evidence label;
6. every unresolved fact marked `unknown` or `UNVERIFIED`;
7. no unsupported absence, equivalence, reachability, or causality claim.

PASS requires all seven. FAIL names the missing field or overclaim. UNVERIFIED names the unavailable provider, runtime, source, or complete coverage needed to settle it. Close persistent sessions with their matching close operation; unresolved cleanup remains a limitation, not a success.

<!-- source: morluto/rea v7.0.0 · commit 6d2404983fbc2d5d9778510cecb49e20bc08d948 · MIT · 1 shared skill: .agents/skills/reverse-engineer-anything/SKILL.md (scope/target decisions); 4 owned guides: references/native-and-artifacts.md, javascript-applications.md, android-applications.md, runtime-observation.md (static/runtime boundaries). Evidence/recovery decisions belong only to references/rea/references/rea-evidence.md. Inventory: .cykeek/verify/absorb-rea.md. -->
