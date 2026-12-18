# REA environments — consent, capture and fresh replay

**Index** — Consent · Secrets and sign-in · Web recording · Web coverage · Desktop setup · Desktop capture · Task checks · Export · Witness · Measurement · Close. Read only the sections the routing row names.

Read for a recorded web AgentEnv bundle, a captured desktop task, or a Linux desktop environment built from a request. These are observations and replayable state, not a reimplementation of the whole app. REA is optional depth; this hub installs nothing. Apply the project's authorization, execution and network gates before any target interaction.

## Consent

- Ask once, in one message, only about unresolved setup or measurement: app and requested change; starting file or synthetic seed; whether to measure, model, spending budget and hardening; whether to review tasks before paid solves. Skip facts the request already supplies. Do not pause for incidental implementation choices.
- Record the answers, decisions and start time in `.cykeek/verify/<task>.md`. Evidence, task JSON, logs, exports and witness records stay under `.cykeek/runs/<task>/`, indexed by `index.md` per `references/cykeek/references/workspace.md` § Runs; no secrets in either record.
- A web write requires an instance the user explicitly identifies as disposable or seeded for this purpose. REA does not start, seed or reset that application. Ask before writes when that status is unresolved; a URL alone is not consent.
- A desktop seed is synthetic. Use the requester's file only as a reference to rebuild through the app with personal data replaced; this build flow cannot copy it into the computer. Make a new seed or skip an unrequested review only where user intent permits, never instead of a requested file or approval.
- In an unattended run, disclose every default before work and in the report. Upstream defaults are Ubuntu archive installation, synthetic seed, skipped review, the request's model, no hardening, measurement within $4 total per task. Apply only within authorized intent, including paid measurement; headless operation does not grant spending or disclosure authority.
- An unnamed solver model, unresolved measurement permission or non-default budget remains `unknown`; do not invent one. No general build-time or total desktop-capture retry budget is specified upstream: mark it unknown rather than converting examples into limits.
- Work autonomously inside those answers. Stop for unresolved permission, credentials, licence acceptance, inclusion of signed-in state, unsupported installation, missing capability or a named budget/verification stop. Never silently accept a licence or put private state in a seed.

## Secrets and sign-in

| Surface | Required handling |
| --- | --- |
| Web credentials | User-named environment variables present when REA's MCP server starts; declare `{secret_id, environment_variable}` and reference the secret, never a literal password. Never collect credentials in chat. |
| Desktop credentials | Ask the user to place only the secret in a handle-named file under `$XDG_CONFIG_HOME/rea/build-secrets/`, or `~/.config/rea/build-secrets/` when unset, readable only by them (`chmod 600`). Wait for confirmation. Never read, list or print that folder. |
| Desktop entry | Screenshot-confirm a masking password field before `act_on_build_computer` with `action: "type_secret", secret: "<handle>"`. It takes no `screenshot`; observe afterward with `wait`. An unmasked licence-key field cannot receive a secret safely: stop. Report file/permission errors, never the value. |
| Licence acceptance | Name the licence and where to read it; wait for the person's explicit acceptance. Record their words with `record_build_consent`, kind `licence`, before accepting on their behalf. Credentials do not authorize acceptance. |
| Seed sign-in | Default: withhold sign-in and activation state. Include only after explicit permission for the bundle to hold it; record their words with `record_build_consent`, kind `seed_sign_in`, then export with `seed_sign_in: true`. |

- Mark `pre-sign-in` immediately before sign-in or activation and `post-sign-in` immediately afterward, both before `seed`. Changes under owned paths between them are withheld; receivers supply their own state.
- First-launch trial/licence files can predate those checkpoints: name them explicitly in export `withhold`, along with any other files the user identifies as sensitive. REA does not infer secrecy from names or value shapes. Checks cannot read withheld files.
- Remove backups before `seed`: exact-byte copies of withheld files are refused, but modified backups may escape detection. Review seed contents instead of treating that refusal as comprehensive secret scanning.
- `withheld_files` reports each deploy variable and secret handle. Pass the variable-to-handle mapping as bundle-start `settings`; never paste secret bytes. Do not defeat a secret refusal by changing checks, moving bytes or suppressing withholding.
- Web saved tokens, keys and session values require `secret: true`. Page-derived cookie/storage/header values are redacted only from later records, not an earlier login response; values shorter than 8 characters are not redacted. Review retained and exported bodies before disclosure.

