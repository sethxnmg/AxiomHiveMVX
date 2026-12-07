import { SourceId } from "./ids.js";

export type EpistemicType =
  | "fact"
  | "estimate"
  | "inference"
  | "hypothesis"
  | "recommendation"
  | "unverified";

export const EPISTEMIC_LABELS: Record<EpistemicType, string> = {
  fact: "Fact",
  estimate: "Estimate",
  inference: "Inference",
  hypothesis: "Hypothesis",
  recommendation: "Recommendation",
  unverified: "Unverified",
};

export interface TypedStatement {
  text: string;
  epistemicType: EpistemicType;
  sourceIds: SourceId[];
}

export function typedStatement(
  text: string,
  epistemicType: EpistemicType,
  sourceIds: SourceId[] = [],
): TypedStatement {
  return { text, epistemicType, sourceIds };
}

export function formatTypedStatement(statement: TypedStatement): string {
  return `[${EPISTEMIC_LABELS[statement.epistemicType]}] ${statement.text}`;
}

export function epistemicIssues(statement: TypedStatement): string[] {
  const issues: string[] = [];
  if (statement.text.trim().length === 0) {
    issues.push("Statement text is empty");
  }
  if (statement.epistemicType === "fact" && statement.sourceIds.length === 0) {
    issues.push("Fact statements require at least one verified source");
  }
  return issues;
}

export const INSUFFICIENT_INFORMATION_MESSAGE = "we don't have enough information" as const;

export interface NullAssertResult {
  sufficient: boolean;
  message: string;
  verifiedSourceCount: number;
}

export function nullAssert(verifiedSourceIds: readonly string[]): NullAssertResult {
  const sufficient = verifiedSourceIds.length > 0;
  return {
    sufficient,
    message: sufficient ? "" : INSUFFICIENT_INFORMATION_MESSAGE,
    verifiedSourceCount: verifiedSourceIds.length,
  };
}
