import { BlueprintId, SourceId } from "./ids.js";
export type SourceKind = "primary" | "secondary" | "derived" | "opinion";
export type Relevance = "high" | "medium" | "low";
export type SupportType = "direct" | "indirect";
export declare const NOT_STATED: "not stated";
export declare const RELEVANCE_RANK: Readonly<Record<Relevance, number>>;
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
export declare function isProvenanceStated(source: SourceMaterial): boolean;
