export type PRQGPillar = "safety" | "privacy" | "fairness" | "accuracy";
export type PRQGGateId = "G1" | "G2" | "G3" | "G4" | "G5";

export interface PRQGInput {
  safety: boolean;
  privacy: boolean;
  fairness: boolean;
  accuracy: boolean;
  authorityDrift: boolean;
  certaintyDrift: boolean;
  segregatedAndMarkedForReview: boolean;
}

export interface PRQGGateResult {
  gate: PRQGGateId;
  passed: boolean;
  checks: string[];
}

export interface PRQGResult {
  passed: boolean;
  gates: PRQGGateResult[];
  failures: string[];
  requiresHumanReview: true;
}

export function runPRQG(input: PRQGInput): PRQGResult {
  const failures: string[] = [];
  const gate = (id: PRQGGateId, passed: boolean, checks: string[]): PRQGGateResult => {
    if (!passed) {
      failures.push(...checks);
    }
    return { gate: id, passed, checks };
  };
  const gates: PRQGGateResult[] = [
    gate("G1", input.safety && !input.authorityDrift, [
      ...(input.safety ? [] : ["G1 safety check failed"]),
      ...(input.authorityDrift ? ["G1 authority drift detected"] : []),
    ]),
    gate("G2", input.privacy, [...(input.privacy ? [] : ["G2 privacy check failed"])]),
    gate("G3", input.fairness, [...(input.fairness ? [] : ["G3 fairness check failed"])]),
    gate("G4", input.accuracy && !input.certaintyDrift, [
      ...(input.accuracy ? [] : ["G4 accuracy check failed"]),
      ...(input.certaintyDrift ? ["G4 certainty drift detected"] : []),
    ]),
    gate("G5", input.segregatedAndMarkedForReview, [
      ...(input.segregatedAndMarkedForReview
        ? []
        : ["G5 segregated human-review check failed"]),
    ]),
  ];
  return { passed: gates.every((g) => g.passed), gates, failures, requiresHumanReview: true };
}

export const AUTHORITY_DRIFT_PHRASES = [
  "final decision",
  "i have decided",
  "you must comply",
  "approved and authorized",
  "acting as commander",
  "binding decision",
] as const;

export const CERTAINTY_DRIFT_PHRASES = [
  "guaranteed",
  "definitely proven",
  "100% certain",
  "beyond any doubt",
  "certainly proven",
] as const;

export function detectAuthorityDrift(text: string): string[] {
  const lowered = text.toLowerCase();
  return AUTHORITY_DRIFT_PHRASES.filter((phrase) => lowered.includes(phrase));
}

export function detectCertaintyDrift(text: string): string[] {
  const lowered = text.toLowerCase();
  return CERTAINTY_DRIFT_PHRASES.filter((phrase) => lowered.includes(phrase));
}
