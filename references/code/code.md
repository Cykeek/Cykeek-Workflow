# Code

**Index** — Gate · Runtime evidence · Comments · Moments · Ladder · Changing code · Debug · Rust · React · Tests · Migration · Versioning · Release. Read the sections the routing row names, not the file.

## Gate

Five answers, one line each, before the first line of code. A one-line fix gets one line. A gate that runs longer than five lines is a design problem, not diligence.

| Ask | Answer by naming |
| --- | --- |
| What owns this? | the one module, concept and place a future change lands |
| Step or leap? | the smallest move that keeps behaviour intact |
| What did I hide? | what the caller must not need to know: order, storage, transport, representation |
| What am I refusing? | the special case, flag, wrapper or abstraction you will not add |
| What proves it? | the check that fails if the answer is wrong |

An answer you cannot fill means the design is not ready, and the move is to read the code, not to write it. The gate is also the receipt's body (`references/cykeek/references/process.md` § Receipt): the same five answers, cited, before any write. Business logic and data flows live in `references/domain/domain.md`, behind a gate that keeps them shut on a landing page.

## Runtime evidence

Executable work requires an isolated development run, not just compilation or a green suite. Reuse the existing logger/native facility and schema (`references/infra/infra.md` § Logging); do not build an observability framework to satisfy this gate.

- Before running, record the development target, isolation, readiness condition, command, actual revision including local changes, unique run ID, readable log sink/query and cleanup owner (`references/cykeek/references/workspace.md` § Runs). No production target or shared user data by inference.
- Exercise the changed path with expected success and a safe controlled failure using test data. A library uses a real caller/test harness; a CLI preserves its stdout and real exit status. No destructive fault injection or synthetic log presented as execution.
- The agent and an independent reviewer inspect fresh success/failure logs matching the revision, run and operation correlation IDs; cite the exact query, paths and bounded findings. Readiness is observed, not inferred from a process starting.
- Check safe fields/redaction with non-secret test markers, concurrent operation isolation, useful error/status/duration context, preserved stdout and real exit codes. No user data or secrets may be introduced merely to test logging.
- Investigate unexpected errors and re-run the same assertion. Missing, unreadable or stale logs block acceptance; absent runtime/log capability is UNVERIFIED, never PASS. A build, mock output or old log cannot substitute.
- Keep permanent diagnostic logging; remove only temporary debugging probes. Evidence retention and independently verified cleanup follow `references/cykeek/references/workspace.md` § Retention and § Cleanup.
- Documentation-only changes record `runtime: n/a — <reason>` with their static checks; do not invent an application run or logs for prose.

## Comments

**Zero.** A source file is code and blank lines. The sentence you were about to write is the name of a function that does not exist yet: extract it, rename the symbol, or delete the code the comment apologises for.

- Counted as a comment: `//`, `/* */`, `#`, `<!-- -->`, a doc comment, a banner, `TODO`, `FIXME`, `NOTE`, `HACK`, a commented-out line or block, a changelog at the top of a file, an author or ticket note.
- Commented-out code is deleted. Git keeps the history; the file keeps nothing.
- A deferral goes where the next session reads it: a `TODO` is a row in `.cykeek/verify/<task>.md`, a shortcut is `shortcut: <limit>, <when to upgrade>` in the same ledger, a reason is one line of the reply. The review reads the ledger, never the tree for markers.
- Four exceptions, each one a thing a tool consumes: a licence header the licence text demands; a directive the file cannot work without (`// eslint-disable-next-line`, `# noqa`, `// @ts-expect-error`, `# type: ignore`, the `#!` line); a `// SAFETY:` block above a Rust `unsafe` where the crate enables `undocumented_unsafe_blocks`; a one-line `///` summary on a public Rust item, because `cargo doc` publishes it.
- The check: the review greps the added lines of the diff for comment syntax in each language touched; one hit that is not on that list is a Must fix, and the fix is a rename or a deletion, not a better comment.

## Moments

Five moments of writing code, then the untangle goal. **Naming and shape** — *when a name needs a comment, a comment explains the flow, or a reader must scroll to follow one function.* One term per concept, everywhere; a name that reveals mechanism instead of meaning is a defect even when it compiles — rename before deeper work. Write for local reasoning: a reader understands the function without loading the file. A comment is not the tool for a name that is wrong (§ Comments); when the comment grows to justify an awkward interface, fix the interface, not the sentence. Match the surrounding conventions: consistency beats preference, and surprise is complexity even when short.