## Web recording

1. Map pages, login locators and list/detail/edit API calls with `inspect_web_page`; add `capture_web_screenshot` only when layout matters. Inspection cannot sign in: use a short secret-backed `capture_browser_scenario`, capture accessibility or DOM after steps, then page its text through `inspect_analysis_view`.
2. Record a complete session in one `capture_browser_scenario`, enabling network request bodies, response bodies and header values. Every step accepting `timeout_ms` needs a deadline; `wait_for` must identify exactly one element. `wait_for_timeout` uses `duration_ms`, not `timeout_ms`. No timeout otherwise means a potentially hanging step, not a default deadline.
3. Sign in through the UI; wait for a signed-in-only element. Read each needed collection twice before writes to expose self-changing fields, then read listed objects by ID, up to ten per collection. List-only partial entities cannot establish full detail reads or updates.
4. Create two numbered scratch objects per write type with varied free text: first all accepted fields, second only required fields, optional fields omitted or empty. Use UI forms/buttons so requests include the UI's fields. Save the create response's real ID with `save_response`; never guess IDs or create probes to predict them.
5. After each write, before the next write, read the object by ID and its list. Leave more than a second between creates and between create and first edit; upstream uses `duration_ms: 1100`. Update both objects' user-editable fields; toggle an action twice on one object, reading after each, to distinguish set from flip. Delete both; confirm absence/deleted state and list afterward.
6. Use request-step writes only for unreachable/API-only operations or a named capture gap, not to force unsupported semantics. Switching between UI and API recording consumes the same re-recording allowance. If the journey cannot be scripted, leave the write unserved.
7. Before coverage, verify every `normalized_result.steps` entry is `completed`; inspect failed step errors and skipped downstream steps. Use the returned `evidence_id`, not a pasted Evidence object. Keep the scenario roughly within upstream's 60–160 requests; this is guidance, not an invented hard cap.

Request steps stay on the start URL's origin, follow no redirects and need explicit `expected_status`; 3xx cannot be an expected status, so use the final route. Copy the app's actual CSRF/auth headers using declared secrets, cookie/storage or saved references; Basic credential parts must not contain a literal password. Typed saved values can feed later paths, queries, bodies and headers.

`save_response` must select a distinct, non-polling request path and receive an unambiguous 2xx JSON response within the step deadline. It observes a matching response, not proof of UI causality. Compressed or unknown-size UI responses cannot supply saved values. Reading page secrets reduces retained-body capacity; if bodies become `unavailable` around 47 KiB, inspect allocation limits before increasing `max_network_body_allocation_bytes` or `max_total_event_allocation_bytes`.

## Web coverage

Inspect retained evidence with `view.kind: "environment-coverage"` and template rules `after-uid-literal`, `opaque-token`, `sibling-variance`, `prefix-variance`. Record state-backed versus replayed reads, served writes and each withheld reason/hint. Coverage alone omits serve-time catalog/state-size checks; export supplies those.

| Withheld reason | Decision |
| --- | --- |
| `no-state-target` | Check path templates and views; record missing reads only if that is the gap. The mutation route may be unsupported. |
| `no-observation` | Record a by-ID read after the write, and before an update/delete. |
| `unconfirmed` | Record object and list after the write. |
| `incomplete-entities` | Read the entity through every view listing it. |
| `unexplained-change` | One re-recording with a second, different successful call of the same write. |
| `no-call` | One re-recording with a successful write. |
| `body-unusable` | One UI-to-request re-recording if the UI body was unavailable; otherwise stop. |
| `side-effect`, `contradicted` | Stop: observed application behavior changes other entities or disagrees with the modeled effect. Report the reason and hint. |

