import { CheckId, ClaimId } from "./ids.js";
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