**Routines** — *when a routine mixes setup, validation, computation and side effects, or one function both answers and mutates.* Small is not the metric; one level of abstraction and a small interface is — a tidy body behind a leaky signature is still shallow. Few, meaningful parameters: a clump of primitives carrying one concept becomes a type, a boolean flag is two functions wearing one name. Guard clauses flatten nesting; name the predicate instead of explaining it in a comment. Separate commands from queries — a hidden side effect in a function that "just returns" is the expensive bug. Keep the happy path readable; assert programmer assumptions and make invalid states unrepresentable rather than defended at every call site. Handle an error once, at the abstraction that can act on it, with its diagnostic context intact; retries, sleeps and swallowed exceptions are requirements the design missed — say which, then fix the design.

**Modules** — *when adding a module, layer, helper, wrapper, facade, option, argument or pattern — each one has to earn its name.* Prefer deep modules: a small semantic interface over real internal complexity; an interface that changes whenever its internals do is a pass-through, and the caller pays for it. Design the interface around what callers must know, never around how it works — setup order, modes, flags and exposed containers are complexity pushed outward. Pull complexity downward: a harder implementation behind a simpler contract is usually the better trade. Hide volatile decisions — storage shape, protocol, file format, vendor, performance trick — inside the module that owns the knowledge. Prove the addition hides more than it adds; if you cannot, delete it. Keep special behaviour in one special place, not threaded as branches through the common path. Dependencies point inward: domain and use cases never import frameworks, database, transport, UI or vendor types; adapters translate at the edge. Organise by use case or capability — `utils`, `common` and `core` are where coupling hides. **A feature owns its files:** one feature is one module or subdirectory imported by name, the entry file starts, configures and composes it and holds no feature logic, so a change to one feature edits only that feature's files and leaves the entry file's shape intact; callers use the exported surface, and no cross-feature private import, circular edge or shared mutable global is introduced. **Device access is its own boundary:** sensors, drivers, transports and the services that talk to a device live under `hardware/` beneath the owning source root, split by the device or capability the repo actually has rather than an empty `buses/`, `types/` or `utils/` tree, and each module owns opening, reading, bounds and teardown behind a small interface — opening is an explicit call with a timeout and a handleable error, never an import-time effect, and a feature imports the hardware module, not the driver library. Neither move isolates a failure by itself: a device failure that must leave the rest of the app reachable is proven by exercising it, never inferred from the file layout.

**Knowledge** — *when the same fact lives in two places, one change crosses several files, or the caller must remember something.* One authoritative source per piece of knowledge — validation, status meanings, calculations, mappings, schemas, config meaning — everything else derives from it; DRY is about knowledge, not about text that looks alike. Orthogonality: components change for their own reasons or they are one component; overlapping responsibilities are why a small change needs three edits. A typical change lands in one place; when it does not, the layout is wrong, not the task. Rule of Three: tolerate uncertain duplication twice; remove it on the third, when the real shape is known. Keep volatile decisions reversible until evidence justifies committing to a vendor, platform, schema or environment. No speculative generality: extension points and config for things that never vary have no reason to change, so they rot instead of helping. Deleting dead code has a positive return; keeping it means the next reader reads it as intent.

**Judgment** — *when the request sounds like an implementation detail, or the fix would multiply future cost.* Own the outcome: surface the tradeoff and the risk instead of blaming the tool, the framework default or the deadline. Restate the durable need before building the proposed solution. A quick fix that raises future maintenance cost is a bad bargain — leave untouched code alone and touched code better. Automate the repeated, the error-prone and the easily forgotten, and version the script. Measure before optimising. Understand a tool, a generated file or a formal method before relying on it.

