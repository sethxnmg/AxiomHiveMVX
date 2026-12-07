import { SourceId } from "./ids.js";
export type SourceKind = "primary" | "secondary" | "derived" | "opinion";
export type Relevance = "high" | "medium" | "low";
export type SupportType = "direct" | "indirect";
export interface SourceMaterial {
    id: SourceId;
    title: string;
    kind: SourceKind;
    timestamp?: string;
    limitations?: string[];
}
export interface Evidence {
    sourceId: SourceId;
    relevance: Relevance;
    method?: string;
    supportType: SupportType;
    limitations?: string[];
}
