# Rust

**Index** — Read this first · Ownership · Mutability · Async · Types · Performance · Unsafe and FFI · Errors · Domains · Traps · Routes · Done. Read the sections the routing row names, not the file.

**When:** a `Cargo.toml`, a `.rs` file, or a Rust question past the build itself. `references/code/code.md` § Rust owns the gate, the four commands, the lints, the API lines, the ten unsafe IDs and the tests, and none of that is repeated here. This hub owns the domain under them: why the compiler refused, which mutability primitive, what an async task may hold, how the boundary is crossed. A question answered from this file without the four commands run is a guess.

## Read this first

- **The corpus behind this hub is installed depth:** `rust-skills`, 39 sub-skills and 24 reference files. The routing row names `rust-skill`; when it is absent nothing here breaks, and when it is present it is read for the topic this hub sends you to, never end to end.
- **The E-code is the fingerprint.** `cargo check` prints `E0597` and a span; the code selects one row of § Ownership. A fix that does not name the code is a fix to a different error.
- **Pin the edition, the MSRV and the dependency set** in `Cargo.toml` (`edition`, `rust-version`), in one place. A suggestion that needs a newer compiler than the manifest allows is a second decision, not a detail.
- **Never answer from a recalled signature.** The installed `.d.ts` equivalent here is the crate's own docs: `cargo doc --no-deps -p <crate>`, or `cargo info <crate>` for the version that is actually resolved.

## Ownership

The borrow checker is a design review, not an obstacle. Each error names what the code is trying to do that the type does not allow; the fix is a restructure, and the restructure is cheaper than the clone it replaces.

| Code | What the compiler is saying | The fix |
| --- | --- | --- |
| `E0382` | a value is used after it moved | borrow instead of moving, reorder so the last use really is last, or clone the one small value crossing the boundary — never the container |
| `E0499` | two mutable borrows alive at once | split the struct (`split_at_mut`, two fields), or sequence the two writes |
| `E0502` | an immutable borrow is alive while a mutable one starts | `entry()` instead of get-then-insert, compute the key into an owned value first, end the read's scope |
| `E0506` | assigning to a place while it is borrowed | end the borrow's scope first, or assign through a `let` the borrow does not touch |
| `E0515` | returning a reference to a local | return owned data, or take the buffer as `&mut` and write into it |
| `E0596` | mutating through a shared reference | the caller needs `&mut`, or the type needs interior mutability (§ Mutability) |
| `E0597` | a borrow outlives the value it points at | own the value, move it into the owner, or name one lifetime parameter and tie both sides |
| `E0716` | a temporary is dropped while borrowed | bind it to a `let` on the line before |
| `E0106` | a lifetime is missing from a signature | usually the data should be owned; when it should not, name one lifetime and use it in and out |

- A `.clone()` added to satisfy the compiler is the question the compiler asked, unanswered. Answer it, or write down why the copy is the design.
- `Rc<RefCell<T>>` in a type that is not a graph: the borrow checker was right about the graph. Re-draw the data as an arena, a handle, or an owned tree.
- `'static` is a statement about storage, not about importance: a leaked literal yes, a reference to a local no. `Box::leak` per request is a leak with a nicer name (RS-10).
- Return `impl Iterator<Item = T> + '_` instead of collecting into a `Vec` to hand back; the caller decides whether it needs the allocation.
- A borrow ends at its last use. When the error says the borrow is still alive, look at the line after the one the span points at.

## Mutability

| Primitive | Use when | The cost |
| --- | --- | --- |
| `Cell<T>` (Copy, or `take`/`replace`) | a flag, a counter, a small Copy value in a single-threaded type | no references out; a `Cell<Vec<_>>` is a worse `RefCell` |
| `RefCell<T>` | one thread, runtime-checked borrowing, a value that genuinely changes through `&self` | a second borrow panics at runtime, not at compile time; never across `.await` |
| `Mutex<T>` | shared mutable state across threads, short critical sections | blocking; poisoning; contention shows up only under load |
| `RwLock<T>` | many readers, rare writers, reads long enough to matter | writer starvation on some implementations; measure before trusting it |
| `OnceLock` / `OnceCell` | set once at startup, read forever | an unset read is an `Option` the caller must handle |
| atomics | counters, flags, handoff of one value | every read is a memory ordering decision: `Relaxed` for a statistic, `Acquire`/`Release` for a handoff, `SeqCst` only when proven necessary |
| `ArcSwap` / typed `Arc` swap | read-mostly configuration swapped at runtime | one allocation per swap; readers never block |

