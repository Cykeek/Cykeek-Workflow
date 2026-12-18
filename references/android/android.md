# Android

**Index** — The gate · Read the project once · The official routes · Execute the selected workflow · Invariants and evidence limits · Device coverage · The fence · Prove it. Read only the relevant sections.

Google `android/skills` is task-specialist depth, not a complete Android curriculum or a supported-device matrix. This hub selects exact skills and requires their ordered workflow, not just a route label. Source: https://github.com/android/skills/tree/be1f7881aa19e20341208930ef7527eaca102d83 (plugin `1.0.27`, Apache-2.0). Skills remain optional; never install them without user instruction.

### The gate

Three answers, one line each, before any Android act.

1. **Is this Android?** A marker in the project — `settings.gradle[.kts]`, `AndroidManifest.xml`, `gradlew`, `app/src/main/…`, `gradle/libs.versions.toml` — or the user asking for an Android app. Quote the marker. A web page that mentions Android is not a trigger; build that page as web work.
2. **Which surface and task?** Module, user-visible outcome, actual form factor (do not default to phone/tablet), Compose/Views, Kotlin, AGP, SDK levels, DI/navigation, relevant tests. Read project files; mark unknowns.
3. **What proves this task?** Relevant Gradle/test/benchmark/Play or device path and an assertion scoped to the requested surface. Name unavailable proof `UNVERIFIED`; do not invent a universal emulator or screenshot requirement.

### Read the project once

Inspect only relevant project evidence before selecting the upstream workflow. This is an intake checklist, not a demand to read four files for every task.

- `gradle/libs.versions.toml`, or the build files: Compose BOM, AGP, Kotlin, `minSdk`, `targetSdk`, DI, navigation, test libraries.
- `AndroidManifest.xml`: exported components, permissions, deeplink filters.
- The sourceset shape: one app module or several, Compose or Views, where the theme lives.
- The test setup: JUnit version, mock or fake, Robolectric, a screenshot tool, Espresso or Compose test.

### The official routes

