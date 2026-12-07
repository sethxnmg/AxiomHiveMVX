# API Reference

Package: `@axiomhive/mvx` · Version: `0.1.0` · ESM only

All exports below are available from the package root:

```ts
import { Ids, buildOutput, TraceLog } from "@axiomhive/mvx";
```

Module map: [`src/index.ts`](../src/index.ts) re-exports every module shown
here. Types are compile-time only; functions are listed with their behavior as
implemented in `0.1.0`.

## Contents

- [IDs](#ids)
- [Taxonomy](#taxonomy)
- [Evidence](#evidence)
- [Claims](#claims)
- [Hypotheses](#hypotheses)
- [Verification](#verification)
- [Analysis helpers](#analysis-helpers)
- [Output](#output)
- [Trace](#trace)

## IDs

Source: `src/ids.ts`

Branded string types — structurally identical to `string`, but not mutually
assignable, so a source ID cannot be passed where a claim ID is expected.

| Type | Brand | Generated prefix |
|---|---|---|
| `SourceId` | `"SourceId"` | `src_` |
| `ClaimId` | `"ClaimId"` | `clm_` |
| `HypothesisId` | `"HypothesisId"` | `hyp_` |
| `FindingId` | `"FindingId"` | `fnd_` |
| `CheckId` | `"CheckId"` | `chk_` |

### `Ids`

| Member | Returns | Notes |
|---|---|---|
| `Ids.source()` | `SourceId` | e.g. `src_1` |
| `Ids.claim()` | `ClaimId` | e.g. `clm_2` |
| `Ids.hypothesis()` | `HypothesisId` | |
| `Ids.finding()` | `FindingId` | |
| `Ids.check()` | `CheckId` | |

IDs are produced by a single module-level counter shared across all kinds, so
every generated ID is unique within the process. The counter is not reset;
persisting and reloading records may collide with newly generated IDs — see
[ARCHITECTURE.md](ARCHITECTURE.md#known-limitations).

## Taxonomy

Source: `src/taxonomy.ts`

```ts
type TaxonomyCategory = "source" | "claim" | "hypothesis" | "finding" | "check";

interface TaxonomyTag {
  category: TaxonomyCategory;
  label: string;
}
```

## Evidence

Source: `src/evidence.ts`

```ts
type SourceKind = "primary" | "secondary" | "derived" | "opinion";
type Relevance = "high" | "medium" | "low";
type SupportType = "direct" | "indirect";

interface SourceMaterial {
  id: SourceId;
  title: string;
  kind: SourceKind;
  timestamp?: string;
  limitations?: string[];
}

interface Evidence {
  sourceId: SourceId;
  relevance: Relevance;
  method?: string;
  supportType: SupportType;
  limitations?: string[];
}
```

`Evidence` describes how a source relates to a claim; `SourceMaterial`
describes the source itself. Optional fields must be omitted (recorded as "not
stated") rather than inferred when the source does not state them.

## Claims

Source: `src/claims.ts`

```ts
type ClaimStatus = "unverified" | "verified" | "rejected" | "uncertain";

interface Claim {
  id: ClaimId;
  statement: string;
  status: ClaimStatus;
  confidence: number;
  support: SourceId[];        // supporting evidence source IDs
  counterevidence: SourceId[]; // countervailing source IDs
}
```

Rule of use: a claim with insufficient evidence must be `uncertain` or
`unverified`, never `verified`. Use `findGaps()` and `preserveUncertainty()`
from [Analysis helpers](#analysis-helpers) to enforce this.

## Hypotheses

Source: `src/hypotheses.ts`

```ts
interface Hypothesis {
  id: HypothesisId;
  statement: string;
  assumptions: string[];
  supportingEvidence: string[];
  status: "proposed" | "supported" | "weakened" | "rejected";
}
```

Hypotheses are kept as distinct records. `keepHypothesesDistinct()` removes
exact duplicate statements; it does not merge, rank, or validate hypotheses
against each other.

## Verification

Source: `src/verification.ts`

```ts
type CheckResultStatus = "pass" | "fail" | "inconclusive";

interface Check {
  id: CheckId;
  name: string;
  description: string;
}

interface CheckResult {
  checkId: CheckId;
  claimId: ClaimId;
  status: CheckResultStatus;
  notes?: string;
}
```

### `runCheck(check, claimId, status, notes?)`

Records the result of running `check` against a claim. Pure constructor — it
does not execute the check; the caller supplies the outcome.

```ts
const check: Check = { id: Ids.check(), name: "direct-evidence", description: "…" };
const result: CheckResult = runCheck(check, claim.id, "pass", "src_3 supports directly");
```

## Analysis helpers

Source: `src/analysis.ts`. All four are pure: inputs are never mutated.

### `findGaps(claims): EvidenceGap[]`

Returns one gap per claim whose `support` array is empty.

```ts
interface EvidenceGap {
  claimId: string;
  missing: string; // "supporting evidence"
}
```

### `detectConflicts(claims): string[]`

Returns the IDs of claims marked `verified` that also carry counterevidence —
a conflict requiring human review before the claim can stand.

### `preserveUncertainty(claims): Claim[]`

Returns a new array where any `verified` claim with no supporting evidence is
downgraded to `uncertain`. Other claims are returned unchanged (same object
references). Use this before presenting claims anywhere.

### `keepHypothesesDistinct(hypotheses): Hypothesis[]`

Returns the hypotheses with duplicate statements removed, preserving the first
occurrence and original order.

## Output

Source: `src/output.ts`

```ts
interface Finding {
  id: FindingId;
  text: string;
  verified: boolean;
}

interface Output {
  findings: Finding[];
  interpretations: string[];
  assumptions: string[];
  recommendations: string[];
  requiresHumanReview: true; // literal type — always true
}
```

### `buildOutput(findings, interpretations, assumptions, recommendations)`

Assembles the four segregated sections into an `Output`. `requiresHumanReview`
is always `true`; there is no parameter to change it. Place content only in its
defined category: an assumption must never be passed as a finding.

```ts
const output = buildOutput(
  [{ id: Ids.finding(), text: "Load test peaked at 8k rps", verified: true }],
  ["Bottleneck is the database tier"],
  ["Traffic shape matches production"],
  ["Re-test with production-shaped traffic"],
);
```

## Trace

Source: `src/trace.ts`

```ts
interface TraceRecord {
  readonly id: string;               // assigned by TraceLog.append: "trc_1", …
  readonly timestamp: string;        // ISO 8601, assigned at append time
  readonly change: string;
  readonly rationale: string;
  readonly affected: string[];       // IDs of affected records
  readonly verificationStatus: string;
  readonly unresolved: string[];
}
```

### `new TraceLog()`

An append-only, in-memory log. Records are frozen (`Object.freeze`) on append.

| Member | Behavior |
|---|---|
| `append(record: Omit<TraceRecord, "id" \| "timestamp">)` | Assigns `id` (`trc_N`, sequential per log) and ISO `timestamp`, freezes the record, stores it, and returns it. |
| `all()` | Returns all records in append order (`readonly TraceRecord[]`). |

```ts
const log = new TraceLog();
const record = log.append({
  change: "Marked claim clm_2 uncertain",
  rationale: "No supporting evidence found",
  affected: ["clm_2"],
  verificationStatus: "inconclusive",
  unresolved: ["supporting evidence"],
});
log.all(); // [record]
```

Notes: `all()` returns the internal array by reference — treat it as read-only.
The log is in-memory only; persistence is the caller's responsibility (see
[ARCHITECTURE.md](ARCHITECTURE.md#known-limitations)).