- `borrow_mut` while a `borrow` is live is a runtime panic inside a `catch_unwind`-free path: use `try_borrow_mut` at a boundary that can report an error.
- A `MutexGuard` is not `Send`: scoping it is not a style preference, it is what makes the future `Send` (§ Async).
- Poisoning is a decision: `unwrap` propagates the panic's effect, `.into_inner()` recovers a value that may be half-written. Pick one per type and state it.
- Shared mutable state that must be coordinated is usually a message: a channel removes the lock and the ordering question with it.
- `Send`/`Sync` reasoning belongs in the type's doc when the `unsafe impl` is there (§ Unsafe and FFI, `references/code/code.md` `rust/unsafe-safety-05`).

## Async

| Shape | Primitive | Never |
| --- | --- | --- |
| I/O-bound work on one task | `.await` on a cancellation-safe future | a blocking call; `std::fs`, `std::thread::sleep`, a CPU loop |
| CPU or blocking call inside a handler | `spawn_blocking`, or a dedicated thread with a channel | running it on the runtime's worker |
| fan-out with a limit | `for_each_concurrent(N)`, `buffer_unordered(N)`, `JoinSet` | an unbounded `join_all` over user-sized input |
| first result wins | `select!` over cancellation-safe futures, or spawn + `abort` | a future whose drop loses half-written state |
| every result matters | `join!`, `try_join!` when one failure ends it | discarding a `JoinHandle`'s error |

- **No guard across `.await`.** A `std::sync::MutexGuard` makes the future non-`Send`; a `tokio::sync` guard may cross an await but serializes every waiter and deadlocks when the holder awaits on something that wants the same lock. Scope it, or restructure so the lock is not needed for the await's duration.
- **`spawn` requires `'static + Send`.** Clone `Arc`s into the task; a borrowed slice means the task belongs in the same scope, awaited.
- **`select!` cancels the loser at the await point.** Only race futures that are cancellation-safe: no partial write, no half-consumed stream. If one is not, spawn it and abort explicitly.
- **Bounded queues are the backpressure.** An unbounded channel converts overload into memory growth; the send awaits when full, and that is the feature.
- **Shutdown is a token and a `JoinSet`.** Drop without awaiting loses the error, and a task with no shutdown path keeps the process alive.
- **Every external call gets a timeout.** `tokio::time::timeout` at the boundary; a retry needs a budget and a backoff, or it is a load amplifier.
- **A `Stream` is not an `Iterator`:** `StreamExt` combinators for the async half, and `tokio_stream::iter` when the source is sync.
- **Custom synchronization gets `loom`:** model the interleavings in a test, or the ordering is a hope.

## Types

- **Newtype the invariant.** A private field, a constructor returning `Result`, and every use goes through the type. Two `String`s that mean different things are two types, not two variable names.
- **Typestate for a protocol.** A builder whose state is a type parameter makes an out-of-order call a compile error; the runtime check it replaces was the bug report waiting to happen.
- **`PhantomData<fn() -> T>` for covariance with no ownership** (a marker, a lifetime carrier); `PhantomData<T>` only when the type really drops a `T`. The wrong one is either a variance bug or a `dropck` surprise.
- **`Pin` is for self-references.** A type is `Unpin` unless it contains `PhantomPinned`; store the future with `Box::pin` or `pin!` on the stack, and project fields only through a documented `unsafe` projection with an ID.
- **const generics for the length in the type** (`[T; N]`, `ArrayVec<T, N>`); they buy a compile-time check and a monomorphized copy — no runtime cost, some binary size.
- **`macro_rules!` before a proc-macro.** A macro is compile-time API; a proc-macro is a second crate, a build dependency and a compile-time cost. Prefer a generic function, then a declarative macro with `$crate` paths, then the proc-macro.
- **`#[non_exhaustive]` on a public enum or struct** buys the next variant without a breaking change; a `match` outside the crate then needs a wildcard, which is the point.
- **Parse at the edge.** Convert untrusted input into a type that cannot be invalid on the first line of the module, not with a check on every use.
- **A resource that must be closed is a type, not a convention:** `Drop` closes on every path including `?`, a typestate (`Open`/`Consumed`) makes a use-after-close a compile error, and `#[must_use]` catches the handle that was dropped unclosed.

## Performance

