import { ClaimId, SourceId } from "./ids.js";
export type ClaimStatus = "unverified" | "verified" | "rejected" | "uncertain";
export interface Claim {
    id: ClaimId;
    statement: string;
    status: ClaimStatus;
    confidence: number;
    support: SourceId[];
    counterevidence: SourceId[];
}
