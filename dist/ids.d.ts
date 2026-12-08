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
export type TaskId = string & {
    readonly __brand: "TaskId";
};
export type TaskContractId = string & {
    readonly __brand: "TaskContractId";
};
export type ApprovalId = string & {
    readonly __brand: "ApprovalId";
};
export type BlueprintId = string & {
    readonly __brand: "BlueprintId";
};
export type AuditEventId = string & {
    readonly __brand: "AuditEventId";
};
export declare const Ids: {
    source: () => SourceId;
    claim: () => ClaimId;
    hypothesis: () => HypothesisId;
    finding: () => FindingId;
    check: () => CheckId;
    task: () => TaskId;
    taskContract: () => TaskContractId;
    approval: () => ApprovalId;
    blueprint: () => BlueprintId;
    auditEvent: () => AuditEventId;
};
