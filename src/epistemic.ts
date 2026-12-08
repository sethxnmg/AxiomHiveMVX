import { CheckId, SourceId } from "./ids.js";

export type EpistemicTag = "fact" | "estimate" | "inference" | "hypothesis" | "recommendation" | "unverified";

export const EPISTEMIC_TAGS: readonly EpistemicTag[] = ["fact", "estimate", "inference", "hypothesis", "recommendation", "unverified"];

export interface TypedStatement {
  text: string;
  tag: EpistemicTag;
  sourceIds: SourceId[];
  checkIds: CheckId[];
}

export function typedStatement(text: string, tag: EpistemicTag, sourceIds: SourceId[] = [], checkIds: CheckId[] = []): TypedStatement {
  return { text, tag, sourceIds, checkIds };
}

export function isFactLike(tag: EpistemicTag): boolean {
  return tag === "fact";
}