- **Measure in `--release`, with a baseline.** Criterion with `black_box` on both sides; a microbenchmark of code that never runs is a number about nothing.
- **Allocation in a hot loop is the finding.** `with_capacity`, reuse a buffer, `SmallVec` for the small case, `write!` into a `String` you already own.
- **A clone in a hot path is a question:** does a borrow work, does `Cow` defer the copy, does the caller need ownership at all.
- **False sharing:** independent counters on one cache line (64 bytes on x86-64, 128 on some ARM cores) serialize each other. `#[repr(align(64))]` around the hot field, or one accumulator per thread summed at the end.
- **Bounds checks disappear when the index does:** `iter()`, `zip`, `chunks_exact` and `windows` carry the length in the type; `get_unchecked` is legal only inside an `unsafe` block with an ID and a proof the index is in range.
- **`#[inline]` matters across crates in a hot path**, not inside one; `#[inline(always)]` on a large function is a binary-size bet that usually loses.
- **The hasher is a decision:** the default `SipHash` resists collision attacks; `FxHashMap`/`ahash` are for keys you control, and the difference only shows with many keys.
- **IO is batched:** `BufWriter`, one `write_all`, `read_to_end` with a capacity hint; a syscall per item is the cost, not the parsing.
- **Profile with `cargo flamegraph`, `dhat` or `heaptrack`** before optimizing: the hot function is rarely the one being read.
- **A generic or iterator chain costs what the loop costs** after monomorphization, so measure before hand-rolling it; the abstraction is free until the benchmark says otherwise, and then the number says which line.

## Unsafe and FFI

The ten block-level IDs live in `references/code/code.md` § Unsafe, by ID, and a review cites them. This section adds only what a boundary crossing changes.

- **`#[repr(C)]` on everything that crosses**, `#[repr(transparent)]` for a newtype over a C type; a Rust struct's layout is not a promise the other side can read.
- **No Rust type with a destructor crosses by value.** `String`, `Vec`, `Box`, a trait object: all are Rust-side types. `Box::into_raw` / `from_raw` in pairs, or a `CString` for a borrowed NUL-terminated string.
- **A panic must not cross.** `catch_unwind` at the boundary and translate it to an error code, or build with `panic = "abort"`; an unwind out of an `extern "C"` function is an abort, not an error the caller can handle (`references/code/code.md` `rust/unsafe-ffi-04`).
- **Strings travel as pointer plus length**, never as a NUL assumption; never assume the other side's bytes are UTF-8 — validate, or keep them `[u8]`.
- **C errors are return codes.** Check immediately (before any other call touches `errno`), map to a typed `Result`, and do not panic on the error path.
- **A callback needs a lifetime contract:** `Box<dyn Fn>` behind a user-data pointer, freed by the side that allocated it, never called after free. Write that sentence in the `// SAFETY:` block.
- **Bindings are generated, not hand-typed:** `bindgen` for C headers, `cbindgen` for exported Rust, `cxx` for C++ (which bridged the exception question) — and the header version is quoted with the revision.
- **Prove the UB fix, not the test pass:** `cargo miri test` for the safe Rust paths, an address sanitizer for the FFI seam, `unsafe_op_in_unsafe_fn` on in the crate root.

## Errors

- **Library: an enum per module with `thiserror`**, `#[from]` only at the leaf conversion, `#[non_exhaustive]` so a new variant is not a breaking change.
- **Binary: `anyhow` with `.context()` naming the operation** that failed — "reading /etc/app.conf", not "io error".
- **No `String` and no `Box<dyn Error>` in a public signature**; the caller gets a type it can match on.
- **`Option` is absence, `Result` is failure.** `unwrap_or_default()` on a `Result` deletes the reason and leaves the default; on an `Option` it may be exactly right.
- **`unwrap`/`expect` only on a proven invariant**, with a message that states the proof; anywhere on a request path it is a 500 waiting for load (RS-02).
- **Convert at the boundary, not in the middle:** parse into the domain type once, then trust it, rather than re-validating at each call.

## Domains

One decision per domain; the routing row sends the topic to `rust-skills` when it is installed, and this line is the rule it must not contradict.

