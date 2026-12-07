# Architecture

How AxiomHive MVX is organized, the rules its design encodes, and its current
limitations. For types and functions, see the [API reference](API.md). For the
normative requirements behind these decisions, see the
[Requirements specification](AI_AGENT_REQUIREMENTS_SPECIFICATION.md).

## Design intent

MVX is an **assistive, non-authoritative** library. It models an evidence-first
workflow for reviewing claims and keeps uncertainty visible:

1. Classify source material (kind, relevance, limitations).
2. Attach sources to claims as support or counterevidence.
3. Record verification checks against claims.
4. Surface gaps and conflicts instead of smoothing them over.
5. Emit output with findings, interpretations, assumptions, and
   recommendations in **separate** sections — always flagged for human review.
6. Trace every change (what changed, why, what it affected, what remains
   unresolved).

A human reviewer retains final authority. Nothing in this library authorizes
action, and `Output.requiresHumanReview` is typed as the literal `true` so
callers cannot accidentally omit the flag.

## Module map

| Module | Responsibility | Depends on |
|---|---|---|
| `src/ids.ts` | Branded ID types + `Ids` factory | — |
| `src/taxonomy.ts` | `TaxonomyCategory`, `TaxonomyTag` | — |
| `src/evidence.ts` | `SourceMaterial`, `Evidence` shapes | `ids` |
| `src/claims.ts` | `Claim`, `ClaimStatus` | `ids` |
| `src/hypotheses.ts` | `Hypothesis` | `ids` |
| `src/verification.ts` | `Check`, `CheckResult`, `runCheck` | `ids` |
| `src/analysis.ts` | `findGaps`, `detectConflicts`, `preserveUncertainty`, `keepHypothesesDistinct` | `claims`, `hypotheses` |
| `src/output.ts` | `Finding`, `Output`, `buildOutput` | `ids` |
| `src/trace.ts` | `TraceRecord`, `TraceLog` | — |
| `src/index.ts` | Public entry point; re-exports all modules | all |

Dependencies point one way: record types depend on `ids`; analysis helpers
depend on record types; the barrel (`index.ts`) depends on everything. There
are no cycles and no runtime dependencies.

## Data flow

```text
SourceMaterial ──► Evidence ──► Claim (support / counterevidence)
                                    │
                                    ├─► Check + runCheck ──► CheckResult
                                    ├─► findGaps / detectConflicts / preserveUncertainty
                                    └─► Finding ──► buildOutput ──► Output
Hypothesis (distinct records) ──────┘        (requiresHumanReview: true)
Every change ───────────────────────────────► TraceLog.append ──► TraceRecord (frozen)
```

Typical intended sequence:

1. Create IDs with `Ids.*` and build `SourceMaterial` records.
2. Build `Claim` records linking supporting and countervailing source IDs.
3. Run the analysis helpers; treat gaps/conflicts as findings-to-resolve, not
   errors to hide. If a claim is `verified` with no support,
   `preserveUncertainty()` downgrades it to `uncertain`.
4. Record checks with `runCheck()` per claim.
5. Assemble results with `buildOutput()` — findings only where verification
   supports them; interpretations, assumptions, and recommendations separate.
6. Append a `TraceLog` record for each change, including unresolved items.

## Invariants the code enforces

- **No verified-without-evidence presentation.** `preserveUncertainty()`
  downgrades `verified` claims that have empty `support`. (Enforcement is by
  calling the helper; the type system permits any status — see limitations.)
- **Segregated output.** `Output` has four distinct array fields and a literal
  `requiresHumanReview: true`. `buildOutput()` cannot produce a review-free
  output.
- **Append-only trace.** `TraceLog.append()` is the only mutation path; records
  are frozen and IDs/timestamps are assigned by the log, not the caller.
- **Distinct hypotheses.** `keepHypothesesDistinct()` preserves hypotheses as
  separate records and removes only exact duplicate statements.
- **ID separation.** Branded types prevent passing a `SourceId` where a
  `ClaimId` is expected at compile time.

## Known limitations (0.1.0)

These are deliberate non-goals or gaps at this version; each is tracked against
the requirements specification (§9.0 Known Unknowns).

- **No persistence.** `TraceLog` and ID generation are in-memory. IDs come from
  a process-local counter (`src_1`, `clm_2`, …) that restarts each process, so
  persisted records can collide with newly generated IDs after a restart.
  Callers needing durable IDs must supply their own.
- **No enforcement at construction.** `Claim` objects can be created with
  `status: "verified"` and empty support; the helpers (`findGaps`,
  `preserveUncertainty`) detect and correct this, but nothing prevents
  constructing such a claim. Likewise, `Finding.verified` is a caller-supplied
  boolean, not proof of a check.
- **`runCheck` does not run checks.** It records an outcome the caller
  determined. There is no check-execution engine.
- **Simple conflict/gap heuristics.** `findGaps` checks only for empty support;
  `detectConflicts` flags `verified` claims carrying any counterevidence. There
  is no relevance weighting, bias detection, or provenance completeness check.
- **Trace immutability is in-process only.** Records are frozen and the log is
  append-only through its API, but `all()` returns the live internal array and
  there is no tamper-evidence, signing, or storage layer. Do not rely on it as
  an audit guarantee without an external persistence/integrity design.
- **No validation of free-form fields.** `confidence` is an unchecked `number`;
  timestamps, statements, and labels are unchecked strings.
- **ESM only.** Consumers must support ES modules (Node 18+ or a bundler).

## Build and packaging

- `npm run build` runs `tsc` (`tsconfig.json`: ES2022, ESNext modules, strict,
  declarations) from `src/` into `dist/`.
- `package.json` exposes a single entry point (`.` → `dist/index.js` +
  `dist/index.d.ts`) and publishes only `dist/` (`files` field).
- Relative imports use `.js` extensions so the emitted ESM runs under Node
  without a bundler.
- Tests (`tests/index.test.ts`, Vitest) import from `src/` directly, so they
  exercise the public API without a build step.

## Extending the library

When adding a capability:

1. Keep record types in their own module; depend on `ids.ts` for branded IDs.
2. Keep helpers pure — return new values, never mutate inputs (see
   `src/analysis.ts`).
3. Preserve the invariants above; if a change must weaken one, document it in
   the changelog and cover the new behavior with tests.
4. Re-export from `src/index.ts`, document in [API.md](API.md), and map the
   change to requirement IDs in the
   [Requirements specification](AI_AGENT_REQUIREMENTS_SPECIFICATION.md).
