import { Claim } from "./claims.js";
import { Hypothesis } from "./hypotheses.js";
export interface EvidenceGap {
    claimId: string;
    missing: string;
}
export declare function findGaps(claims: Claim[]): EvidenceGap[];
export declare function detectConflicts(claims: Claim[]): string[];
export declare function preserveUncertainty(claims: Claim[]): Claim[];
export declare function keepHypothesesDistinct(hypotheses: Hypothesis[]): Hypothesis[];
export { claimsDependingOn, invalidateDependents, invalidationReport, staleClaimIds } from "./dependencies.js";
export type { DependencyInvalidation } from "./dependencies.js";
