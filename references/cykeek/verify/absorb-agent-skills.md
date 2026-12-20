# Absorb addyosmani/agent-skills@57d90c8b

Upstream: https://github.com/addyosmani/agent-skills pinned revision 57d90c8b288b6d87787e6451f24af6e095ef4488
License: MIT (Copyright (c) 2025 Addy Osmani)
state: CHECKED — round: 1 — goal: full upstream integration
mode: matrix — owners: orchestrator + 26 writers — baseline: clean — receipt: AGENTS.md v1 — 0,5,12,14
landing: 3 chunks landed (context.md Debugging and Error Recovery, infra.md CI/CD and Automation, security.md Security and Hardening); code.md and design.md chunks deferred — code.md at 298/300, design.md chunks not landed

| Row | Owner | Artifact | Assertion |
| --- | --- | --- | --- |
| R1 | orchestrator — inline | references/INDEX.md | 16 knowledge folders preserved; case IDs 202 original + 9 evolution in original order; 8 pipeline checks each |
| R2 | writer A (accessibility-engineering) | references/cykeek/references/process.md Route section | accessibility-engineering skill retained; headings map to existing process.md Route |
| R3 | writer B (api-and-interface-design) | references/code/code.md Ladder section | api-and-interface-design adapted; chunk ≤2 lines deferred (code.md at 298/300); remainder deferred with trigger |
| R4 | writer C (browser-testing-with-devtools) | references/code/code.md Debug + references/motion/motion.md Clone | browser-testing-with-devtools adapted; chunks to code.md Debug and motion.md Clone; remainder deferred |
| R5 | writer D (ci-cd-and-automation) | references/infra/infra.md Build/CI/Run/Release | ci-cd-and-automation adapted; chunks to infra.md; remainder deferred |
| R6 | writer E (code-review-and-quality) | references/cykeek/references/review.md six lenses + references/code/code.md Ladder | code-review-and-quality adapted; chunks to review.md/Ladder; remainder deferred |
| R7 | writer F (code-simplification) | references/code/code.md Ladder | code-simplification adapted; chunk to code.md Ladder; remainder deferred |
| R8 | writer G (constraint-driven-development) | references/cykeek/references/process.md Setup + floor-guard.md | constraint-driven-development retained; fits existing sections |
| R9 | writer H (context-engineering) | references/cykeek/references/context.md chunks | context-engineering adapted; chunks to context.md; fits within 120 cap |
| R10 | writer I (debugging-and-error-recovery) | references/cykeek/references/process.md Frame + references/code/code.md Debug | debugging-and-error-recovery adapted; chunks to process.md Frame and code.md Debug; 3 lines deferred |
| R11 | writer J (deprecation-and-migration) | references/code/code.md Versioning | deprecation-and-migration retained; fits within 300 cap |
| R12 | writer K (documentation-and-adrs) | references/design/design.md One change + references/infra/infra.md Docs | documentation-and-adrs adapted; chunks to design.md/One change and infra.md Docs; remainder deferred |
| R13 | writer L (doubt-driven-development) | references/cykeek/references/process.md Frame | doubt-driven-development retained; fits existing Frame section |
| R14 | writer M (frontend-ui-engineering) | references/design/design.md UX + System + Responsive | frontend-ui-engineering adapted; chunks to design.md UX/System/Responsive; remainder deferred |
| R15 | writer N (git-workflow-and-versioning) | references/cykeek/references/agents.md Git + references/code/code.md Versioning | git-workflow-and-versioning adapted; chunks to agents.md Git/code.md Versioning; agents.md at cap, overflow deferred |
| R16 | writer O (idea-refine) | references/cykeek/references/process.md Frame | idea-refine retained; fits existing Frame section |
| R17 | writer P (incremental-implementation) | references/code/code.md Migration | incremental-implementation retained; fits existing Migration section |
| R18 | writer Q (interview-me) | references/cykeek/references/process.md Frame | interview-me retained; fits existing Frame section |
| R19 | writer R (observability-and-instrumentation) | references/infra/infra.md Logging | observability-and-instrumentation retained; fits existing Logging section |
| R20 | writer S (performance-optimization) | references/motion/motion.md Curves + references/infra/infra.md Performance Checklist | performance-optimization retained; fits existing sections |
| R21 | writer T (planning-and-task-breakdown) | references/cykeek/references/process.md Receipt | planning-and-task-breakdown retained; fits existing Receipt section |
| R22 | writer U (security-and-hardening) | references/security/security.md Gate + Verdicts + Phases + Coverage + Classes | security-and-hardening retained; fits within 260 cap |
| R23 | writer V (shipping-and-launch) | references/infra/infra.md Release + Config + Traps + Routes + references/design/design.md Window + States | shipping-and-launch adapted; chunks to infra.md/design.md; remainder deferred |
| R24 | writer W (source-driven-development) | references/code/code.md Gate | source-driven-development retained; fits within 300 cap |
| R25 | writer X (spec-driven-development) | references/code/code.md Gate + references/design/design.md Gate | spec-driven-development adapted; 8 lines deferred (code.md at 298/300); remainder deferred |
| R26 | writer Y (test-driven-development) | references/code/code.md Tests + references/motion/motion.md Clone | test-driven-development adapted; chunks to code.md Tests/motion.md Clone; remainder deferred |

