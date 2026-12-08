import { BlueprintId, SourceId } from "./ids.js";

export type SourceKind = "primary" | "secondary" | "derived" | "opinion";
export type Relevance = "high" | "medium" | "low";
export type SupportType = "direct" | "indirect";

export const NOT_STATED = "not stated" as const;

export const RELEVANCE_RANK: Readonly<Record<Relevance, number>> = { low: 1, medium: 2, high: 3 };

export interface SourceMaterial {
  id: SourceId;
  title: string;
  kind: SourceKind;
  provenance: string;
  method?: string;
  timestamp?: string;
  limitations?: string[];
  blueprintId?: BlueprintId;
}

export interface Evidence {
  sourceId: SourceId;
  relevance: Relevance;
  method?: string;
  supportType: SupportType;
  limitations?: string[];
}

export interface Blueprint {
  id: BlueprintId;
  name: string;
  sourceIds: SourceId[];
  provenInProduction: boolean;
  failureReportsReviewed: boolean;
}

export interface CredibilityInput {
  authenticity?: number;
  corroboration?: number;
  failureReporting?: number;
}

export interface CredibilityScore {
  authenticity: number;
  corroboration: number;
  failureReporting: number;
  total: number;
  missing: string[];
}

export const RUBRIC_WEIGHTS = { authenticity: 40, corroboration: 35, failureReporting: 25 } as const;

function clampScore(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, value));
}

export function scoreCredibility(input: CredibilityInput): CredibilityScore {
  const missing: string[] = [];
  const authenticity = input.authenticity === undefined ? (missing.push("authenticity"), 0) : clampScore(input.authenticity);
  const corroboration = input.corroboration === undefined ? (missing.push("corroboration"), 0) : clampScore(input.corroboration);
  const failureReporting = input.failureReporting === undefined ? (missing.push("failureReporting"), 0) : clampScore(input.failureReporting);
  const total = Math.round((authenticity * RUBRIC_WEIGHTS.authenticity + corroboration * RUBRIC_WEIGHTS.corroboration + failureReporting * RUBRIC_WEIGHTS.failureReporting) / 100);
  return { authenticity, corroboration, failureReporting, total, missing };
}

export function isProvenanceStated(source: SourceMaterial): boolean {
  return source.provenance !== NOT_STATED && source.provenance.trim().length > 0;
}
