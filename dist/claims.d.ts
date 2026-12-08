import { EpistemicTag } from "./epistemic.js";
import { ClaimId, SourceId } from "./ids.js";
export type ClaimStatus = "unverified" | "verified" | "rejected" | "uncertain";
export type DependencyKind = "source" | "law" | "assumption" | "safety-assumption";
export interface DependencyRef {
    id: string;
    kind: DependencyKind;
}
export type ClaimValidity = "current" | "stale" | "superseded";
export interface Claim {
    id: ClaimId;
    statement: string;
    status: ClaimStatus;
    confidence: number;
    epistemicTag: EpistemicTag;
    support: SourceId[];
    counterevidence: SourceId[];
    dependsOn: string[];
    validity: ClaimValidity;
    supersededBy?: ClaimId;
}