At most two re-recordings per withheld write, only for capture gaps; reason-specific one-attempt limits still apply. Stop immediately on application behavior, not after spending the allowance. Do not recast confirmed contradiction as missing capture data.

Before each attempt, remove earlier scratch objects using their recorded IDs through the authorized UI/API and use fresh names. Leftovers enter the first-read seed and invalidate a supposedly clean task. Fully timed current captures can learn write clocks; older captures or missing request-start times preserve order only. Re-record missing timing before claiming timestamped updates cannot be served.

## Desktop setup

- Request-driven desktop builds need a Linux host, Docker, agentenv and REA's packed runtime; REA runs no model during building. If start reports a missing prerequisite, give `rea doctor --provider desktop_build` or user-run `rea setup --client <client> --desktop-build`, restart guidance, then stop. Do not install from this hub automatically.
- The build computer is Ubuntu 24.04 (`noble`), host architecture only. Choose the first available supported source below; distinguish missing runtime dependencies from replacing an archive app with a vendor package.

| Source | Pin and boundary |
| --- | --- |
| Ubuntu archive | `install.kind: "archive"`, package name; use `extra_packages` for missing runtime/content packages, up to 16 archive names. |
| PPA/vendor apt | `apt_repository`, package, URI, suite, components and local signing `key_file`; verify its published fingerprint. |
| `.deb` URL | Only if absent from the archive. Ask for URL and SHA-256; declare architecture and all dependencies because installation is offline. Never scrape a vendor download page. |
| AppImage/tarball URL | Only if no package has the app. Pin architecture, release asset URL and published SHA-256; ask when no digest is published. Tarballs additionally name the internal program and menu name; gzip/bzip2/xz supported, zstd unsupported. |
| Flatpak, snap, unavailable architecture | Unsupported: stop, request a supported distribution. An archive wrapper that installs a snap is still a snap. |

Derive `desktop_entry` from the installed package/image's `.desktop` filename, without its extension; inspect companion data/common package lists when needed. Do not equate `StartupWMClass` with the actual window class: capture determines it. On failed start, close any returned `computer_id`; a missing runtime package means a new computer with corrected `extra_packages`.

Drive only with `act_on_build_computer`. Never shell/script the computer or write its seed/edit files another way. The sole command exception is a task reader operating on a private file copy for grading, never making the task's seed or edit. Host tool/reader configuration remains subject to the project contract.

## Desktop capture

1. `start_build_computer` from `source.kind: "request"`, then `start_build_capture`; the latter opens the app. Do not pre-launch it or close it while capturing; an exit ends capture. Keep the computer open through successful export and witness so task fixes can re-export.
2. Take a fresh screenshot before pointing. Coordinates belong to its pixels; a region crops the latest frame, not a new screen, and becomes the latest frame. Refresh full-screen before another point. After menus/dialogs, upstream uses `wait` with `ms: 500, screenshot: true`. Confirm focus with a short visible edit before long typing; use a separate Return key for dialog acceptance.
3. Declare home-relative `state_paths` when the title does not show the document's actual filename/path, the document is a page folder, or the settings directory differs from the app name. Do not fake document detection with a launch argument. Avoid broad transient workspace/cache paths: deleted extraction folders can seed stale copies.
4. Build and save one realistic synthetic document under `~/Documents`, with uniquely named targets plus nearby content that must stay unchanged. One document permits automatic opening; multiple documents may open none. An app's own persistent database/state can be its seed instead.
5. Verify persistence before `seed`: saved path, no unsaved marker, disabled Save/Revert, reopen, or a probe checkpoint's `changed_files`. Some settings flush only after Preferences confirmation or clean document close; auto-save must actually reach disk. Dismiss first-run dialogs and clear saved selection/cursor state where relevant.
6. Before seeding, clear stray documents, backups, autosaves, locks and recovery state through the app/GUI in this disposable computer. Close the document where possible, then reopen after `seed` to edit. Trash is excluded and reported; files merely left beside the document may be seeded. Never clean unrelated host/user files.
7. Only after confirmed save, mark `seed`. Perform the requested edit through the app, save, then mark `end`. Additional tasks get their own saved `end-<task>`; each must be independently solvable from the original seed, never requiring a previous task. Checks must not depend on later tasks' edits.
8. After all end checkpoints, save a plausible wrong edit per task where possible, mark `near-<task>`. `stop_build_capture`; inspect `draft.files`, values, suggested checks, guards, notes, `later_drafts` and limitations. A declared secret withholds automatic drafting: write checks manually, not by exposing the secret.

