# REA development — owning boundaries, independent proof

**Index** — Scope · Bug fixes · Analysis optimization · Reuse lessons · Tool design · CI and tests audit · Measurement · Changelog. Read only the sections the task needs.

## Scope

Use for development of investigation tools, providers and their workflows, not permission to run an unknown target. `references/code/code.md` owns the coding gate and debugging sequence; `references/cykeek/references/process.md` owns the work loop; `references/rea/references/rea-evidence.md` owns investigation provenance and evidence claims.

- Route an observed wrong result to Bug fixes; concrete analysis cost to Analysis optimization; a public contract to Tool design; suite/workflow protection to CI and tests audit; release prose to Changelog.
- Investigation does not authorize implementation. Development does not authorize target execution, a live PR edit, merge, tag, push or publication. Follow the assigned scope and existing consent.
- Use the checkout's current commands, toolchain and ownership rules. Upstream scripts, provider names, release labels, branches and temporary paths are examples, not portable requirements.
- Report reproduced defects, demonstrated costs, supported limitations, opportunities and unknowns separately. Stop when the assigned behavior is verified or remaining benefit is speculative.

## Bug fixes

Start with the result the user actually received. Trace inward through the served schema, validation, admission, provider/session state, error projection and result delivery until the producer deciding the wrong fact is identified.

- Shared boundaries own carriage, formatting and enforcement; producers own lifecycle outcomes, measured limits, identity and actionable next steps. A downstream rewrite cannot recover an unrecorded fact.
- Search parallel factories, duplicated decisions and affected callers. Reproduce sibling failures before grouping them under one cause; matching text alone proves nothing.
- Write the regression first. Show that it fails on the base revision for the reported cause, not missing setup or an unrelated error.
- Obtain expected values independently: fixed facts, observed fake calls, source bytes or the served schema. Never derive expectations from the production function under test.
- Assert the broken identity, linkage, coverage, recovery, retry or side effect, not just an error flag. Prefer the public CLI/MCP task, then the owning production boundary.
- Fix once at the owner; retest confirmed siblings and consumers. Remove superseded copies, fallbacks and wrappers only after checking their consumers. Replace tests that encoded the buggy value.
- Preserve malformed-input, cancellation, cleanup, permission, capacity and target-identity tests. A smaller patch cannot omit a distinct failure contract.
- Mark previously valid calls broken by input/output changes as breaking, with migration. Report cause, owning change, sibling scope, executed checks and gaps.

## Analysis optimization

Enter only for a concrete cost target or credible performance regression. Routine cleanup needs correctness checks, not speculative benchmarks or a new cache because representations changed.

Pin the completed analyst task: required facts and relationships, detail, source Evidence, coverage and meaningful unknowns. Record baseline/candidate revisions, target digest, engine identity, options, host and public entrypoint; include a representative artifact and a small or empty case.

- Establish an independent correctness oracle before timing. Two wrappers around one faulty decoder are not independent. Preserve address widths, same-address alternatives, unresolved relationships and source linkage.
- Trace cost to its earliest owning producer. Include relevant admission, native work, parsing, lookup, projection, serialization, Evidence retention and cleanup; include discovery and extra calls when they affect completion.
- Reuse existing validated order or representation before adding an index. Push selection to the earliest capable owner without losing reachable Evidence or hiding examined coverage. Shorter output after full materialization may save neither analysis time nor peak memory.
- Add caching, sharing, batching or streaming only for identified work and an explicit maintenance/resource cost. State cache key, owner, invalidation, retained size and lifetime; include every result-affecting identity, option and version.
- Validate freshness for live state. Define retry policy for partial, malformed, transient and cancelled attempts; do not treat them as reusable success. One cancelled waiter must not invalidate a successful peer.
- Keep per-caller outcomes, producer failure context, ownership and capacity charges until shared work and cleanup settle. Exercise concurrent consumers, invalidation, last-waiter cancellation, close and cleanup retry when changed.
- Bound process-family work and retained data, including decoding/serialization expansion. Streaming transport does not bound the final inventory or reply. Resource-stopped tasks remain incomplete; partial replies need explicit coverage and continuation.
- Compare equivalent real completed workflows using Measurement. Preserve correctness, Evidence, cancellation and resource semantics before claiming benefit. Fix missing facts before comparing speed against a more complete workflow.

## Reuse lessons

Kuna is a case study, not a required architecture or provider-parity claim.