**Untangle** (this section) — *when "the codebase is a mess."* A goal, not a task — run it to the end. 1 **Ask** what else is in scope besides structure — commented-out code, tests that guard nothing — and do only what was chosen. 2 **List every problem, change nothing.** For each piece ask: should these change together? There are three failures. A **hidden link**: a copy, a global set by another module, a call order callers must know. A **needless link**: a caller reaching into internals, stable code importing volatile code, a shallow module. **Surplus**: a wrapper that only forwards, config for something that never varies, dead code. Add every **special case** — an `if` for one value, a parameter for one caller, a swallowed exception, a retry or sleep, a disabled test. 3 **Redesign from first principles**, as if today's requirements were known from the start; look for the one fix behind several problems — it rarely resembles them. 4 **Fix the list.** A structural fix removes special cases on the way. Do not go bug-hunting separately. 5 **Re-check with subagents** until nothing worth fixing is left. Keep a decision log — problems first, each fix placed above the problems it solves — because compaction loses reasons, not code. Script a skeleton with the bodies removed and a dependency graph, so the whole system fits in one view. Done means: the fewest special cases remain, a typical change lands in one place, nothing imports something more volatile than itself, and intended behaviour is unchanged.

## Ladder

**When:** a change is being written, not read — the fix, the feature, the script, or the dependency choice. Read the code the change touches first. Then take the first rung that fully works:

1. **Does it need to exist?** Drop features, options and flexibility nobody asked for, and name them in one line. A vague request gets the smallest version that does the core job.
2. **Already here?** A helper, component, service or pattern in this codebase, used the way the surrounding code uses it.
3. **Standard library or platform feature?** Use it, unless the project has its own — a house component beats a native widget.
4. **An installed dependency?** Use it. Never add one for a few lines.
5. **One line a reader gets at a glance?** Then one line.
6. **Otherwise:** the minimum code that works.

Scope is every place the change must reach — callers, tests, fixtures, config, exports — and what it can break for a user: data it destroys or exposes, callers that stop working. Extra features are not scope; an unfinished caller is not lazy either, so the smallest complete change still finishes what it touches.

- The shortest working diff wins once you know everything it touches. A one-liner that needs decoding is not short.
- Deletion beats addition, and the structure already there stays: its layers, interfaces and conventions.
- Moved or merged code keeps its validation and error handling. Between two options of equal size, take the one that is correct on the edges.
- Bug fix: fix the root cause once in the shared code — the caller scan and the workaround deletion live in § Debug.
- Logic with a branch, a loop, a parser, money or security gets its check written first, watched failing, then the smallest code that passes; code written before its test is deleted. Trivial changes need none.
- A shortcut with a known limit is a `shortcut: <the limit>, <when to upgrade>` row in the run's ledger, never a comment, so "later" has a trigger the next session can grep.

Never cut to be lazy: validation at trust boundaries (assert programmer assumptions there), error handling that prevents data loss, security, accessibility, what the hardware needs calibrated, anything the user asked for.

Every reply ends with one or two lines: what you skipped or did not check, and the risk that leaves.

## Changing code

**When:** cleanup starts, a smell is named, or a rewrite is tempting. Refactoring preserves observable behaviour; feature work, migration and cleanup are separate steps — a patch that mixes them cannot be reviewed or reverted. Small, buildable, reviewable steps: a step that cannot be reasoned about locally is too big. Get a safety net first — a test, a characterization, a capture — or write the verification gap down before starting. Name the smell, apply the smallest treatment, verify, stop; neighbouring smells are not this change. Preferred moves in order: rename, extract, inline, move, split phases, encapsulate mutation, decompose conditionals, remove duplication — a pattern comes after the simple move fails. Stop when the named smell is gone and further cleanup would be speculative; write the remaining smell down instead of hunting it.

| Smell | Move |
| --- | --- |
| long routine, large class, long parameter list, primitive obsession | extract, split phase, parameter object, value object |
| switch on type, repeated type codes | isolate the decision, then polymorphism or a table |
| one change edits many files | move behaviour and data to the owner of the change |
| dead code, a wrapper that only forwards, an extension point nothing varies | delete or inline |
| train-wreck navigation, private knowledge, a middle man | hide the delegate, move behaviour, remove the middle man |

## Debug

**When:** something is broken and the cause is not yet named — a failing test, a crash, a wrong result, a UI that misbehaves. The law is one line — **no fix before the cause is named** — because a symptom fix is a second bug waiting for its own report. The order is reproduce, locate, explain, fix, verify.