| Draft observation | Response |
| --- | --- |
| Missing `seed`/`end`, crash recovery, `no_change` after an intended file edit | Close and recapture on a fresh computer; confirm save before checkpoints. If the app truly keeps only screen state, use a screen judge. |
| `unowned_changes` / `no_document` | Identify the saved file, close, recapture fresh with its home-relative `state_paths`; checks outside owned paths are refused. |
| `uncheckable_changes` in dconf | Saving again does not help. Choose a file-persisted change and recapture, or use a screen judge. |
| `unreadable_changes` | Report the read error; it does not prove the app stored the edit there. |
| `by_position`, `view_state_only`, `long_text`, cut/unreadable view | Use stable semantic selectors, confirm save, check a robust phrase, inspect actual saved representation or use a binary reader; never guess missing values. |

First-run dialogs in witness often mean uncaptured settings: use export limitations to name the exact folder, recapture fresh with `state_paths`, dismiss and persist before `seed`. A dconf unread limitation is not fixed by adding a blind check. A crash requires a fresh computer, not a recovery-contaminated seed.

## Task checks

- For an existing desktop capture, begin with `rea describe-desktop-application-task CAPTURE --format json`. `owned_paths` bounds readable files; examine baseline/final file changes, values with before/after and `refers_to`, guards and notes before selecting checks.
- Write task JSON with a meaningful lowercase-hyphen `name` (not `smoke`), prompt and checks. Prompt names the app, user-visible document and requested result; asks to save unless the app autosaves. Never expose storage encodings, hidden paths, SQL/XML details or the checks to the solver.
- Checks prove the requested content change, not merely file existence/change, a format rewrite, generated IDs, timestamps, window positions or save bookkeeping. At least one fails on seed; all pass at that task's end; at least one fails on a plausible near miss. Add one or two untouched-neighbor guards where useful; guards may pass on seed.
- Prefer stable names/unique IDs or meaningful row columns over positions and generated IDs. Selectors must identify exactly one target. Inspect uncut values; previews with `…`, compact XML or JSON previews are not literal structured values. Missing/cut observations remain unknown until inspected.
- Supported file checks include presence/absence, lines and counts, values/text and SQLite rows/counts. Archive checks point into entry views; gzip checks into the decompressed document. Use semantic selectors for archive members, not array positions.
- Use paragraph/frame `text_equals`, or `text_contains` within a sentence, across text runs; normalize whitespace only when appropriate. Attribute-based runs can use `text_attribute`. Never bind to a single insertion run that reopening can split differently.
- Exact values reject typos and wrong numbers; preserve observed numeric tolerance (the draft uses `0.001` for text-encoded decimals). Use `at_least` only when task intent permits additions. Whole-text checks can reject valid ordering/spacing: disclose that limit. Text-only substring approximations need boundaries; `3:30` alone also matches `13:30`.
- When no draft check exists, inspect the saved representation through an available GUI viewer without changing it; only a valid seed-failing/end-passing check permits a scratch export exposing seed files. Unsupported representation means a reported limitation, not an invented check.

