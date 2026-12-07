import { ClaimId, SourceId } from "./ids.js";
export type ClaimStatus = "unverified" | "verified" | "rejected" | "uncertain" | "invalidated";
export interface Claim {
    id: ClaimId;
    statement: string;
    status: ClaimStatus;
    confidence: number;
    support: SourceId[];
    counterevidence: SourceId[];
    dependsOn?: string[];
    invalidatedBy?: string;
}