- Its exact-address optimization reused a numerically ordered validated inventory rather than retaining another index; return every encoding at the selected address and preserve duplicate rejection and full-search behavior.
- A proposed duplicate-detection removal was rejected when stable memory benefit was not established and malformed-input rejection became later. Preserve safety even when a simplification looks cheaper.
- Its measured warm-lookup gain did not establish stable cold-task, whole-task or memory improvement; a small-input task did not inherit the large-inventory benefit. Report the phase actually improved.
- Unchanged catalog/serialized traffic did not establish token reduction or better agent outcomes. Selected source-byte agreement did not prove discovery completeness.
- Shared native work still needs per-caller cancellation and owned cleanup; streamed parsing still retains objects. Inspect another provider's actual representation before borrowing the mechanism.
- Keep historical measurements pinned to their tested revisions. Distinguish integrated production changes from experiment-only code or patched engines; verify installed capabilities before relying on either.

## Tool design

Inspect the nearest existing tool and the surface clients actually receive, including served schemas, rendered guidance and live client discovery. Source contracts, documentation and packaged advice can describe different revisions.

- Trace the analyst question through consumers to the producer. Propose a boundary, input/result shape, Evidence semantics, nearest working alternative and verification path before adding a tool.
- Declare admission prerequisites so discovery, session state and refusals agree. Test advertised schema parity against the served catalog, not only the canonical definition; keep selection and first-call guidance usable after compaction.
- Producers supply remediation and retry semantics; shared projection formats them without inventing facts. An identical retry is not actionable when nothing can change. Recovery must address the actual failing boundary.
- Exercise recovery, session boundaries and partial results. For bounded listings/traversals, stop producer work early when possible, retain complete omitted-bound behavior, expose truncation and continuation explicitly.
- Reuse an existing shared application runner where it owns the behavior; do not create pass-through wrappers or per-client repairs. Migrate affected consumers and their discovery/report gates together.
- Test representative public workflows against native-provider and independent artifact observations where available. Keep actual arguments, supported final claims and unexercised paths separate; fakes do not qualify an actual engine.
- Classify findings as reproduced defect, supported limitation, design opportunity or unknown. Report working alternatives; do not require arbitrary provider API parity or assume wording changes improve investigations without trials.

## CI and tests audit

Pin the executed baseline SHA and inspected workflow revision. Record dirty state, commands, toolchain, prerequisites, host, selected tests and instrumentation. An old run proves only its executed revision; preserve the caller's checkout and use authorized isolation for comparisons.

- Trace triggers, changed-path selection, job dependencies, reusable actions, scripts, generated data, runtime registration, subprocesses, discovery and report aggregation to the commands actually executed.
- Check positive and negative selection. Discover required files once per intended configuration; intentional platform/configuration repeats are distinct coverage. Missing explicit tests or required reports must fail closed; optional lanes keep their declared prerequisites.
- Reproduce fixture drift against current admission, versions and public entrypoints. Check the affected fixture family, not just one version string; retain deliberately malformed cases and their intended rejection.
- Prove suspicious green protection with a controlled perturbation in an isolated copy: break the relevant production fact or checker, confirm assertion/gate failure, then remove the mutation. Check setup succeeded and expected values are independent.
- Detect tests that assert the bug, abandoned code, vacuous matchers and hidden child failures. Known-failure records stay keyed by root cause: new failures fail, disappeared entries fail as stale.
- Before pruning or sharing setup, map each distinct assertion to its retained scenario. Preserve malformed inputs, cancellation, cleanup failure, permissions, capacity, identity and meaningful concurrency; independent lifecycle sessions cannot be replaced by shared state.
- Separate fake, boundary and actual-engine coverage; name skips and missing prerequisites. Attribute PR failures using the executed revision and a clean baseline, not resemblance to a previous failure.
- Retry only a named transient hypothesis; retain the original result. A passing retry proves neither cause nor fix. Do not suppress failures, weaken oracles, delete distinct tests or change deadlines merely to obtain green.
- Audit caches/artifacts from producer to consumers: keys cover inputs, config, generated data, versions and relevant host state; exercise invalidation, misses, partial producers, stale reports and removed outputs.
- Validate artifact revision, platform, runtime and schema. Give shared writers ownership or locks; bound unrelated batches without erasing intentional concurrency. Cached passes cannot validate current live host/provider state.
- Inspect required gates after failed, cancelled and skipped dependencies across the whole matrix. Preserve available diagnostics; absent or malformed required reports remain failures. Scheduling flags alone do not prove correct aggregation.
- For log-noise changes, retain checker status, actionable errors, counts and full machine-readable results. Inject an authored error to prove ignore rules did not hide source; stale success must not mask a current failure.
- For efficiency, remove demonstrated duplicate preparation before reducing coverage; use Measurement. Rerun affected checks, not an unchanged full suite after every prose edit. Stop before speculative speed trades away protection.