1. **Reproduce.** Find the smallest command, input or URL that fails, with its exact output, and run it twice. A failure that cannot be reproduced is not yet a bug: say so and ask for the case that fails, rather than reasoning about code that has not failed.
2. **Locate.** Read the failing code before its neighbours. Bisect one variable per run: by input (half the data), by commit (`git bisect` when the failure predates this change), by layer (stub the boundary and see which side lies). Never change two things in one run — the result proves nothing about either.
3. **Explain.** One sentence naming the mechanism, with a file and a line: "the listener registers twice because StrictMode mounts the effect and nothing cleans it up (`useFeed.ts:42`)". If the sentence contains "somehow" or "probably", the phase is not done — go back to Locate.
4. **Fix and prove.** The smallest change at the cause. Then the failing case passes **and** its neighbours still pass — the same command, quoted. When the cause sits in shared code, grep every caller first, fix the root cause once in the shared code, and delete the code that existed only to work around the symptom.

**When no cause is found.** After the budget — three rounds — stop. Report what was ruled out, what remains untested, and the one observation that would decide it, then ask. Do not harden the symptom, do not add a retry to silence it, and do not ship a guess wrapped in a confident sentence.

**On Windows.** A crash, hang or bugcheck is a dump problem before it is a code problem: `references/windows/windows.md` § Debugging holds the ladder, the normalization and the ten triage rows, and a mechanism named before the dump's kind, symbols and build are known is the guess this section refuses.

Four rules that hold in every phase: **condition-based waiting** — never sleep and hope: wait for the condition, with a timeout that names what never arrived. **Defence in depth is not a fix** — a guard at the boundary is worth adding beside the cause fix, never instead of it. **Trace, do not guess** — boundary evidence beats three hypotheses; keep permanent diagnostic logging and remove only temporary probes. **Symptoms name the phase** — a crash is usually Locate work; a wrong number is usually Explain work; match the phase to the symptom before spending a round.

## Rust

**When:** the tree holds a `Cargo.toml`, a `.rs` file is read or touched, or the user asks for Rust. The gate comes first, then four commands, then the rules by ID. A crate, a binary and a workspace take the same gate; a workspace adds one answer — which member owns the change. A window is a different hub: `references/gpui/gpui.md` owns a GPUI view, token and frame, `references/rune/rune.md` owns a Rune one, and this section stops at the crate. The crate's domain — why the compiler refused, which mutability primitive, what an async task may hold, the FFI boundary — is `references/rust/rust.md`, which cites this section's loop and IDs and repeats neither.

### The build loop

Four commands, in this order, before any Rust code is handed back. Fix what they report; a warning you silenced is a rule that stopped running.

| Run | Catches | Green does not prove |
| --- | --- | --- |
| `cargo fmt --check` | formatting, and every file the formatter would rewrite | the code is idiomatic |
| `cargo clippy --all-targets --all-features -- -D warnings` | idiom, needless allocation, an `as` that loses data — on tests, benches and examples too | behaviour |
| `cargo test` | the behaviour you asserted | the behaviour you did not |
| `cargo doc --no-deps` | broken intra-doc links, a public item nobody can find | the docs are true |

Libraries run all four. A binary or an app runs three and adds a run: the command, its exit code, the first wrong line of its output quoted (`references/cykeek/references/workspace.md` § Runs). A green build is neither a V case nor a run.

### Lints

- Fix the lint. Silence it only where it is wrong, with `#[expect(clippy::x, reason = "…")]` on the narrowest item — `expect` warns again when the lint stops firing, so the suppression removes itself.
- `#[allow]` belongs to generated code and macro output, never to hand-written code.
- Never `#![deny(warnings)]` in source: the next toolchain adds a warning and the build breaks. Warnings-as-errors live in CI as `-- -D warnings`.
- Configure lints once, in `Cargo.toml` `[lints]` or `[workspace.lints]` — not as attributes scattered per crate.
- `expect` needs `rust-version = "1.81"` or later. Below it, upgrade the toolchain; an `allow` with no reason is how a lint stops running.

### The API, one line each

