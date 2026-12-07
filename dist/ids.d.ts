export type SourceId = string & {
    readonly __brand: "SourceId";
};
export type ClaimId = string & {
    readonly __brand: "ClaimId";
};
export type HypothesisId = string & {
    readonly __brand: "HypothesisId";
};
export type FindingId = string & {
    readonly __brand: "FindingId";
};
export type CheckId = string & {
    readonly __brand: "CheckId";
};
export type TaskContractId = string & {
    readonly __brand: "TaskContractId";
};
export type ApprovalId = string & {
    readonly __brand: "ApprovalId";
};
export declare const Ids: {
    source: () => SourceId;
    claim: () => ClaimId;
    hypothesis: () => HypothesisId;
    finding: () => FindingId;
    check: () => CheckId;
    taskContract: () => TaskContractId;
    approval: () => ApprovalId;
};
