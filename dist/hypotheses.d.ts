import { HypothesisId } from "./ids.js";
export interface Hypothesis {
    id: HypothesisId;
    statement: string;
    assumptions: string[];
    supportingEvidence: string[];
    counterevidence: string[];
    unresolvedGaps: string[];
    epistemicTag: "hypothesis";
    status: "proposed" | "supported" | "weakened" | "rejected";
}