- Public functions take `&str`, `&[T]`, `impl AsRef<_>` or `impl IntoIterator<Item = _>` — never `&String` or `&Vec<T>`.
- No `bool` parameter in a public signature: two functions, or an enum.
- Every public type derives `Debug` and the common traits that apply; a hand-written `Ord` ships with matching `PartialEq` and `Hash`, or it lies.
- Errors implement `Error + Display + Send + Sync + 'static`; `thiserror` in a library, `anyhow` at the top of a binary.
- No `.clone()` whose only job is to satisfy the borrow checker — restructure the ownership, or take a reference.
- No glob imports, no prelude of your own, no third-party type in a public signature.
- Public items carry a one-line summary and `# Errors` / `# Panics` where they apply.
- Put the invariant in the type — newtype a `String` when two of them are not the same thing — rather than defending it at every call site.

### Unsafe, by ID

Every `unsafe` block is one of three things: an abstraction safe code cannot express, a foreign call, or the hardware. A review cites the ID, never a feeling.

| ID | Checks |
| --- | --- |
| `rust/unsafe-safety-09` | the block carries `// SAFETY:` naming the invariant that holds |
| `rust/unsafe-safety-10` | an `unsafe fn` carries `# Safety` listing what the caller must uphold |
| `rust/unsafe-safety-05` | a `Send`/`Sync` impl has an argument, and it is in the `// SAFETY:` block |
| `rust/unsafe-ptr-03` | `PhantomData` matches what the type owns and how it drops |
| `rust/unsafe-mem-01` | `repr` is stated on anything crossing a boundary |
| `rust/unsafe-mem-06` | `MaybeUninit` is initialised before it is read, and dropped once |
| `rust/unsafe-ffi-01` | no `String` or `&str` across the boundary; lengths travel with the pointer |
| `rust/unsafe-ffi-04` | a panic cannot cross it; `catch_unwind` or abort |
| `rust/unsafe-ffi-07` | the foreign signature is quoted from its own header, with the version |
| `rust/unsafe-general-03` | no two live references alias, one of them mutable |

`unsafe` stays in the smallest module that can uphold its invariant, behind a safe API, with `unsafe_op_in_unsafe_fn` enabled. Run it under Miri; fuzz a parser that reads untrusted input before shipping it.

### Crates and the workspace

- Ranges, never `*` and never a needless `"="`. Commit `Cargo.lock` for a binary, leave it out for a published library.
- Audit before adding: `cargo tree --duplicates`, `cargo deny check`, `cargo udeps`, `cargo audit`. A dependency without a version, a licence and a reason is a decision nobody made.
- Features are additive and bare-named (`std`, `serde`, `test-util`): never gate a struct field or a trait method; put fakes behind `test-util`.
- A workspace is what the manifest already says: `[workspace]` with members under `crates/<name>/`, and a `lints/` member when the project ships its own clippy config. A new crate is a member, not a second `target/`.
- State the MSRV and the edition; do not inherit either by accident. A new crate takes the latest stable edition.
- `target/` is build output: never committed, never copied, never read in place of a result (`references/cykeek/references/workspace.md` § The tree).

### Tests

- Unit tests in `#[cfg(test)] mod tests { use super::*; }` for private internals; integration tests in `tests/` for anything reachable through the public API — prefer `tests/` when either would do.
- Doc examples are tests: a `///` block that does not compile fails the build, so write the one a reader will copy.
- Pin current behaviour with a test before changing a module that has none.
- Assert properties — a round trip, monotonicity, idempotence — not implementation shape. A test that changes when a private helper is renamed guards nothing.
- A failing test comes before the fix; a fix without one is a symptom waiting for its second report (§ Debug).
## React

**When:** writing, reviewing or refactoring React or Next.js for performance. Ordered by impact — waterfalls and bundle size beat micro-optimisations every time.

**Waterfalls (biggest win).** Independent awaits go in `Promise.all` — three sequential fetches are three round trips. Defer `await` into the branch that needs it; check a cheap synchronous condition before an async flag. Start independent work immediately and await later, especially in route handlers and server actions. Server components render sequentially: parallelise by composing, not by awaiting siblings in the parent. Split slow data behind a `<Suspense>` boundary so the shell paints immediately.