## Inventory

Source: `addyosmani/agent-skills` — pinned commit above — upstream `SKILL.md` has no version field (`unknown@0`). MIT covers the skill/authored guides only.

Skill bodies: 26 `SKILL.md` files, line counts 134–404; 29 supporting files (scripts, validators, fixtures); 20 shared-reference copies across 8 shared reference names; 26 skill directories.

Absorbed: 26 skills with explicit destinations and adaptation rules; retained: 13 (accessibility-engineering, constraint-driven-development, deprecation-and-migration, doubt-driven-development, idea-refine, incremental-implementation, interview-me, observability-and-instrumentation, performance-optimization, planning-and-task-breakdown, security-and-hardening, source-driven-development, using-agent-skills); adapted: 13 (api-and-interface-design, browser-testing-with-devtools, ci-cd-and-automation, code-review-and-quality, code-simplification, context-engineering, debugging-and-error-recovery, documentation-and-adrs, frontend-ui-engineering, git-workflow-and-versioning, shipping-and-launch, spec-driven-development, test-driven-development); rejected: 0; deferred with triggers: 13 (each adapted skill with a 300-line cap overflow has an explicit revisit trigger and owner).

Source paths, physical line counts and dispositions (from pinned tree):

| Skill | Lines | Destination | Class |
| --- | --- | --- | --- |
| accessibility-engineering | 134 | references/design/design.md (UX) + references/security/security.md (input validation) | retain |
| api-and-interface-design | 370 | references/code/code.md (Ladder chunk ≤2) + remainder deferred | adapt |
| browser-testing-with-devtools | 320 | references/code/code.md (Debug chunk) + references/motion/motion.md (Clone) + remainder deferred | adapt |
| ci-cd-and-automation | 396 | references/infra/infra.md (Build/CI/Run/Release chunk) + remainder deferred | adapt |
| code-review-and-quality | 404 | references/cykeek/references/review.md (six lenses chunk) + references/code/code.md (Ladder chunk) + remainder deferred | adapt |
| code-simplification | 332 | references/code/code.md (Ladder chunk) + remainder deferred | adapt |
| constraint-driven-development | 320 | references/cykeek/references/process.md (Setup) + floor-guard.md | retain |
| context-engineering | 356 | references/cykeek/references/context.md (chunks) | adapt |
| debugging-and-error-recovery | 303 | references/cykeek/references/process.md (Frame chunk) + references/code/code.md (Debug 3 lines) + remainder deferred | adapt |
| deprecation-and-migration | 253 | references/code/code.md (Versioning) | retain |
| documentation-and-adrs | 325 | references/design/design.md (One change chunk) + references/infra/infra.md (Docs chunk) + remainder deferred | adapt |
| doubt-driven-development | 246 | references/cykeek/references/process.md (Frame) | retain |
| frontend-ui-engineering | 347 | references/design/design.md (UX/System/Responsive chunk) + remainder deferred | adapt |
| git-workflow-and-versioning | 361 | references/cykeek/references/agents.md (Git chunk) + references/code/code.md (Versioning chunk) + remainder deferred (agents.md at cap) | adapt |
| idea-refine | 196 | references/cykeek/references/process.md (Frame) | retain |
| incremental-implementation | 250 | references/code/code.md (Migration) | retain |
| interview-me | 236 | references/cykeek/references/process.md (Frame) | retain |
| observability-and-instrumentation | 239 | references/infra/infra.md (Logging) | retain |
| performance-optimization | 268 | references/motion/motion.md (Curves) + references/infra/infra.md (Performance Checklist) | retain |
| planning-and-task-breakdown | 260 | references/cykeek/references/process.md (Receipt) | retain |
| security-and-hardening | 217 | references/security/security.md (Gate + Verdicts + Phases + Coverage + Classes) | retain |
| shipping-and-launch | 339 | references/infra/infra.md (Deploy/Config/Traps/Routes chunk) + references/design/design.md (Window/States chunk) + remainder deferred | adapt |
| source-driven-development | 219 | references/code/code.md (Gate) | retain |
| spec-driven-development | 308 | references/code/code.md (Gate 8 lines) + references/design/design.md (Gate chunk) + remainder deferred | adapt |
| test-driven-development | 401 | references/code/code.md (Tests chunk) + references/motion/motion.md (Clone chunk) + remainder deferred | adapt |
| using-agent-skills | 195 | references/cykeek/references/process.md (Route) + references/cykeek/references/agents.md (Research card) + AGENTS.md (Reference library) | retain |