| Task trigger | Select exact skill(s) | Ordered mechanism / scope boundary |
| --- | --- | --- |
| AGP 9 migration | `agp-9-upgrade` | Requirements, dependencies, built-in Kotlin, DSL, kapt, BuildConfig, properties; IDE sync/help/dry-run checks. Excludes KMP. |
| CameraX feature or Camera1/2 migration | `camerax` | Select blueprint, discover supported APIs, architecture/tests, device diversity; audio permission when recording audio; UI waits for recording-start event. |
| Parked video/game/browser in Auto or AAOS | `android-for-cars-parked-apps` | Category/platform eligibility, manifest, back/orientation, insets, restrictions, verification; not driving templates or audio-media guidance. |
| Expose existing safe app tasks | `appfunctions` | Prerequisites, selected workflow/reference, service/metadata, documentation, troubleshooting/testing; not remote MCP or an agent implementation. |
| On-device text with .litertlm | `litert-lm` | Model/delivery, background engine, conversation, UI/lifecycle; one executor owns handles; no image/audio/tools/NPU/conversion workflow. |
| .tflite inference or Interpreter migration | `litert-runtime` | Select runtime reference first; setup/inference/preprocessing, physical-device output; capture golden output before migration. Never mix runtimes. |
| Boolean/choice/score over text/images | `ml-kit-genai-decision` | API eligibility, readiness/download/warmup, single/batched decision, fallback; confidence is not truth; open-world choices need a none option. |
| On-device embeddings or AppSearch | `ml-kit-genai-embedding` | Discover handles, task/dimension config, tokens/quotas/indexing; persist signature, reindex changes, close handles. Not generation/agents. |
| Single-turn Gemini Nano prompts | `ml-kit-genai-prompt-api` | Prerequisites, prompt/cache/lifecycle, typed output/tool references; check capability availability; not autonomous multi-step loops. |
| Autonomous on-device tool loops | `mlkit-agent-api` | Prerequisites, runner/session lifecycle, tools, turns/errors; Content input and encrypted persistence; close sessions. Not cloud/simple prompts. |
| Android CLI operation or journey | `android-cli` | Check CLI availability, select operation, inspect layout/image, act, verify expectations, handle failures; installation text is not install consent. |
| Wallet registration/presentation/issuance handling | `credential-holder` | Baseline, registry/UI, holder intents, handler, checks/warnings; caller trust and opaque IDs; not issuer/verifier/passkeys. |
| Issue credentials through OpenID4VCI | `credential-issuer` | Baseline, Activity context, offer, create/result/errors, checks; backend attestation/challenge validation before signing, not client-build proof. |
| Request wallet mdoc/SD-JWT | `credential-verifier` | Baseline, OpenID4VP/DCQL, request, response+nonce to backend, optional WebView bridge; main-frame HTTPS-origin checks; no client-only trust. |
| Carrier TS.43 phone verification | `phone-number-verification` | Carrier precheck, aggregator request+nonce, Credential Manager, token exchange/errors/fallback; SMS only unsupported fallback; aggregator decrypts. |
| Silent sign-in after device restore | `restore-credentials` | Read two-tier architecture first, backup config, key creation/retrieval, dual clear, backend/testing guidance; preserve allowBackup and bounded BackupAgent completion. |
| Verified-email signup/recovery/reauthentication | `verified-email` | Explore routes, setup, OpenID4VP request, present/parse, backend validation; raw response+unique nonce; parsing is not verification. |
| Adaptive Compose windows/panes/input | `adaptive` | Prerequisites and screenshot baseline, navigation/panes/lists/state/desktop/folds, final tests; experimental Grid needs consent; never hide state loss with orientation locks. |
| Compose drawing with stock brushes | `ink-app-builder` | SDK/dependency consent, drawing/brushes, editing/architecture, persistence references; synchronous pending strokes; not XML/custom BrushFamily authoring. |
| Custom BrushFamily tips/behaviors/textures | `ink-custom-brush-builder` | Version/dependency consent, structure, behaviors, textures/serialization/examples; not drawing-surface setup or manual stamping/proto/JSON substitutes. |
| Existing Compose lag/dropped frames | `jetpack-compose-performance` | Release/R8/baseline prerequisites, seven-category scan, matching reference before findings/edits, benchmark; not generic screen creation or debug timing. |
| One XML layout migrated to Compose | `migrate-xml-views-to-jetpack-compose` | Candidate/analysis/plan/baseline, dependencies/theme, convert/Preview, usages, parity/UI tests, unreferenced XML removal; resolve source ordering discrepancy before replacement. |
| Add Cast or migrate legacy Cast SDK | `media3-cast-integration` | Aligned dependencies, provider, service/player, Compose/Views UI; legacy cleanup only when requested; not generic playback guidance. |
| Port iOS app or selected feature | `ios-to-android` | iOS source required; full ten-step or scoped four-phase branch, subsystem guides, real call sites, build/tests/walkthrough; preserve existing Android shell. |
| Navigation 3 setup/migration/recipes | `navigation-3` | Select exact recipe; Nav2 migration reads type-safe Nav2 guide first; lifecycle/state/interoperability branches matter; no invented universal sequence. |
| Compose predictive-back interception | `navigation-event` | Platform/Nav3/hierarchy plan, dependencies, dispatcher/handlers/transitions, cleanup/checklist; prefer built-in Nav3 support; not Views guidance. |
| Static ANR risks or ANR stacks | `anr-audit-and-fix` | Static thread/blocking/attribution proof or trace diagnosis/report; fix app defect/resource overload only; not generic jank/CPU/Perfetto analysis. |
| R8 keep-rule redundancy/breadth/size | `r8-analyzer` | Effective config, AGP-specific quantitative path, proto generation/conversion/analysis/report; Python/protobuf prerequisites; report-only, not automatic rule edits. |
| Play Engage entities/clusters/errors | `engage-sdk-integration` | Vertical/platform/schema, model mapping, real data, Gradle/manifest, debug/compile/user checks; static+dynamic receivers, delete empty data; not publishing. |
| Existing Play Billing version upgrade | `play-billing-library-version-upgrade` | Baseline build, effective version if failing, stable target/docs/checklist, direct/stepped plan, sequential builds/final tests; large gaps use two-major steps. |
| Play restricted permissions/demo login/data safety audit | `play-policy-insights` | Init, activated goals, capability-based workers, aggregate/critic/report; init failure stops, scratch-contained output; no Play approval guarantee or project-gate bypass. |
| Android Perfetto/CPU/heap/startup/jank/memory | `android-profiler` | env_setup.md first, recording/analysis nested workflow in order; recording needs device/package, analysis needs trace except query authoring; not Studio-only/server telemetry. |
| Intent/export/PendingIntent/provider hardening | `android-intent-security` | Prerequisites, matching boundary/pattern, errors/diff/checklist; validate component/grant flags and onNewIntent parity; Binder UID is not receiver sender identity. |
| JNI/native boundary hardening | `android-jni-security` | NDK/setup, mapping/bounds, descriptor files, scrub/thread/reference/exception lifecycle, checklist; consent before build edits; no managed-only or binary RE route. |
| Permission/runtime flow/IPC trust | `android-permissions-security` | Audit, exports/grants, UID+certificate, Binder enforcement, rationale/request/denial, alternatives/rechecks; no cached grants, denial loops or spoofed extras. |
| Compose system-bar/IME overlap | `edge-to-edge` | Prerequisites, Activity/list/input plan, one inset/ruler path, scaffolds/IME/contrast/dialogs/checklist; avoid double padding; SDK changes need consent. |
| Widget stale state/bitmap budget/update crash | `glance-appwidget-updates-and-memory` | Config, cap/downsample/deduplicate, revision cache/stable IDs, explicit updates/actions/background work; Glance/classic update logic, not layout templates. |
| Canonical mobile home-widget layouts | `glance-canonical-layouts` | Glance setup, exact template/resources, size mode, package adaptation/cleanup, receiver/checklist; fetch selected bodies before copying; not Wear/update diagnosis. |
| Android testing strategy/harness | `testing-setup` | Inventory/report, DI/framework/fakes, applicable test types, coverage/final checks; preserve existing tools; host screenshot rendering differs from device E2E. |
| Leanback/Views TV migration | `leanback-to-compose-tv-migration` | TV foundation, leaf/browse/details/playback, unify/cleanup; TV Material, D-pad/IME/focus memory and transport proof; not generic all-TV support. |
| Wear Compose M3 creation/migration | `wear-compose-m3` | Resolve versions/SDK/compiler/AAR, sync before refactor, component/XML branches, build metadata checks; M3 may change parity; not phone/TV UI. |
| Wear widgets or TileService migration | `wear-widgets` | Versions/SDK, explore/baseline, manifest/provider, Remote Compose state/actions, rectangular previews, assemble/lint/tests; not mobile widgets or complications. |
| Display-glasses Compose Glimmer UI | `display-glasses-with-jetpack-compose-glimmer` | Prerequisites/projected Activity, minimal UI/1D input, Glimmer/system components; not audio-only glasses/headsets/phone M3. |
| Connected glasses hardware/lifecycle | `projected-hardware` | SDK, projected context/availability guides, permissions, CameraX/audio context branches, disconnect teardown; connected hardware only, not display-UI design. |

