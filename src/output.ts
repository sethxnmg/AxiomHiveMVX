import { FindingId } from "./ids.js";

export interface Finding {
  id: FindingId;
  text: string;
  verified: boolean;
}

export interface Output {
  findings: Finding[];
  interpretations: string[];
  assumptions: string[];
  recommendations: string[];
  requiresHumanReview: true;
}

export function buildOutput(
  findings: Finding[],
  interpretations: string[],
  assumptions: string[],
  recommendations: string[]
): Output {
  return { findings, interpretations, assumptions, recommendations, requiresHumanReview: true };
}