**Bundle.** Import from source, not barrel files: icon and component libraries can cost 200–800ms per cold start through re-exports; in Next.js 13.5+ `optimizePackageImports` handles it — elsewhere, deep imports. Lazy-load heavy components (`next/dynamic`, `ssr: false` for client-only) and defer analytics, logging and error tracking until after hydration. Keep import paths statically analysable — a path built from a variable forces the bundler to include everything. Preload on intent — hover or focus — when the bundle is expensive.

**Server.** Authenticate and authorise **inside** every server action; they are public endpoints — never rely on middleware or layout guards alone. Pass only the fields the client uses across the RSC boundary; serialisation is page weight; derive in the client rather than sending both raw and transformed copies. No mutable module-scope state for request data — server renders run concurrently and it leaks between requests. `React.cache()` deduplicates per request; an LRU cache deduplicates across requests. Hoist static I/O — fonts, templates, config — to module scope so it loads once, not per request. `after()` for logging, analytics and cleanup, so the response is not blocked.

**Client and re-renders.** Derive state during render; never mirror props into state or set state in an effect for a derived value. Never define a component inside a component — it remounts on every render and destroys focus and state. Functional `setState` updates avoid stale closures and unstable callbacks. Lazy-init expensive state with a function. Narrow effect dependencies to primitives; subscribe to a derived boolean, not a continuously changing number. Put interaction logic in the event handler, not in state plus effect. Split a hook or effect that combines independent concerns so each recomputes alone. `useTransition` for non-urgent updates; `useDeferredValue` for expensive derived renders. Do not wrap a one-line primitive computation in `useMemo` — the hook costs more than the expression. Passive listeners for touch and wheel; one shared listener per event, not one per component.

**Rendering.** Animate the SVG **wrapper**, not the `<svg>` itself. `content-visibility: auto` for long lists; virtualise past ~100 rows. Hoist static JSX out of the render path. Stable keys, explicit image dimensions, `defer`/`async` on scripts.

**JavaScript.** Avoid layout thrashing: batch reads, then writes. `Set`/`Map` for repeated lookups; index maps instead of repeated `find`; one pass instead of chained iterations; `toSorted()` over mutating `sort()`; hoist `RegExp` construction.

**Before committing.** Lint, accessibility, bundle size and architecture, in that order — then a regression check on what changed. If the project has its own check script, run it; never install a toolchain just to verify.

## Tests

**A test is a claim about behaviour that fails when that behaviour regresses.** One that cannot fail is a demo.

| Level | Guards | How many |
| --- | --- | --- |
| unit | one function's contract, every branch and edge | many, fast |
| integration | the seam — a database, an HTTP boundary, a migration | some |
| end-to-end | the path a user takes, twice at most | few |

- The name is the assertion: `rejects_an_expired_token_when_the_clock_moves` survives the failure output; `test_login_2` does not.
- Arrange, Act, Assert, three blocks, one behaviour — a failure names one thing.
- The edge table, every time: empty, zero, one, the boundary, the last item, non-Latin text, a very large value, absent, the wrong type.
- Deterministic: no `sleep`, no network, no real clock, no unseeded random. A flaky test is a failing test.
- Mock the boundary, never the subject — a test that mocks its own function tests the mock.
- A bug fix opens with the test that reproduces it, and that test stays after the fix.
- A plan, when the suite is the deliverable, names scope, the risk it buys down, the data and environment, and the exit criteria — every critical path passes, no high or critical bug open.
- Coverage is a smoke alarm, not a target; prune by § Release below.

## Migration

**A migration is a sequence of reversible states, not one big edit.**

1. Inventory first: every call site, the locked version, the API that moves, the test that covers it. A file you did not grep is a site you did not migrate.
2. One path per module: the new code sits beside the old — a wrapper, a shim, a flag — both tested; the old goes in its own commit.
3. A characterization test freezes today's behaviour, so "same output" is a measurement, not an opinion.
4. Then the codemod, then a person: mechanical renames by tool, the risky list read by eye; the `TODO(migration)` queue is empty before the flag comes out.
5. Schema follows expand → migrate → contract (`references/infra/infra.md` § Release); a column rename is add → copy → switch → drop.
6. A migration that touches forty files stops and ships four.
7. Rollback per slice: flag off, shim out, the deleted code still in history.
8. Risky means auth, money, a data write, a public API or a build config — those never auto-migrate.

