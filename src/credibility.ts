export const CREDIBILITY_MAXIMA = {
  authenticity: 40,
  corroboration: 35,
  failureReporting: 25,
} as const;

export type CredibilityComponent = keyof typeof CREDIBILITY_MAXIMA;
export type CredibilityBand = "high" | "medium" | "low" | "insufficient";

export interface CredibilityInput {
  authenticity: number;
  corroboration: number;
  failureReporting: number;
}

export interface CredibilityScore extends CredibilityInput {
  total: number;
  band: CredibilityBand;
}

export function scoreCredibility(input: CredibilityInput): CredibilityScore {
  for (const component of Object.keys(CREDIBILITY_MAXIMA) as CredibilityComponent[]) {
    const value = input[component];
    const maximum = CREDIBILITY_MAXIMA[component];
    if (!Number.isFinite(value) || value < 0 || value > maximum) {
      throw new RangeError(`${component} must be between 0 and ${maximum}`);
    }
  }
  const total = input.authenticity + input.corroboration + input.failureReporting;
  const band: CredibilityBand =
    total >= 80 ? "high" : total >= 60 ? "medium" : total >= 40 ? "low" : "insufficient";
  return { ...input, total, band };
}

export interface BlueprintReference {
  name: string;
  description: string;
  sourceRef?: string;
}

export function documentedBlueprint(
  name: string,
  description: string,
  sourceRef?: string,
): BlueprintReference {
  if (name.trim().length === 0 || description.trim().length === 0) {
    throw new Error("Blueprint name and description are required");
  }
  return { name: name.trim(), description: description.trim(), sourceRef };
}