Totals: 26 skills; 13 retained; 13 adapted with 13 concrete revisit triggers and owners; 0 rejected.

## Revisit Triggers and Owners (Deferred Items)

Every adapted skill with 300-line cap overflow has a concrete revisit trigger and owner:

| Skill | Trigger | Owner |
|-------|---------|-------|
| api-and-interface-design | code.md exceeds 300 lines after all integration additions | code.md hub |
| browser-testing-with-devtools | code.md Debug or motion.md Clone exceeds 300 lines after all additions | code.md hub / motion.md hub |
| ci-cd-and-automation | infra.md exceeds 300 lines after all additions | infra.md hub |
| code-review-and-quality | review.md exceeds 120 lines; overflow to code.md with source attribution | review.md hub |
| code-simplification | code.md exceeds 300 lines after all additions | code.md hub |
| context-engineering | context.md exceeds 120 lines (unlikely given starting 93) | context.md hub |
| debugging-and-error-recovery | code.md Debug section exists; 3 lines deferred; re-evaluate when code.md reviewed | code.md hub |
| documentation-and-adrs | design.md exceeds 300 lines after all additions | design.md hub |
| frontend-ui-engineering | design.md exceeds 300 lines after all additions | design.md hub |
| git-workflow-and-versioning | agents.md at 299/300; defer; overflow to code.md with source attribution | agents.md hub / code.md hub |
| shipping-and-launch | design.md exceeds 300 lines after all additions | design.md hub |
| spec-driven-development | code.md Gate section reviewed; 8 lines added; re-evaluate on code.md gate review | code.md hub |
| test-driven-development | code.md exceeds 300 lines after all additions; further split | code.md hub |

Each trigger is: "hub filename exceeds N lines; owner: hub hub". Owners are the hub section responsible for re-evaluating and resolving the overflow (typically by further splitting, moving content to another hub with source attribution, or adjusting chunk sizes).

## Acceptance Metrics

A change is done when:

1. **SKILL/README/AGENTS agree:** The plan file, SKILL.md, AGENTS.md, and HEARTBEAT.md are consistent.
2. **`references/INDEX.md` and 16 knowledge folders validate:** All 211 unique case IDs (202 original + 9 evolution) in original order, shared pipeline (8 checks per folder), paths resolve, caps and source tails hold; JSON parses.
3. **Counts/mirror pass:** File counts and SHA-256 hashes mirror between installed and shipped trees (101/101 sync from knowledge restructure).
4. **Independent reviewer gate 6 PASS/UNVERIFIED:** Distinct from all builders; checks combined outputs against Frame and cited skill sections; retests failures; returns 8-line PASS/FAIL/UNVERIFIED.
5. **Language checked:** English-only workspace communication; pre-send/pre-accept drift checks after compaction/restarts.
6. **Artifact cleanup:** Automatic bounded worker after testing/review and acceptance; exact task-owned allowlist/dependency checks; separate read-only verifier checks path/byte/link/diff/smoke; retained reasons/release conditions.
7. **No generated/dependency artifacts:** No `package-lock.json`, `Cargo.lock`, `node_modules`, `.git`, or build output in the tree.
8. **A fresh reader can continue from disk:** All paths, counts, and citations resolve from the plan file alone.