**Binary reader.** Keep the app's native binary format when that is the task. A task `readers` entry names file, app headless/batch `argv`, optional stdin and `output: "lines"` or `"json"`; reference it from checks by `reader` and the same `file`. Read only the supplied private `{file}` copy, never the live document, with the app's default settings in a fresh home. Pass file paths as arguments, not interpolated shell script text.

Readers emit only required facts prefixed `REA `; exit 0, default `timeout_s: 60`, maximum 300 s, output maximum 1 MiB. No display by default; `display: true` only if no headless mode exists. JSON supports value/absence/member-count checks; lines supports line presence/absence/count. Inspect export's reader output/stderr on failure; repair the reader/check, never use it to produce the edit.

**Screen judge.** Only when no file expresses the change: exclusively `screen_judge` checks, no readers. Ask exact visible questions; seed screenshot answers no, end answers yes, near miss answers no. Prompt leaves the result showing. Each question is judged three times, majority wins; export does not validate those answers, fresh witness does. Missing judge endpoint stops witness. Resolve judge configuration from the installed contract rather than assuming the solver's model override reaches it; upstream estimates about $0.02 per grade, not a guaranteed price.

## Export

| Flow | Export contract |
| --- | --- |
| Recorded web/HAR | `export_environment_bundle` from retained evidence or an evidence file; absolute output path must not exist, parent must exist. Require a name for localhost/IP origins. `dry_run: true` reports without writing; existing HAR can use `inspect_web_network_capture` or `rea environment-build`. |
| Existing desktop capture | `rea export-desktop-application CAPTURE DIRECTORY --task TASK.json`; repeat `--task` with `--task-end NAME=CHECKPOINT` for later tasks. If an unavailable apt app requires a package file/URL, the requester chooses the bytes and licence, not a scraped vendor page. |
| Request-driven desktop | `export_build_environment` with tasks and an absolute new/empty directory. Each task names its own end checkpoint; omission means `end`. If a refused export left files, use another new/empty directory. |

Desktop export requires seed failing at least one check, task end passing all and a recorded near miss failing at least one. No recorded near miss is not proof of rejection: record the omission, then require the witness's near-miss stage. A task that needs an earlier task is invalid even if cumulative build checkpoints pass.

Inspect `seed_files`, `scrubbed_files`, `unscrubbed_files`, `recompressed_files`, `withheld_files`, all warnings and capture/export limitations. Open suspect outputs safely; automatic scrub is not an assurance of anonymity. Desktop replaces hostname, `user@host` and home path, but a bare author username may survive. Unscrubbed files need review before sharing; gzip header clearing leaves content unchanged.

Web export ships recorded responses and local paths, including the browser executable; list every `credential-named-members` warning pointer. Runtime uses the matching released REA version; for unreleased builds use only the user-supplied packed `rea-agents` tarball. Report state-backed tools, replayed reads, served/withheld writes with reasons and `agent-env run <folder>`; never publish/share automatically.

Limitations name unowned settings, unread dconf, transient engine caches or missing documents; they predict replay defects, not harmless warnings. Review locks/autosaves/recovery lists before export. If witness cannot save or start due to an identified seeded lock, remove only that generated bundle's lock, record the correction, start a fresh witness. For broader settings/persistence gaps, recapture on a new build computer with exact `state_paths`; never claim replay fidelity from build success.

## Witness

Each task starts its own fresh bundle computer and record directory under `.cykeek/runs/<task>/`; no reuse of a prior task's mutated computer. A computer is witnessed once. Work from the prompt, not build coordinates/actions; never peek at checks between stages to steer the edit. Every `check_build_task` receives the task exactly as exported.

1. Start from `source.kind: "bundle"`, its path, and required withheld-file settings. Take a wait screenshot; open the prompt's document if not auto-opened. A failed deploy can leave the bundle build marked failed: use a fresh bundle copy, not the failed instance.
2. `check_build_task`, `stage: "seed"`, absolute new/empty record `directory`: at least one check must fail. Recording begins; later stages omit `directory`.
3. Perform the prompt's edit, save; `stage: "after_edit"`: every check passes.
4. Make and save a plausible wrong edit; `stage: "near_miss"`: at least one check fails.
5. `act_on_build_computer`, `action: "reset"`; `stage: "after_reset"`: at least one check fails again. A passing reset grade means the seed was not restored; report that limitation.
6. Retain `witness.record` verdict, `witness.json` and recording segments; cite them in the ledger. Close that witness computer even on failure.