## Versioning

**A version is a promise about what a consumer must change, not a label for how much work happened.** The field holds `1.4.2` — three integers, no `v`, no `1.4`, no `1.4.2.0`.

**The gate — five answers, one line each, before a number moves.**

| Ask | Answer by naming |
| --- | --- |
| What is the public surface? | the thing another person or system depends on, written where they can read it |
| What did this change do to it? | added, fixed or broke — against that surface, not the diff size |
| Which number follows? | the single bump the delta forces, from the table below |
| Where is the one source? | the file that holds it; every other copy is derived or deleted |
| What proves the release? | the tag, the changelog line, and the old → new pair |

**The rules**, compressed from the spec: declare the surface first, then `X.Y.Z` as integers with no leading zeros and numeric order — `1.9.0 < 1.10.0`. A released version is immutable: fix forward with a new number, never republish or move a tag. `0.y.z` is initial development and promises nothing; `1.0.0` defines the API, and every later bump is judged against that surface. PATCH fixes wrong behaviour behind the same surface. MINOR adds compatibly, or marks something deprecated, and resets patch to 0. MAJOR changes the surface incompatibly and resets minor and patch to 0. A pre-release is `-` and dot-separated ASCII alphanumerics or hyphens, non-empty, with no leading zero in a numeric identifier, and it sorts below its release. Build metadata is `+` and is ignored by precedence: `1.0.0+a` and `1.0.0+b` are equal. Precedence compares major, minor and patch numerically, then identifiers left to right — numeric identifiers numerically, alphanumeric ones in ASCII order, numeric below alphanumeric, a larger set above its prefix.

`1.0.0-alpha < 1.0.0-alpha.1 < 1.0.0-alpha.beta < 1.0.0-beta < 1.0.0-beta.2 < 1.0.0-beta.11 < 1.0.0-rc.1 < 1.0.0` — `beta.11` above `beta.2` because numerics compare as numbers; a string sort gets this and `1.10.0` wrong.

**The surface, by project.** SemVer assumes a library; every project has one, and it is whatever someone else must change to keep working.

| Project | The public surface |
| --- | --- |
| Package, crate, library | exports, signatures, types, feature flags, MSRV, supported platforms |
| CLI | subcommands, flags, exit codes, stdout format, config keys and defaults |
| Service or API | routes, methods, request and response schemas, auth, error codes, rate limits |
| Website or page | URLs, form field names, query parameters, integration hooks, structured data |
| Dashboard or app | workflows, saved and imported data shapes, deep links, shortcuts, storage keys |
| Windows or native app | package identity and family name, file associations, protocol activations, app-data schema, update channel |

**The bump, decided.**

| Delta | Number |
| --- | --- |
| remove or rename an export, route, flag, config key, column or storage key | MAJOR |
| change a default, tighten validation, or drop an OS or runtime you supported | MAJOR |
| change stored data without a migration that reads the old shape | MAJOR |
| add an optional route, flag, parameter or import that changes nothing by default | MINOR |
| mark something deprecated while it still works | MINOR |
| fix wrong behaviour behind the same surface | PATCH |
| refactor, dependency bump or performance work with no surface change | PATCH |
| docs, tests, CI or a build script only | no release |

**Deprecation is a minor, removal is a major** — docs and changelog first, one minor that still works, then remove. Removing what you deprecated in the same release is a broken promise, not a versioning slip.

**The mechanics.** One source of truth (`package.json` `version`, `Cargo.toml` `[package] version` or `version.workspace = true`, .NET `<Version>` in `Directory.Build.props`), everything else derived. The tag carries the `v`, the version does not: `git tag -a v1.4.2 -m "1.4.2"`. In .NET, `AssemblyVersion` is four-part and cannot hold a pre-release, `InformationalVersion` carries `1.4.2-rc.1+sha`, and MSIX `Identity Version` is four parts with the last fixed at 0, only ever rising — a package version, not this one. Pre-releases publish to a pre-release dist-tag, never `latest` (`npm publish --tag next`). The changelog holds one section per version, newest first, grouped Added / Changed / Fixed / Deprecated / Removed / Security, with the date.

**Traps.**