| Domain | The decision |
| --- | --- |
| web (axum, actix) | handlers return `Result<T, ApiError>`; extractors do the parsing; state is a cheap `Arc` clone; one error type implements the response, so no handler formats a status by hand |
| database (sqlx, diesel, sea-orm) | the transaction boundary is the use case, not the query; migrations are forward-only and numbered; the pool size is bounded by the database's connection limit, not by the runtime's worker count |
| observability (tracing, OTel) | spans with fields, not formatted strings; one span per boundary, no secrets or PII; the exporter is configured once, not per module |
| auth (JWT, API keys) | pin the algorithm and reject `none`, verify `exp`/`nbf`/`aud`/`iss`, compare secrets in constant time, rotate with a `kid`; store a hash, never the key |
| cache (redis, in-process) | TTL with jitter, single-flight for a miss to stop the stampede, keys namespaced by version, short negative caching; a write invalidates its key |
| middleware (tower) | one layer per concern, ordered CORS → auth → rate limit → body limit; a layer is a `Service`, so it must not buffer the body twice |
| actor | a bounded mailbox, no `.await` on a slow dependency inside a handler that others wait on, supervision with backoff, messages own their data |
| embedded (`no_std`) | no allocation in an ISR, critical sections through `critical-section`, atomics only on a target that has them, `defmt` instead of `println!` |
| ebpf | loops must be provably bounded for the verifier, map sizes fixed at load, no floating point, 512 bytes of stack, tail calls counted against the program limit |
| gpu (cudarc) | the transfer is the cost — batch and pin it; kernels check bounds, and the host synchronizes once at the end of the batch |

## Traps

| ID | Symptom | The fix |
| --- | --- | --- |
| `RS-01` | a `.clone()` appears every time the borrow checker complains | restructure (§ Ownership) — the clone compiles the bug |
| `RS-02` | `unwrap`/`expect` on a request path | a typed error and `?`; panic only on a proven invariant |
| `RS-03` | `String` parameters where a `&str` would do | `&str` or `impl AsRef<str>`, and the caller keeps ownership |
| `RS-04` | `for i in 0..v.len()` with `v[i]` | `for item in &v`, `iter_mut`, or `zip` — the bounds check goes with the index |
| `RS-05` | `as` casts between integer widths | `try_into()?` or `From`, so truncation is a compile-time question |
| `RS-06` | a guard held across `.await` | scope it before the await (§ Async) |
| `RS-07` | an unbounded channel between producer and consumer | a bounded one, or the memory growth is the load test |
| `RS-08` | `tokio::spawn` with the handle dropped | a `JoinSet` and a shutdown token; an unobserved task hides its error |
| `RS-09` | `mem::transmute` for a numeric or pointer cast | `to_bits`/`from_ne_bytes`/`bytemuck`, which state the layout |
| `RS-10` | `Box::leak` per request | an arena owned by the request, or an owned buffer |
| `RS-11` | `Regex::new` inside a loop or a handler | a `OnceLock<Regex>` built once |
| `RS-12` | `format!` in a hot log path | structured fields, or a level check before the formatting |

## Routes

Nine of the 39 sub-skills are depth, not decisions a hub can carry. Read them installed; nothing here depends on them.

| Skill | Why it is a route |
| --- | --- |
| `rust-skill` | the router this hub replaces; read it only to find a sub-skill by trigger |
| `rust-skill-index` | the corpus's own table of contents |
| `rust-ecosystem` | crate catalogues age faster than the lockfile; the resolved version wins |
| `rust-learner` | how to learn Rust, not how to ship it |
| `rust-testing` | `references/code/code.md` § Tests owns the decisions here |
| `rust-distributed` | consensus and two-phase commit are architecture, and `references/domain/domain.md` owns the data systems |
| `rust-coroutine` | nightly generators; a stable answer is a `Stream` |
| `rust-dpdk` | packet processing on a specific hardware stack |
| `rust-xacml` | XACML policy evaluation, which is a policy engine decision before a Rust one |

## Done

1. **Run the four commands** from `references/code/code.md` § Rust, quote their exit codes, and fix what they report — a warning silenced is a rule that stopped running.
2. **Name the mechanism, not the symptom.** "Entry API instead of get-then-insert" passes; "it compiles now" does not.
3. **A test that fails before the fix** for a borrow, a boundary or a trap; the diff alone does not prove the behaviour.
4. **Report** the E-code, the section cited, what is still `unsafe` and under which ID, and what could not be checked.

**Never** — a clone added to satisfy the borrow checker; `unsafe` without an ID; a panic across an FFI boundary; `unwrap` on request data; an unbounded queue; `mem::transmute` for a cast; a fix that does not name the E-code.

<!-- source: huiali/rust-skills (MIT) — 39 sub-skills, 13,400 lines, and 24 reference files, 6,478 lines, distilled to decisions; 30 absorbed, 9 routed. Language rules from the Rust reference and the compiler's error index at doc.rust-lang.org. -->
