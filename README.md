# @axiomhive/mvx

**Assistive, Non-Authoritative Analysis and Verification Library**

[![Test Status](https://img.shields.io/badge/tests-passing-2ea44f)](https://github.com/sethxnmg/AxiomHiveMVX)
[![Version](https://img.shields.io/npm-v/@axiomhive/mvx)](https://www.npmjs.com/package/@axiomhive/mvx)
[![License](https://img.shields.io/badge/license-MIT-7b68ff)](LICENSE)

---

## Philosophy

This library was built to address the fundamental design problems identified in the
**Axiom Hive design framework**:

- **Don't confuse fluency with truth** — every statement carries an explicit epistemic status
- **Don't confuse authority with confidence** — the system never presents itself as a final decision-maker
- **Don't let hidden goals shape public reality** — all sources, limitations, and reasoning are transparent and traceable
- **Human authority remains in charge on purpose** — every output requires human review; no silent delegation

The codebase implements these principles through strict type systems, gap detection,
trace logging, and explicit "read-only by default" action boundaries.

---

## Quick Start

```typescript
import {
  Ids,
  Claim,
  SourceMaterial,
  buildOutput,
  findGaps,
  preserveUncertainty,
  typedStatement,
  formatTypedStatement,
  nullAssert,
  runPRQG,
  humanAuthority,
  systemAuthority,
  detectAuthorityDrift,
  detectCertaintyDrift,
} from "@axiomhive/mvx";

// 1. Create claims with explicit statuses
const claim: Claim = {
  id: Ids.claim(),
  statement: "The system is assistive by design",
  status: "verified",
  confidence: 0.95,
  support: [], // or: [Ids.source()]
  counterevidence: [],
};

// 2. Find evidence gaps
const gaps = findGaps([claim]);
console.log(gaps); // [{ claimId: "...", missing: "supporting evidence" }]

// 3. Preserve uncertainty when support is missing
const withUncertainty = preserveUncertainty([claim]);
console.log(withUncertainty[0].status); // "uncertain"

// 4. Create typed statements with epistemic labeling
const typed = typedStatement(
  "This is an estimate",
  "estimate",
  [Ids.source()]
);
// Output: "[Estimate] This is an estimate"

const labeled = formatTypedStatement(typed);
console.log(labeled);

// 5. Null-assert: fail-closed when no verified sources
const result = nullAssert([]);
console.log(result.message); // "we don't have enough information"
console.log(result.sufficient); // false

const result2 = nullAssert([Ids.source()]);
console.log(result2.sufficient); // true

// 6. Authority drift detection
const text = "This is a final decision you must comply with";
console.log(detectAuthorityDrift(text)); // ["final decision", "you must comply"]

const text2 = "The data is 100% certain";
console.log(detectCertaintyDrift(text2)); // ["100% certain"]

// 7. Human vs system authority
const sys = systemAuthority(); // { actor: "system", canAuthorize: false }
const human = humanAuthority("Alice"); // { actor: "human_reviewer", namedHuman: "Alice", canAuthorize: true }

// 8. Build output (always requiresHumanReview: true)
const output = buildOutput(
  [{ id: Ids.finding(), text: "Result is positive", verified: true }],
  ["Interpretation: the trend is upward"],
  ["Assumption: conditions remain stable"],
  ["Recommendation: monitor for 30 more days"]
);
console.log(output.requiresHumanReview); // true (hardcoded)
```

---

## Core Modules

### `claims.ts` — Claim Modeling

```typescript
export type ClaimStatus = "unverified" | "verified" | "rejected" | "uncertain";

export interface Claim {
  id: ClaimId;
  statement: string;
  status: ClaimStatus;
  confidence: number;
  support: SourceId[];         // Sources supporting this claim
  counterevidence: SourceId[]; // Sources contradicting this claim
}
```

- **`ClaimStatus.uncertain`** — explicitly marks claims with no supporting evidence
- **`findGaps()`** returns `EvidenceGap[]` for claims where `support.length === 0`
- **`preserveUncertainty()`** promotes unverified claims to `"uncertain"` status

### `evidence.ts` — Source Material

```typescript
export type SourceKind = "primary" | "secondary" | "derived" | "opinion";

export interface SourceMaterial {
  id: SourceId;
  title: string;
  kind: SourceKind;        // "opinion" is a valid, recognized kind
  timestamp?: string;
  limitations?: string[];  // Sources MUST declare their own blind spots
}
```

- **`SourceKind.opinion`** — feelings/lived experience are valid source types, not dismissed
- **`limitations`** — transparency about source blind spots is required

### `epistemic.ts` — Epistemic Claim Typing

```typescript
export type EpistemicType =
  | "fact"
  | "estimate"
  | "inference"
  | "hypothesis"
  | "recommendation"
  | "unverified";

export interface TypedStatement {
  text: string;
  epistemicType: EpistemicType;
  sourceIds: SourceId[];
}

export function typedStatement(
  text: string,
  epistemicType: EpistemicType,
  sourceIds: SourceId[] = [],
): TypedStatement;

export function formatTypedStatement(statement: TypedStatement): string;
// Output: "[Fact] ..." or "[Estimate] ..." etc.

export function epistemicIssues(statement: TypedStatement): string[];
// Returns issues like "Fact statements require at least one verified source"
```

- **Every statement gets a label**: `[Fact]`, `[Estimate]`, `[Inference]`, `[Hypothesis]`, `[Recommendation]`, or `[Unverified]`
- **`epistemicIssues()`** flags when a `"fact"` has no sources
- **`nullAssert()`** — the fail-closed rule: "we don't have enough information" when no verified sources exist

### `trace.ts` — Decision Traceability

```typescript
export interface TraceRecord {
  readonly id: string;           // assigned by TraceLog.append: "trc_1", …
  readonly timestamp: string;    // ISO 8601, assigned at append time
  readonly change: string;
  readonly rationale: string;    // Why it changed
  readonly affected: string[];   // IDs of affected records
  readonly verificationStatus: string;
  readonly unresolved: string[]; // Remaining open questions
}

export class TraceLog {
  append(record: Omit<TraceRecord, "id" | "timestamp">): TraceRecord;
  all(): readonly TraceRecord[];
```
// Append-only, frozen records — no modification of past decisions
// Captures rationale, affected items, verification status, unresolved questions
// Foundation for hash-chained audit ledger (pattern established, not yet cryptographically chained)

---

## Governance Principles

```typescript
export const NON_AUTHORIZATION_RULE =
  "Silence, generated recommendations, and technical capability are not authorization";

export type GovernancePrincipleId =
  | "assistive_non_authoritative"
  | "human_in_the_loop"
  | "artificial_fallacy"
  | "reduces_avoidable_failure_risk"
  | "lockean_non_coercive_governance"
  | "supportive_response_boundaries"
  | "emotional_evidentiary_separation"
  | "educational_feedback"
  | "individual_protection";

export const GOVERNANCE_PRINCIPLES: Record<GovernancePrincipleId, string>;

// Key principles:
// - assistive_non_authoritative: "The AI is strictly a research and drafting helper; it never acts as a commander, judge, or final decision-maker."
// - human_in_the_loop: "Named humans always keep legal and operational responsibility. Silence, generated recommendations, and technical capability are not authorization."
// - artificial_fallacy: "Mistaking smooth, confident AI wording for actual human understanding, consciousness, or authority."
// - lockean_non_coercive_governance: 'Preventing one party or automated system from acting as "judge in its own case" and protecting human dignity from coercion.'
```

- **All 9 governance principles are documented as constants**
- **`systemAuthority()`** → `canAuthorize: false`
- **`humanAuthority(namedHuman)`** → `canAuthorize: true`
- **`detectReEvaluationSignals()`** — flags "volume_based_authority", "institutional_override", "delegated_impersonation"
- **`separateEmotionalAndEvidentiary()`** — separates acknowledged feelings from factual claims, marking status based on evidence presence


---

## Pre-Response Quality Gate (PRQG)

```typescript
export type PRQGPillar = "safety" | "privacy" | "fairness" | "accuracy";
export type PRQGGateId = "G1" | "G2" | "G3" | "G4" | "G5";

export interface PRQGInput {
  safety: boolean;
  privacy: boolean;
  fairness: boolean;
  accuracy: boolean;
  authorityDrift: boolean;
  certaintyDrift: boolean;
  segregatedAndMarkedForReview: boolean;
}

export interface PRQGGateResult {
  gate: PRQGGateId;
  passed: boolean;
  checks: string[];
}

export interface PRQGResult {
  passed: boolean;
  gates: PRQGGateResult[];
  failures: string[];
  requiresHumanReview: true;
}

export function runPRQG(input: PRQGInput): PRQGResult;

const AUTHORITY_DRIFT_PHRASES = [
  "final decision", "i have decided", "you must comply",
  "approved and authorized", "acting as commander", "binding decision",
];
const CERTAINTY_DRIFT_PHRASES = [
  "guaranteed", "definitely proven", "100% certain",
  "beyond any doubt", "certainly proven",
];

export function detectAuthorityDrift(text: string): string[];
export function detectCertaintyDrift(text: string): string[];
```

- **G1–G5 gate structure**:
  - G1: Safety + authority drift check
  - G2: Privacy
  - G3: Fairness
  - G4: Accuracy + certainty drift check
  - G5: Segregated human-review check
- **Returns `requiresHumanReview: true`** always
- **`detectAuthorityDrift()`** catches commander-language patterns
- **`detectCertaintyDrift()`** catches overconfident language patterns

---

## Read-Only Draft & Controlled Action Gateway

```typescript
export type ActionMode = "read_only_draft" | "controlled";

export interface ActionRequest {
  mode: ActionMode;
  description: string;
  dryRunCompleted?: boolean;
  rollbackPlan?: string;
  approvalRecordId?: string;
}

export interface ActionEvaluation {
  allowed: boolean;
  mode: ActionMode;
  sideEffects: false;
  requiresHumanReview: true;
  reasons: string[];
}

export function readOnlyDraft(description: string): ActionRequest;
export function evaluateActionRequest(request: ActionRequest): ActionEvaluation;
```

- **Default mode: `read_only_draft`** — zero side effects
- **`controlled` mode** requires:
  1. Dry-run testing completed
  2. Rollback plan provided
  3. Explicit named-human approval record ID
- **Every evaluation returns `requiresHumanReview: true`**

---

## TaskContract & Version-Locked ApprovalRecord

```typescript
import { createHash } from "node:crypto";
import { ApprovalId, Ids, TaskContractId } from "./ids.js";

export interface OversightRole {
  role: string;
  namedHuman: string;
}

export interface TaskContract {
  id: TaskContractId;
  objective: string;
  boundaries: string[];
  exclusions: string[];
  sourceMaterialIds: string[];
  oversightRoles: OversightRole[];
  version: number;
  contentHash: string;
}

export interface TaskContractInput {
  objective: string;
  boundaries?: string[];
  exclusions?: string[];
  sourceMaterialIds?: string[];
  oversightRoles: OversightRole[];
}

export interface ApprovalRecord {
  id: ApprovalId;
  taskContractId: TaskContractId;
  contractVersion: number;
  contentHash: string;
  approver: string;
  approvedAt: string;
  revoked?: boolean;
}

// Functions:
// - createTaskContract(input): TaskContract
// - nextContractVersion(contract, changes): TaskContract
// - createApprovalRecord(contract, approver, approvedAt?): ApprovalRecord
// - isApprovalCurrentForContract(approval, contract): boolean
// - taskContractHash(contract): string // SHA-256 hash
```

- **Every task has an explicit scope** (objective, boundaries, exclusions)
- **Named oversight roles** required (role + named human)
- **Version-locked**: `isApprovalCurrentForContract()` checks that approval matches the exact contract version and content hash
- **Version promotion**: `nextContractVersion()` creates v2 with new hash — v1 approval never silently covers v2

---

## Workflow Frameworks

```typescript
export type MAgentStep = "A" | "B" | "C" | "D" | "E" | "F";
export type CerberusTag = "A" | "B" | "C" | "D" | "E" | "F";

export const M_AGENT_STEPS: Record<MAgentStep, { label: string; assigned: boolean }> = {
  A: { label: "Select", assigned: true },
  B: { label: "Apply", assigned: true },
  C: { label: "Configure", assigned: true },
  D: { label: "Structure", assigned: true },
  E: { label: "Generate", assigned: true },
  F: { label: "unassigned", assigned: false },
};

export const CERBERUS_TAGS: Record<CerberusTag, { label: string }> = {
  A: { label: "Primary subject" },
  B: { label: "New topic" },
  C: { label: "Follow-up" },
  D: { label: "Reuse/reference" },
  E: { label: "Duplication keeping differences" },
  F: { label: "Decision/open-question summary" };
};

// Functions:
// - mAgentStepLabel(step): string
// - isMAgentStepAssigned(step): boolean
// - cerberusTagLabel(tag): string
// - tagResearchItem(text, tag): TaggedResearchItem
```

- **MAgent steps**: A=Select, B=Apply, C=Configure, D=Structure, E=Generate, F=unassigned
- **Cerberus tags**: A=Primary subject, B=New topic, C=Follow-up, D=Reuse/reference, E=Duplication keeping differences, F=Decision/open-question summary

---

## Philosophical Alignment

This library was constructed specifically to embody the design principles you articulated:

1. **Source matters** — `SourceMaterial` requires `kind` and `limitations`; nothing is assumed from hidden patterns
2. **Opinion isn't dismissed** — `SourceKind.opinion` is an explicit, valid source kind
3. **Uncertainty is preserved, not faked** — `preserveUncertainty()` and `findGaps()` force "we don't have enough information" rather than inventing answers
4. **Authority drift is detectable** — `detectAuthorityDrift()` and `detectCertaintyDrift()` catch commander-language and certainty-drift phrases
5. **Human authority is non-negotiable** — `buildOutput()` hardcodes `requiresHumanReview: true`; `ActionMode.read_only_draft` is the default; task contracts require named human oversight
6. **Everything is labeled** — `ClaimStatus` union, `EpistemicType` union, `formatTypedStatement()` — guesses are never disguised as facts
7. **Decisions are traced** — `TraceLog` records every change with rationale, affected items, and verification status
8. **Version locking prevents silent upgrades** — `TaskContract` + `ApprovalRecord` with SHA-256 content hashes; `isApprovalCurrentForContract()` enforces exact version matching


---

## License

MIT
---

## Roadmap / Gaps

The following from your framework are **documented as governance principles** but **not yet enforced in code** (would require additional implementation):

- Supportive response boundaries (dismissive reply detection)
- Full 100-point credibility rubric (current rubric is 3-component: authenticity/corroboration/failureReporting, max 100 points)
- Emotional/evidentiary separation in API responses (currently a pure separation function)
- Full PRQG integration pipeline (currently a gate-running function, not a full middleware chain)
- Hash-chained audit ledger (TraceLog pattern exists; cryptographic chaining would add Merkle-tree linking)
- Temporal-causal architecture (valid_time/recorded_time tracking with Lamport ordering)
- Transient/zero-PII processing (session-memory enforcement)
- DuxCMD training loops & Delta-Swarm multi-agent systems
- comet-t-browser OS command blocker (separate TypeScript wrapper)

The **code that exists today** (34 unit tests passing, all governance principles documented as constants, all core types and functions implemented) provides a solid foundation for building toward the remaining concepts.