## Measurement

Use only when performance is the task or a concrete regression concern exists. Measurements compare equivalent completed work, not two commands with similar names.

| Record | Required comparison |
| --- | --- |
| Work | Same task outcome, test identities/counts, assertions, coverage thresholds, Evidence, skips and prepared artifacts; early rejection or missing work is not acceleration. |
| Identity | Executed source/workflow revisions, commands, toolchain/engine, target, options, host resources and instrumentation; disclose interference and unmeasured costs. |
| Outcome | Child/payload exit status and parsed reports, not merely profiler status; focused tests may pass while global coverage fails. Keep failed attempts. |
| Time | Relevant phases plus total wall time and user/system CPU; distinguish setup/build, execution, instrumentation, dependency waits and scheduling. |
| Memory | Peak process-family memory, accounting method, sampling and gaps; parent RSS misses children, summed RSS may double-count shared pages. Record resource stops and cleanup. |
| State | Small versus large inputs; fresh sessions, warm runtime caches and OS/build/file caches separately. Repeat or alternate when noise can change the conclusion. |
| Claims | Phase results stay phase claims; suite-wide speed needs end-to-end evidence. Less JSON/log output proves neither fewer model tokens nor faster completed tasks. |

- For runner waits, identify job eligibility before blaming queue capacity. Without eligibility/queue timestamps, report combined delay with an unknown split, not invented queue time.
- For token claims, include discovery/schemas, arguments, replies, retries and continuations needed for completion; label tokenizer estimates separately from actual usage and document client/catalog behavior.
- Report bottleneck, owning change, preserved semantics, workload, before/after observations and limits. An unchanged implementation is valid when benefit is unproven; no benchmark quota and no universal speedup claim.

## Changelog

Preparation is not release authority. No merge, push, tag, publication, retag or republish follows from approved notes; a live release-PR update needs its own authorization.

- Before prose, obtain complete history and tags. Derive the published baseline from the release PR base branch's authoritative version manifest; pin its exact editorial target SHA and proposed version, including prerelease suffix. Follow local tag/version conventions, not another project's mechanics.
- Inventory the entire range: side branches, associated PRs, direct commits, authors/co-authors and confirmed closing-issue reporters. Complete pagination; network gaps stop generation rather than silently dropping contributions.
- Verify attribution against source PRs/diffs. A metadata association is not proof of human authorship; the merger is not a substitute author. Keep unresolved names/identities unknown; never invent handles. Exclude bots/agent identities from human thanks without erasing their provenance.
- Inspect backports, unusual merges and reversions. Inventoried work is not necessarily still shipped; do not credit a reverted feature as present or infer reporter credit from an unrelated issue mention.
- Preserve a complete reviewed provenance inventory even when internal changes are omitted from user prose. Group by user outcome, retain contribution links and verified credits once, and preserve breaking changes with migration. Distinguish simulated checks from real-provider verification.
- Edit only the authorized release section; preserve its version/date/link structure and existing conventions. Keep generated attribution tied to its inventory rather than hand-editing credits to silence validation.
- Validate inventory, rendered notes and aligned version artifacts. If authorized to update a release PR, preserve its surrounding metadata, fetch the actual updated body afresh and validate that body; a correct local changelog does not prove correct hosted notes.
- Review the full diff and current applicable checks. Refresh inventory when product history or editorial target changes; do not treat a bot-freeze mechanism or allowed-path check as proof that product content stayed unchanged.
- Hand off the pinned range/version, source inventory, validation results, unresolved identities, reverted contributions and unverified claims. Do not publish to finish an editorial assignment.

<!-- source: morluto/rea, plugin rea@7.0.0, MIT, pinned commit 6d2404983fbc2d5d9778510cecb49e20bc08d948; 5 skills: .agents/skills/rea-bug-fix/SKILL.md, .agents/skills/rea-analysis-optimization/SKILL.md, .agents/skills/rea-ci-tests-audit/SKILL.md, .agents/skills/rea-tool-design/SKILL.md, .agents/skills/rea-changelog-update/SKILL.md; 2 guides: .agents/skills/rea-ci-tests-audit/references/measurement-and-ci.md, .agents/skills/rea-analysis-optimization/references/kuna-case-study.md; plugin identity: .claude-plugin/plugin.json, .claude-plugin/marketplace.json; transferred workflow decisions only, repository-specific mechanics excluded. -->