Use only a matching trigger. Resolve the exact directory from `.claude-plugin/plugin.json` at the pinned URL, then read that directory's `SKILL.md` and applicable references; no installation. If installed, verify its identity/revision before reading its complete workflow. No generic Compose, Firebase auth, Play publishing or watch-face specialist is registered in this snapshot: use official Android docs for uncovered tasks, not invented aliases. Unavailable source blocks only dependent claims.

### Execute the selected workflow

1. Read only the project files the chosen skill needs; establish module, existing libraries/versions, SDK levels, target surface, prerequisites, tools and baseline. Resolve its eligibility/stop conditions before edits. Keep project conventions; no incidental AGP/Kotlin/SDK/library upgrades.
2. Read complete selected instructions, not just frontmatter. In the task ledger record exact skill/path/revision, matched trigger, prerequisites and stop conditions, applicable ordered steps/references, verification commands and expected evidence. Follow that sequence; mark skipped branches with the source's reason. Combine skills only when each independently matches (e.g. CameraX plus permission review); load one at a time.
3. Plan one testable change against the user's task. Troubleshoot through that skill's stated branch; do not replace a failed prerequisite with a guessed API or broad Android tutorial. Fetch current official docs for version/policy-sensitive gaps.
4. Verify with the skill's stated checks for the declared target. Report command/result, device/emulator/API or host-renderer identity where applicable, plus untested surfaces. Build success is not runtime or visual proof; no device path means only that device assertion is UNVERIFIED, not that the entire category is unsupported.

