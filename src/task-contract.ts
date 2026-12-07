import { createHash } from "node:crypto";
import { ApprovalId, Ids, TaskContractId } from "./ids.js";

export interface OversightRole {
  role: string;
  namedHuman: string;
}

export interface TaskContract {
  id: TaskContractId;
  objective: string;
  boundaries: string[];
  exclusions: string[];
  sourceMaterialIds: string[];
  oversightRoles: OversightRole[];
  version: number;
  contentHash: string;
}

export interface TaskContractInput {
  objective: string;
  boundaries?: string[];
  exclusions?: string[];
  sourceMaterialIds?: string[];
  oversightRoles: OversightRole[];
}

export interface ApprovalRecord {
  id: ApprovalId;
  taskContractId: TaskContractId;
  contractVersion: number;
  contentHash: string;
  approver: string;
  approvedAt: string;
  revoked?: boolean;
}

function validateContractFields(
  objective: string,
  oversightRoles: OversightRole[],
): void {
  if (objective.trim().length === 0) {
    throw new Error("Task contract objective is required");
  }
  if (oversightRoles.length === 0) {
    throw new Error("Task contract requires at least one named oversight role");
  }
  for (const oversight of oversightRoles) {
    if (oversight.role.trim().length === 0 || oversight.namedHuman.trim().length === 0) {
      throw new Error("Each oversight role requires a role and a named human");
    }
  }
}

function hashContent(content: {
  objective: string;
  boundaries: string[];
  exclusions: string[];
  sourceMaterialIds: string[];
  oversightRoles: OversightRole[];
  version: number;
}): string {
  const canonical = JSON.stringify({
    objective: content.objective,
    boundaries: content.boundaries,
    exclusions: content.exclusions,
    sourceMaterialIds: content.sourceMaterialIds,
    oversightRoles: content.oversightRoles.map((o) => ({
      role: o.role,
      namedHuman: o.namedHuman,
    })),
    version: content.version,
  });
  return createHash("sha256").update(canonical).digest("hex");
}

export function taskContractHash(
  contract: Pick<
    TaskContract,
    "objective" | "boundaries" | "exclusions" | "sourceMaterialIds" | "oversightRoles" | "version"
  >,
): string {
  return hashContent(contract);
}

export function createTaskContract(input: TaskContractInput): TaskContract {
  validateContractFields(input.objective, input.oversightRoles);
  const content = {
    objective: input.objective,
    boundaries: input.boundaries ?? [],
    exclusions: input.exclusions ?? [],
    sourceMaterialIds: input.sourceMaterialIds ?? [],
    oversightRoles: input.oversightRoles,
    version: 1,
  };
  return { id: Ids.taskContract(), ...content, contentHash: hashContent(content) };
}

export function nextContractVersion(
  contract: TaskContract,
  changes: Partial<TaskContractInput>,
): TaskContract {
  const merged: TaskContractInput = {
    objective: changes.objective ?? contract.objective,
    boundaries: changes.boundaries ?? contract.boundaries,
    exclusions: changes.exclusions ?? contract.exclusions,
    sourceMaterialIds: changes.sourceMaterialIds ?? contract.sourceMaterialIds,
    oversightRoles: changes.oversightRoles ?? contract.oversightRoles,
  };
  validateContractFields(merged.objective, merged.oversightRoles);
  const content = { ...merged, version: contract.version + 1 };
  return {
    id: contract.id,
    ...merged,
    boundaries: merged.boundaries ?? [],
    exclusions: merged.exclusions ?? [],
    sourceMaterialIds: merged.sourceMaterialIds ?? [],
    version: content.version,
    contentHash: hashContent({
      objective: content.objective,
      boundaries: content.boundaries ?? [],
      exclusions: content.exclusions ?? [],
      sourceMaterialIds: content.sourceMaterialIds ?? [],
      oversightRoles: content.oversightRoles,
      version: content.version,
    }),
  };
}

export function createApprovalRecord(
  contract: TaskContract,
  approver: string,
  approvedAt: string = new Date().toISOString(),
): ApprovalRecord {
  if (approver.trim().length === 0) {
    throw new Error("Approval requires a named approver");
  }
  return Object.freeze({
    id: Ids.approval(),
    taskContractId: contract.id,
    contractVersion: contract.version,
    contentHash: contract.contentHash,
    approver: approver.trim(),
    approvedAt,
  });
}

export function isApprovalCurrentForContract(
  approval: ApprovalRecord,
  contract: TaskContract,
): boolean {
  return (
    approval.revoked !== true &&
    approval.taskContractId === contract.id &&
    approval.contractVersion === contract.version &&
    approval.contentHash === contract.contentHash
  );
}
