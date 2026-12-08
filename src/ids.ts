export type SourceId = string & { readonly __brand: "SourceId" };
export type ClaimId = string & { readonly __brand: "ClaimId" };
export type HypothesisId = string & { readonly __brand: "HypothesisId" };
export type FindingId = string & { readonly __brand: "FindingId" };
export type CheckId = string & { readonly __brand: "CheckId" };
export type TaskId = string & { readonly __brand: "TaskId" };
export type TaskContractId = string & { readonly __brand: "TaskContractId" };
export type ApprovalId = string & { readonly __brand: "ApprovalId" };
export type BlueprintId = string & { readonly __brand: "BlueprintId" };
export type AuditEventId = string & { readonly __brand: "AuditEventId" };

let counter = 0;
function nextId(prefix: string): string {
  counter += 1;
  return `${prefix}_${counter}`;
}

export const Ids = {
  source: (): SourceId => nextId("src") as SourceId,
  claim: (): ClaimId => nextId("clm") as ClaimId,
  hypothesis: (): HypothesisId => nextId("hyp") as HypothesisId,
  finding: (): FindingId => nextId("fnd") as FindingId,
  check: (): CheckId => nextId("chk") as CheckId,
  task: (): TaskId => nextId("tsk") as TaskId,
  taskContract: (): TaskContractId => nextId("tsk") as TaskContractId,
  approval: (): ApprovalId => nextId("apr") as ApprovalId,
  blueprint: (): BlueprintId => nextId("blp") as BlueprintId,
  auditEvent: (): AuditEventId => nextId("aud") as AuditEventId,
};