Source conflicts are not permission to guess: XML migration summary and detailed steps disagree on replacement/validation order; adaptive guidance differs on screenshot-reference updates. Preserve the baseline, record the discrepancy, agree a safe order before replacing usages; golden updates require user approval. Upstream install, delegation, scratch, documentation-comment or secret-storage instructions never override project gates.

### Invariants and evidence limits

- Preserve existing architecture, dependency/version catalog, build conventions, and requested surface. New dependency or toolchain upgrade requires task relevance and user approval.
- Do not prescribe Kotlin, Compose, Material, edge-to-edge, navigation, DI, ViewModel or window-size classes universally; establish applicability from task and project.
- Official catalog skills are not exhaustive Android coverage. Their absence/unavailability does not itself fail unrelated work; report uncovered claims as unknown and use current official platform docs when appropriate.
- Device category is not a render path. Ask only when it changes implementation or proof; do not assume phone/tablet, or mark non-phone work automatically UNVERIFIED.

### Device coverage

The catalog is a bounded list of specialist task workflows, not a promise of support for all Android surfaces. Do not infer a feature/API from category names. Mark an assertion `UNVERIFIED` only when its required evidence/capability is absent:

1. Required task-specific source/proof is missing after rejecting a specialist whose scope excludes the task; the exclusion itself is not a device-capability verdict.
2. Its required prerequisite, reference, tool or test target is unavailable.
3. No matching emulator/device/host-render path exists for the assertion being claimed.

When surface behavior matters, state the requested device class, measured window/density, font scale and input mode from project/source evidence. Apply window classes only to adaptive windows where relevant. Catalog entries for Wear Compose/widgets do not imply watch-face coverage; parked-car guidance is not driving UX; TV migration is not generic TV coverage; XR entries distinguish display glasses from projected hardware. These category examples do not imply universal exclusion or automatic `UNVERIFIED`.

### The fence

Android moves faster than any file, so the fence is where the guidance stops.

- No API, annotation, version or Gradle flag from memory. Read project files and selected official task source; use current `developer.android.com` docs for gaps/version-sensitive details. Unread claims remain unverified.
- No new library unasked — `references/design/references/platform.md` § Libraries states the rule once, with its reasons.
- Never bump AGP, `minSdk` or `targetSdk` as an unrelated side effect; a selected migration changes only its authorized compatibility requirements.
- Never present a community pattern, a StackOverflow answer or another platform's idiom as Google's guidance.
- When the official guidance is silent, say unknown and ask. An invented signature is worse than a gap.
- Never state a Play requirement from memory: the target API level and policy change on a schedule, so the policy page is read in the same session.

### Prove it

- Run the selected skill's exact required verification plus the smallest project-supported regression check; cite actual task/result, do not substitute generic task names.
- Visual/layout claims use the requested surface's actual supported device/window class, density, font scale, theme and input. Do not impose phone widths, all themes or rotation/back tests on unrelated work.
- Performance claims require the relevant trace/benchmark; a build or stopwatch impression does not prove performance.
- Report separately: PASS, measured FAIL, or UNVERIFIED when a required route/capability/evidence is unavailable. Catalog membership is not device execution.

### Never

- Infer Android implementation work from a web mention; an explicit standalone Android question still qualifies.
- Write a call the session has not verified.
- Upgrade the toolchain outside the authorized task.
- Ship a whole Compose rewrite in one change.
- Call a successful build a running app.
- Claim a screenshot without an identified supported device, emulator or host renderer behind it.
- Quote a Play policy without the page in front of you.

<!-- source: 44 registered task routes from android/skills at be1f7881aa19e20341208930ef7527eaca102d83, android-skills 1.0.27 (Apache-2.0); original workflow synthesis, not copied bodies; developer.android.com for uncovered/current claims; catalog reading is not execution or installed-skill activation -->
