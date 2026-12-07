export type ActionMode = "read_only_draft" | "controlled";

export interface ActionRequest {
  mode: ActionMode;
  description: string;
  dryRunCompleted?: boolean;
  rollbackPlan?: string;
  approvalRecordId?: string;
}

export interface ActionEvaluation {
  allowed: boolean;
  mode: ActionMode;
  sideEffects: false;
  requiresHumanReview: true;
  reasons: string[];
}

export function readOnlyDraft(description: string): ActionRequest {
  return { mode: "read_only_draft", description };
}

export function evaluateActionRequest(request: ActionRequest): ActionEvaluation {
  const reasons: string[] = [];
  if (request.description.trim().length === 0) {
    reasons.push("Action description is required");
  }
  if (request.mode === "read_only_draft") {
    if (reasons.length === 0) {
      reasons.push("Read-only draft mode: no side effects");
    }
    return {
      allowed: reasons.length === 0,
      mode: request.mode,
      sideEffects: false,
      requiresHumanReview: true,
      reasons,
    };
  }
  if (request.dryRunCompleted !== true) {
    reasons.push("Dry-run testing is required before any real-world change");
  }
  if (!request.rollbackPlan || request.rollbackPlan.trim().length === 0) {
    reasons.push("Rollback plan is required before any real-world change");
  }
  if (!request.approvalRecordId || request.approvalRecordId.trim().length === 0) {
    reasons.push("Explicit named-human approval is required before any real-world change");
  }
  if (reasons.length === 0) {
    reasons.push(
      "All controlled-action prerequisites are satisfied; this library itself performs no action",
    );
  }
  return {
    allowed: reasons.length === 0,
    mode: request.mode,
    sideEffects: false,
    requiresHumanReview: true,
    reasons,
  };
}
