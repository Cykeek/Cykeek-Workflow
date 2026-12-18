# REA evidence

**Index** — Gate · Record identity · Coverage · Claims · Reuse · Recovery · Report. Read the sections the routing row names, not the file.

Use this hub when an investigation retains or compares REA Evidence. REA Evidence is structured observation with a declared authority and scope, not a general verdict about a target.

## Gate

Before a call that can execute or change a target, name the authorized target, question, action, expected evidence, side effects, cleanup owner and stop condition. Prefer existing static evidence or recorded captures when they answer the question. Never substitute a different target or silently expand the requested scope. For a live system, require authorization for the specific observation; ordinary source or caller-supplied artifact analysis does not imply permission to access a live service.

Keep the investigation finite: one question per evidence-producing operation, only the fields and pages needed, and stop when the question is answered or the evidence is blocked, incomplete or outside scope. An unavailable provider is a limitation, not a reason to acquire tools or broaden access without approval.

## Record identity

- Preserve the complete producer record, its `evidence_id`, target identity, provenance, authority, limitations, coverage and residual unknowns. Record where and when it came from; do not detach a claim from its source.
- A summary or view is a separate record. Use its `normalized_result.parent_evidence_id` to refer to the complete producer; a view's own `evidence_id` identifies only that view.
- Keep required roles distinct. Evidence for one artifact, member, build or runtime role cannot silently substitute for another.
- A retained reference is exact reuse, not a fresh observation. Resolve it only in the connection or explicitly selected exported bundle that owns it; never guess an ID or retry an unchanged reference.
- When evidence must outlive its MCP connection, export the complete bundle before closing it. A selected page or summary alone is not a portable replacement for its parent.

## Coverage

Read the producer's coverage before interpreting a missing row or event. Preserve partial results, pagination, truncation, exclusions, unmatched mappings, unresolved identity and provider limitations. Page only as far as the question requires; page exhaustion is not source completeness.

| Evidence condition | Permitted conclusion |
| --- | --- |
| Complete, compatible inventories on both sides | Compare only the named dimensions and identities. |
| Partial source or incomplete frontier | Missing matches remain unknown; do not claim absence. |
| No retained runtime event | No event was retained in this capture; behavior may still be unobserved. |
| Summary or selected page | Claim only the selected view; cite its parent for source coverage. |
| Provider unavailable or operation skipped | Mark the evidence gap and its required authority or environment. |

Absence and equivalence require complete, compatible evidence for the relevant scope. Empty results, a capped search, incomplete pagination, a missing symbol, or a timed-out operation do not prove either.

## Claims

Keep three levels separate:

1. **Observed** — directly present in retained evidence; quote or cite its stable identity and the exact scope.
2. **Inferred** — a hypothesis supported by observations; name the mapping and what could disconfirm it.
3. **Unknown** — evidence, authority or environment is missing; state what would settle it.

Static differences are candidates, not causal explanations. Matching static and runtime patterns are hypotheses unless a supported explicit mapping and observation establish the relation. A reconstruction pass covers only the declared comparable claims, never global equivalence. Format patterns in captured requests are not handler identity or a complete API schema.

Track unresolved questions with the available unknown registry, including supporting and contradicting evidence identities and the authority or environment still needed. Apply updates against the current revision; on a stale revision, reread before changing it. Only qualifying observed evidence can resolve an unknown.

## Reuse

- Prefer an advertised retained-evidence reference over copying a large record into another call. Preserve exact parent IDs and linked records when a workflow depends on them.
- Read an existing complete result through its analysis view when only a summary, selected section or page is needed. Do not rerun the producer to reformat evidence already retained.
- Compare only compatible records with explicit source identities. A consumer that accepts summaries does not imply every consumer does.
- Keep selected observations and their qualifications together: address, source index, content identity, decoding status, page coverage and any ambiguity needed to distinguish alternatives.
- Do not request a full catalog, bundle, body or record set when a bounded view answers the question. Do not discard the complete parent when later claims depend on its coverage.

## Recovery

Classify the observed failure before retrying. A client deadline with no returned REA result does not establish completion, cancellation or cleanup. A provider timeout is a separate server-side result and may contain partial evidence. Reuse useful partial evidence; do not repeat an unchanged analysis merely because the host timed out.

Follow the returned remediation and its named owner. Retry only when the failure is safe to repeat or the remediation explicitly permits it. If cleanup is incomplete, retry that cleanup owner and wait for confirmation before starting work that needs the resource. A cancellation request or debugger close is not proof the target stopped. Preserve unresolved process disposition, output route and cleanup as unknown.

For persistent sessions, use the matching close operation and verify its reported disposition. Distinguish a detached target from a terminated owned process. If the result is ambiguous, stop and report the exact blocker; do not launch another target or broaden permissions to make the run appear complete.

## Report

Store durable investigation proof under `.cykeek/verify/<task>.md`; put execution logs and captures under `.cykeek/runs/<task>/` and cite their index. Keep the report concise:

| Field | Record |
| --- | --- |
| Question and scope | The authorized target identity and the exact question. |
| Evidence | Stable producer IDs, parent links, source paths and capture paths. |
| Coverage | Complete or partial scope, pages, exclusions and limitations. |
| Findings | Observed facts, inferences and unknowns separated. |
| Recovery | Failure, remediation, cleanup owner and verified disposition. |
| Next step | One evidence gap or a finite stop; never a speculative rerun. |

Do not paste credentials, raw secrets or unnecessarily large evidence into chat or a report. Never describe an unrun tool, unavailable provider or unverified cleanup as a successful observation.

<!-- source: morluto/rea v7.0.0 (MIT), pinned commit 6d2404983fbc2d5d9778510cecb49e20bc08d948 — 1 shared skill: .agents/skills/reverse-engineer-anything/SKILL.md (evidence/recovery decisions); 2 owned guides: references/evidence-workflows.md, connection-and-recovery.md. Static/runtime boundaries defer to references/rea/references/rea-targets.md, which owns runtime-observation.md. Inventory: .cykeek/verify/absorb-rea.md. -->