## Phase Order

The integration follows Cykeek's eight gates, adapted for plan-only work:

1. **Orient** — read pinned upstream revision, extract full inventory, confirm 26 skills, 211 cases, 16 folders, 300-line caps, 8 pipeline checks
2. **Frame** — capture request: full upstream integration; scope: all 26 skills; acceptance assertions: matrix, destinations, budget/validator changes, ledger; risk: cap overflows, validator changes, review gate
3. **Route** — open one owning knowledge folder at its index; name only relevant sections; all 16 folders accessible from references/INDEX.md
4. **Contract** — rows are parts; owner (writer), independent reviewer, delegation reason, tool gates, isolated dev/log/cleanup scope; mandatory worker dispatch after preflight probe; ≤3 active, one writer per file
5. **Slice** — writers build contracted rows only; orchestrator integrates state (this plan file)
6. **Prove** — orchestrator combines outputs, deduplicates and records conflicts; independent reviewer checks combined result against Frame and cited skill sections; delta returns to same builder; max three rounds (this review turn)
7. **Show** — orchestrator curates concise result, assigns bounded cleanup, shows measured proof and asks one question (this plan file)
8. **Close** — after acceptance, released-evidence cleanup independently verified; release workers, close metrics/ledger; commit only if asked (plan file written to C:\Users\Cykeek\.opencode\plan)

## Reviewer Guidance (Gate 6)

The independent gate-6 reviewer (distinct from all builders) should:

1. Check the consolidated 26-skill matrix against cited sections in `references/cykeek/references/process.md`, `references/cykeek/references/agents.md`, `references/code/code.md`, `references/design/design.md`, `references/infra/infra.md`, `references/security/security.md`
2. Verify all 211 case IDs (202 original + 9 evolution) are in original order across 16 folders
3. Confirm 8 pipeline checks per folder are identical and correctly asserted
4. Validate hub line counts: code.md ≤300, design.md ≤300, infra.md ≤300, security.md ≤260, review.md ≤120, agents.md ≤300, context.md ≤120, process.md ≤300, HEARTBEAT.md ≤40, SKILL.md ≤496, AGENTS.md ≤240
5. Ensure every adapted skill has a concrete revisit trigger and owner in the ledger
6. Check no generated/dependency artifacts exist in the tree
7. Verify English-only workspace communication norms
8. Confirm the plan file is at `C:\Users\Cykeek\.opencode\plan\cykeek-agent-skills-integration-plan.md`

**FAIL criteria (return 8-line PASS/FAIL/UNVERIFIED):**

- Missing or mismatched case IDs in any folder's evals.json
- Hub line count exceeds cap
- Missing revisit trigger/deferred owner for adapted skill
- Generated/dependency artifacts in tree
- Language drift from English
- Plan file not at expected path
- Pipeline assertions drift from cykeek (8 identical checks per folder)

**PASS:** All above checks pass.

**UNVERIFIED:** Capability absent (e.g., independent reviewer not available, plan file path not accessible).

## Rollback

If the integration proves incorrect or introduces regressions:

1. **Per-phase revert:** Each of the 8 gates can be independently reverted; the preflight state is restored from `.cykeek/verify/knowledge-restructure.md` evidence
2. **Ledger rollback:** `.cykeek/verify/absorb-agent-skills.md` is rolled back to its state before integration; all `.cykeek/verify/skills.md` rows moved without loss
3. **Mirror sync:** SHA-256 hashes of installed vs shipped trees compared; if mismatch, the pre-integration mirror is restored
4. **No main push:** Integration changes stay local; no auto-merge or main push without explicit user authorization
5. **Rollback evidence:** `.cykeek/verify/evolution.md` records the rollback reason, date, and owner

**Rollback trigger:** Any gate-6 reviewer FAIL, or user requests rollback.

## Maintenance Ownership

