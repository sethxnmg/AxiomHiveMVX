import { Claim, ClaimStatus } from "./claims.js";
import { ClaimId } from "./ids.js";
import { Hypothesis } from "./hypotheses.js";
export interface EvidenceGap {
    claimId: string;
    missing: string;
}
export declare function findGaps(claims: Claim[]): EvidenceGap[];
export declare function detectConflicts(claims: Claim[]): string[];
export declare function preserveUncertainty(claims: Claim[]): Claim[];
export declare function keepHypothesesDistinct(hypotheses: Hypothesis[]): Hypothesis[];
export interface DependencyInvalidation {
    claimId: ClaimId;
    invalidatedBy: string;
    previousStatus: ClaimStatus;
}
export declare function claimsDependingOn(claims: Claim[], dependencyId: string): Claim[];
export declare function invalidateDependents(claims: Claim[], invalidatedDependencyIds: readonly string[]): Claim[];
export declare function invalidationReport(claims: Claim[], invalidatedDependencyIds: readonly string[]): DependencyInvalidation[];
