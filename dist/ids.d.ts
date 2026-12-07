export type SourceId = string & {
    readonly __brand: "SourceId";
};
export type ClaimId = string & {
    readonly __brand: "ClaimId";
};
export type HypothesisId = string & {
    readonly __brand: "HypothesisId";
};
export type FindingId = string & {
    readonly __brand: "FindingId";
};
export type CheckId = string & {
    readonly __brand: "CheckId";
};
export declare const Ids: {
    source: () => SourceId;
    claim: () => ClaimId;
    hypothesis: () => HypothesisId;
    finding: () => FindingId;
    check: () => CheckId;
};
