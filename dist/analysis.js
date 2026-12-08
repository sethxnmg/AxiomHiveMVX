export function findGaps(claims) {
    return claims
        .filter((c) => c.support.length === 0)
        .map((c) => ({ claimId: c.id, missing: "supporting evidence" }));
}
export function detectConflicts(claims) {
    const conflicts = [];
    for (const c of claims) {
        if (c.counterevidence.length > 0 && c.status === "verified") {
            conflicts.push(c.id);
        }
    }
    return conflicts;
}
export function preserveUncertainty(claims) {
    return claims.map((c) => c.support.length === 0 && c.status === "verified"
        ? { ...c, status: "uncertain" }
        : c);
}
export function keepHypothesesDistinct(hypotheses) {
    const seen = new Set();
    return hypotheses.filter((h) => {
        if (seen.has(h.statement))
            return false;
        seen.add(h.statement);
        return true;
    });
}
export { claimsDependingOn, invalidateDependents, invalidationReport, staleClaimIds } from "./dependencies.js";
