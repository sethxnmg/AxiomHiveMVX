import { CheckId, ClaimId } from "./ids.js";
import { Evidence, SourceMaterial } from "./evidence.js";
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
export declare function runCheck(check: Check, claimId: ClaimId, status: CheckResultStatus, notes?: string): CheckResult;
export interface EligibilityContext {
    evidenceBySourceId: ReadonlyMap<string, Evidence>;
    sourcesById: ReadonlyMap<string, SourceMaterial>;
    checks: readonly CheckResult[];
}
export interface EligibilityResult {
    eligible: boolean;
    reasons: string[];
}
export declare function evaluateVerifiedEligibility(claim: {
    id: ClaimId;
    support: readonly string[];
    counterevidence: readonly string[];
    validity?: string;
}, ctx: EligibilityContext): EligibilityResult;
export declare function validateConfidence(confidence: number): string[];
