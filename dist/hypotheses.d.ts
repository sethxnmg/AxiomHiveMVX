import { HypothesisId } from "./ids.js";
export interface Hypothesis {
    id: HypothesisId;
    statement: string;
    assumptions: string[];
    supportingEvidence: string[];
    status: "proposed" | "supported" | "weakened" | "rejected";
}