Grading waits for files to remain unchanged for 3 s, bounded at 15 s. `settled: false` means still changing at the bound; `read_cut: true` means a read exceeded it. Auto-save later than 3 s after the solver stops may be missed: name that timing limitation, do not substitute an arbitrary sleep or call an unsaved screen successful persistence.

Wrong edit: fresh witness. Correct saved edit rejected: brittle check, repair, re-export, fresh witness. Near miss passes: tighten, re-export, fresh witness. Stop after three witness attempts per task and report unresolved stages. Successful build/export alone never establishes fresh replay or reset correctness.

## Measurement

- Run agents only when requested, or when the authorized unattended workflow permits the disclosed default. If task review was requested, show prompts and checks and wait for approval first. Preserve consent, named model, per-task budget and any hardening scope; missing values stay unknown.
- `measure_build_task` receives bundle, task, model and `budget_usd`, each task's share of the approved budget. It runs three fresh solves, then two more unless none or all passed; an in-band task passes 1–3 of 5. Record partial samples as partial, not a five-run rate.
- Stop before the next solve when the largest observed solve cost would exceed the remaining budget. Missing `LITELLM_BASE_URL`/`LITELLM_API_KEY`, or equivalent `[model]` config, means tell the user what to configure and stop; never collect keys in chat or expose configuration secrets.
- Read `failures_per_check` and each solve's `failed_checks`. A check rejecting a visibly correct saved result is brittle, not evidence of difficulty: fix, export and witness again before counting it as hard.
- Harden only if requested, one change at a time: longer exact edits, cross-view facts, near-identical distractors with guards, or changes whose saved value differs from rounded display. Preserve alternate valid methods; check results, never action order. Put required reference documents in the seed.
- Stop hardening when remaining budget cannot cover three solves. Re-establish seed/end/near-miss and fresh witness after changes. Report measured bands, passes/completed solves, turns, cost and check failures from `difficulty.json`; default hardening remains off.

## Close

- Close every computer started, including IDs returned with failed starts and the retained build computer, on completion or failure. If close fails, retry once; if still failing, report the exact surviving ID and cleanup blocker. Do not call cleanup complete while computers remain.
- The run index and ledger cite task names/prompts/end checkpoints, check rationale, reader commands, seed/end/near-miss/reset results, witness paths, seed contents, scrubbed/unscrubbed outputs, recompressed-file count, all limitations, cost/budget, elapsed build time and questions/defaults used.
- Keep bundles containing captured real data local; synthetic content does not make retained credentials, sign-in state or host names shareable. Never publish/share without a separate instruction and output review.
- Apply `references/cykeek/references/workspace.md` § Retention and § The clean check to task-owned artifacts: preserve the cited export and newest evidence needed for each stage; prune superseded/orphaned generated rounds only after acceptance or approved deviation, empty `.cykeek/tmp/`, leave no unindexed captures or copied build output. Do not delete user-owned originals or protected secret files during cleanup.
- Report PASS, FAIL with observed delta, or UNVERIFIED with the absent capability, separately for capture, grading, replay/reset, measurement and cleanup. Unknown/unmeasured is never an inferred default or a passed task.

<!-- source: morluto/rea v7.0.0 (MIT), commit 6d2404983fbc2d5d9778510cecb49e20bc08d948 — 2 guides: .agents/skills/reverse-engineer-anything/references/environments.md; .agents/skills/reverse-engineer-anything/references/desktop-build.md; local evidence and retention: references/cykeek/references/workspace.md § Runs, § Retention, § The clean check. -->
