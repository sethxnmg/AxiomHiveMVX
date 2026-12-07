import { Claim, ClaimStatus } from "./claims.js";
import { ClaimId } from "./ids.js";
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

export interface DependencyInvalidation {
  claimId: ClaimId;
  invalidatedBy: string;
  previousStatus: ClaimStatus;
}

export function claimsDependingOn(claims: Claim[], dependencyId: string): Claim[] {
  return claims.filter((c) => c.dependsOn?.includes(dependencyId) ?? false);
}

export function invalidateDependents(
  claims: Claim[],
  invalidatedDependencyIds: readonly string[],
): Claim[] {
  const invalidated = new Set(invalidatedDependencyIds);
  return claims.map((c) => {
    const hit = c.dependsOn?.find((dependency) => invalidated.has(dependency));
    if (hit === undefined) {
      return c;
    }
    return {
      ...c,
      status: "invalidated" as ClaimStatus,
      invalidatedBy: hit,
    };
  });
}

export function invalidationReport(
  claims: Claim[],
  invalidatedDependencyIds: readonly string[],
): DependencyInvalidation[] {
  const invalidated = new Set(invalidatedDependencyIds);
  const report: DependencyInvalidation[] = [];
  for (const c of claims) {
    const hit = c.dependsOn?.find((dependency) => invalidated.has(dependency));
    if (hit !== undefined) {
      report.push({ claimId: c.id, invalidatedBy: hit, previousStatus: c.status });
    }
  }
  return report;
}
