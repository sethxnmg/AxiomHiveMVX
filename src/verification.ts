import { CheckId, ClaimId } from "./ids.js";
import { Evidence, RELEVANCE_RANK, SourceMaterial } from "./evidence.js";

export type CheckResultStatus = "pass" | "fail" | "inconclusive";

export interface Check {
  id: CheckId;
  name: string;
  description: string;
}

export interface CheckResult {
  checkId: CheckId;
  claimId: ClaimId;
  status: CheckResultStatus;
  notes?: string;
}

export function runCheck(check: Check, claimId: ClaimId, status: CheckResultStatus, notes?: string): CheckResult {
  return { checkId: check.id, claimId, status, notes };
}

export interface EligibilityContext {
  evidenceBySourceId: ReadonlyMap<string, Evidence>;
  sourcesById: ReadonlyMap<string, SourceMaterial>;
  checks: readonly CheckResult[];
}

export interface EligibilityResult {
  eligible: boolean;
  reasons: string[];
}

export function evaluateVerifiedEligibility(
  claim: { id: ClaimId; support: readonly string[]; counterevidence: readonly string[]; validity?: string },
  ctx: EligibilityContext,
): EligibilityResult {
  const reasons: string[] = [];
  if (claim.validity !== undefined && claim.validity !== "current") {
    reasons.push(`claim validity is "${claim.validity}", not "current"`);
  }
  const supportEvidence = claim.support.map((id) => ctx.evidenceBySourceId.get(id)).filter((e): e is Evidence => e !== undefined);
  const directSupport = supportEvidence.filter((e) => e.supportType === "direct");
  if (directSupport.length === 0) reasons.push("no direct supporting evidence (FR-4.4.2a)");
  const hasPassingCheck = ctx.checks.some((c) => c.claimId === claim.id && c.status === "pass");
  if (!hasPassingCheck) reasons.push("no passing verification check for this claim (FR-4.4.2b)");
  const strongestSupport = supportEvidence.reduce((max, e) => Math.max(max, RELEVANCE_RANK[e.relevance]), 0);
  const unresolvedCounter = claim.counterevidence
    .map((id) => ctx.evidenceBySourceId.get(id))
    .filter((e): e is Evidence => e !== undefined)
    .filter((e) => RELEVANCE_RANK[e.relevance] >= strongestSupport);
  if (strongestSupport > 0 && unresolvedCounter.length > 0) {
    reasons.push("unresolved counterevidence of equal or greater relevance (FR-4.4.2c)");
  }
  if (claim.support.length === 0) reasons.push("no supporting evidence at all");
  return { eligible: reasons.length === 0, reasons };
}

export function validateConfidence(confidence: number): string[] {
  const problems: string[] = [];
  if (!Number.isFinite(confidence)) problems.push("confidence is not finite");
  else if (confidence < 0 || confidence > 1) problems.push("confidence is outside [0, 1]");
  return problems;
}
