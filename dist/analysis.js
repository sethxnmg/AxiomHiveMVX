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
export function claimsDependingOn(claims, dependencyId) {
    return claims.filter((c) => c.dependsOn?.includes(dependencyId) ?? false);
}
export function invalidateDependents(claims, invalidatedDependencyIds) {
    const invalidated = new Set(invalidatedDependencyIds);
    return claims.map((c) => {
        const hit = c.dependsOn?.find((dependency) => invalidated.has(dependency));
        if (hit === undefined) {
            return c;
        }
        return {
            ...c,
            status: "invalidated",
            invalidatedBy: hit,
        };
    });
}
export function invalidationReport(claims, invalidatedDependencyIds) {
    const invalidated = new Set(invalidatedDependencyIds);
    const report = [];
    for (const c of claims) {
        const hit = c.dependsOn?.find((dependency) => invalidated.has(dependency));
        if (hit !== undefined) {
            report.push({ claimId: c.id, invalidatedBy: hit, previousStatus: c.status });
        }
    }
    return report;
}
