import { Claim } from "./claims.js";

export function invalidateDependents(claims: readonly Claim[], changedDependencyId: string): Claim[] {
  const stale = new Set<string>([changedDependencyId]);
  let grew = true;
  const result = claims.map((c) => ({ ...c }));
  while (grew) {
    grew = false;
    for (const claim of result) {
      if (claim.validity === "current" && claim.dependsOn.some((d) => stale.has(d.id))) {
        claim.validity = "stale";
        stale.add(claim.id);
        grew = true;
      }
    }
  }
  return result;
}

export function flagStaleDependents(claims: readonly Claim[], changedDependencyIds: readonly string[]): Claim[] {
  let current: Claim[] = claims.map((c) => ({ ...c }));
  for (const id of changedDependencyIds) {
    current = invalidateDependents(current, id);
  }
  return current;
}

export function staleClaimIds(claims: readonly Claim[]): string[] {
  return claims.filter((c) => c.validity === "stale").map((c) => c.id);
}