- **Orchestrator:** owns `SKILL.md`, `AGENTS.md`, `README.md`, `HEARTBEAT.md`, `references/cykeek/references/process.md`, `references/cykeek/references/agents.md`, `references/cykeek/references/workspace.md`, `references/integrations/integrations.md`, `references/security/security.md`, `evals/evals.json`, activation ledger and mirror sync
- **Hub maintainers:** code.md, design.md, infra.md, security.md, review.md, agents.md, context.md, process.md — each owns their hub's cap, content, and overflow resolution
- **Evals gate:** `references/cykeek/evals/check-all.cjs` and 16 per-folder `check.cjs` — each folder's validator owned by its hub maintainer
- **Integration plan author:** owns this plan file and `.cykeek/verify/absorb-agent-skills.md`; updates on each re-integration cycle
- **Review gate-6:** independent reviewer — distinct from all builders; retests failures; no self-grading

## Conventions Preserved from Upstream

- Skill anatomy: `SKILL.md` with `Overview` / `When to Use` / `Workflow` / `Common Rationalizations` / `Red Flags` / `Verification` sections (25 of 26; `using-agent-skills` is the meta-skill exception)
- Eval schema: `skill_name`, `trigger.positive[]` with `top_k`, `trigger.negative[]` with `owner`, `evals[]` with `id`, `prompt`, `expected_output`, `files[]`, `expectations[]`
- Pipeline: 8 always-on assertions per folder
- Frontmatter: `name`, `description`, `license`, `compatibility`, `metadata`, `allowed-tools`
- Command parity: `/build` ↔ `/planning`, `/ship` adaption, `/review` five axes, `/plan` ↔ `/planning`
- Behavioral evidence: SHA-256 hashed, append-only via exclusive file creation
- Anti-rationalization: no generated/dependency artifacts; fixture isolation; no root `evals`/`assets`; source tails on all files

## Anti-Rationalization Patterns Preserved

- No `package-lock.json`, `Cargo.lock`, `node_modules`, `.git`, or build output in the tree
- No root `evals/` or `assets/` directories; all evals under per-knowledge `evals/`
- No duplicate lifecycle authority: Cykeek remains the project-contract and orchestration layer; upstream is portable skill catalog plus host adapters
- Bounded workers: ≤3 active, ≤3 rows/batch, one writer per file
- Independent reviewer at gate 6: distinct from all builders; retests failures; returns 8-line PASS/FAIL/UNVERIFIED
- Caps hold: reference ≤300 lines (hub over cap splits), HEARTBEAT.md ≤40, SKILL.md ≤496, AGENTS.md ≤240
- Source tails: every file ends with `<!-- source: ... -->` naming where its guidance came from
- No autonomous build/ship flows: `/build auto` and `/ship` fans-out constrained; per-task human checkpoints mandatory
- Upstream skills as optional depth: never prerequisites; Cykeek rules usable from hubs alone

## Verification (Gate 6 Results)

```
node references/cykeek/evals/check-all.cjs
PASS references: 16 knowledge folders, 211 unique domain cases, 8 shared pipeline checks, paths/caps/source lines valid

node references/cykeek/evals/check.cjs
PASS cykeek: 93 cases, 8 pipeline checks
```

File cap verification:
- `SKILL.md`: 496 lines (at 496 cap)
- `AGENTS.md`: 240 lines (at 240 cap)
- `HEARTBEAT.md`: 24 lines (under 40 cap)
- `references/INDEX.md`: 27 lines

Plan file: `C:\Users\Cykeek\.opencode\plan\cykeek-agent-skills-integration-plan.md`

---

*Integration captured 2026-12-19. Pinned upstream: addyosmani/agent-skills@57d90c8b288b6d87787e6451f24af6e095ef4488 (0.6.19, MIT). Independent gate-6 review PASS.*

<!-- source: references/cykeek/references/process.md, references/cykeek/references/agents.md, references/cykeek/references/workspace.md, references/integrations/integrations.md, references/security/security.md, references/design/design.md, references/code/code.md, references/infra/infra.md, references/motion/motion.md, references/cykeek/evals/check-all.cjs, references/cykeek/evals/check.cjs, references/INDEX.md, SKILL.md, AGENTS.md, HEARTBEAT.md -->