- `SV-01` a version list sorted as strings — `1.10.0` before `1.9.0`; compare parsed integers.
- `SV-02` `v1.2.3`, `1.2` or `1.2.3.4` stored as the version — the field holds `1.2.3`; the first is a tag name and the rest are other versioning schemes.
- `SV-03` `01.2.3`, or `-rc.01` — leading zeros are invalid in the core and in a numeric pre-release identifier.
- `SV-04` build metadata deciding order — `+2` does not outrank `+1`; two versions that differ only there are equal.
- `SV-05` a major bump for a refactor, a rename no consumer sees, or a docs change — the number stops meaning anything.
- `SV-06` a breaking change in a patch "because it is small" — release the major, or restore compatibility in a patch and warn.
- `SV-07` a pre-release as `latest`, or one `-rc` identifier reused for different content.
- `SV-08` the file, the tag, the changelog and the artifact disagreeing — the release failed, whatever the code does.

**Never** a number with no declared surface, a released number reused, a major for appearances, a patch for a break, or a pre-release on `latest`.

## Release

**When:** the work will face real traffic, real failure, or when a test suite has grown beyond what it guards.

**Design for failure.** Assume every dependency fails slowly, partially, and for longer than expected: queues, caches, callers, timeouts, bad data. Bound every outbound call, wait, retry, queue, pool, cache, log, result set and payload — unbounded is the default if you do not decide it. Retry only when it is safe, bounded, backed off and jittered; never retry a permanent failure, and never stack retries into a storm. Isolate with circuit breakers, bulkheads, fast failure, separate pools and degraded modes, and keep a deterministic cleanup path. Validate external input and responses before trusting them; bad data poisons caches, queues and downstream state. Make deployment, startup, health, observability, configuration, rollback and restart part of the design. When traffic can concentrate through routing, retries or fan-out, add back pressure, shedding or pacing **before** the expensive work. When you add a remote call, wait, queue, pool, cache, job or large result path, define four things on the spot: its bound, its failure behaviour, its validation, and its saturation signal.

**Prune tests that guard nothing.** Keep a test only if it changes when the intended behaviour changes, and fails when that behaviour regresses; if another test already guards the same behaviour, delete the copy. Delete tests that depend on **the past** — asserting that removed code stays gone; restoring it would be a decision, not a regression. **The shape** — file layout, internal names, call order, private helpers; they fail on refactors that change nothing observable. **The framework** — that the ORM maps, the router routes, the library works. **Trivia** — getters, constants, config echoes, constructors. A test that guards no behaviour is not free: it costs runtime, and it teaches the next person to edit assertions until the build turns green.

**Measure before and after, on the release build, with a workload that looks like traffic.** A change under five percent is noise, and a profile names the function where a guess names a hunch. Fix the largest term first — an O(n²) loop beats micro-optimizing its body — and keep the benchmark that proves the win.

**The changelog is the release, in prose.** `CHANGELOG.md` keeps an `[Unreleased]` block and, per release, the date and six headings — `Added`, `Changed`, `Deprecated`, `Removed`, `Fixed`, `Security`. Generate from `git log --no-merges` or Conventional Commits, then edit: a parser writes "update stuff", the note says what a consumer must do differently. Link the PR or issue, put a breaking change beside its migration guide in the same entry, and keep an empty heading rather than dropping it. A released section is immutable; fix forward.

<!-- source: untangle-codebase, the-pragmatic-programmer, refactoring, refactoring-guru, clean-code, code-complete, a-philosophy-of-software-design, clean-architecture, working-effectively-with-legacy-code; obra/superpowers (MIT) — systematic-debugging, root-cause-tracing, defense-in-depth, condition-based-waiting; vercel-react-best-practices, react-doctor; release-it, prune-tests; morganlinton/BeautifulRust (MIT) — rust-best-practices § 2, § 8, § 11, § 13; actionbook/rust-skills (MIT) — unsafe-checker rules, m01–m15; semver.org 2.0.0 (CC BY 3.0); keepachangelog.com (CC BY 4.0); glincker/claude-code-marketplace (Apache-2.0) — unit-test-generator, qa-engineer, changelog-generator, code-migrator, performance-optimizer; Runtime evidence and durable debug logging: original workflow contract, with logging mechanics owned by references/infra/infra.md § Logging -->
