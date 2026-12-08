import { Claim } from "./claims.js";
import { ClaimId } from "./ids.js";

export interface DependencyInvalidation {
  claimId: ClaimId;
  invalidatedBy: string;
  previousStatus: Claim["status"];
}

export function claimsDependingOn(claims: readonly Claim[], dependencyId: string): Claim[] {
  return claims.filter((c) => c.dependsOn.includes(dependencyId));
}

export function invalidateDependents(claims: readonly Claim[], changedDependencyIds: readonly string[]): Claim[] {
  const stale = new Set<string>(changedDependencyIds);
  let grew = true;
  const result = claims.map((c) => ({ ...c, dependsOn: [...c.dependsOn] }));
  while (grew) {
    grew = false;
    for (const claim of result) {
      if (claim.validity === "current" && claim.dependsOn.some((d) => stale.has(d))) {
        claim.validity = "stale";
        stale.add(claim.id);
        grew = true;
      }
    }
  }
  return result;
}

export function invalidationReport(
  claims: readonly Claim[],
  changedDependencyIds: readonly string[],
): DependencyInvalidation[] {
  const invalidated = new Set(changedDependencyIds);
  const report: DependencyInvalidation[] = [];
  for (const c of claims) {
    const hit = c.dependsOn.find((dependency) => invalidated.has(dependency));
    if (hit !== undefined) {
      report.push({ claimId: c.id, invalidatedBy: hit, previousStatus: c.status });
    }
  }
  return report;
}

export function staleClaimIds(claims: readonly Claim[]): string[] {
  return claims.filter((c) => c.validity === "stale").map((c) => c.id);
}
