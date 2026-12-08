import { Claim, ClaimStatus } from "./claims.js";
import { Hypothesis } from "./hypotheses.js";

export interface EvidenceGap {
  claimId: string;
  missing: string;
}

export function findGaps(claims: Claim[]): EvidenceGap[] {
  return claims
    .filter((c) => c.support.length === 0)
    .map((c) => ({ claimId: c.id, missing: "supporting evidence" }));
}

export function detectConflicts(claims: Claim[]): string[] {
  const conflicts: string[] = [];
  for (const c of claims) {
    if (c.counterevidence.length > 0 && c.status === "verified") {
      conflicts.push(c.id);
    }
  }
  return conflicts;
}

export function preserveUncertainty(claims: Claim[]): Claim[] {
  return claims.map((c) =>
    c.support.length === 0 && c.status === "verified"
      ? { ...c, status: "uncertain" as ClaimStatus }
      : c
  );
}

export function keepHypothesesDistinct(hypotheses: Hypothesis[]): Hypothesis[] {
  const seen = new Set<string>();
  return hypotheses.filter((h) => {
    if (seen.has(h.statement)) return false;
    seen.add(h.statement);
    return true;
  });
}

export { claimsDependingOn, invalidateDependents, invalidationReport, staleClaimIds } from "./dependencies.js";
export type { DependencyInvalidation } from "./dependencies.js";
