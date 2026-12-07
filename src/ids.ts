export type SourceId = string & { readonly __brand: "SourceId" };
export type ClaimId = string & { readonly __brand: "ClaimId" };
export type HypothesisId = string & { readonly __brand: "HypothesisId" };
export type FindingId = string & { readonly __brand: "FindingId" };
export type CheckId = string & { readonly __brand: "CheckId" };

let counter = 0;
function nextId(prefix: string): string {
  counter += 1;
  return `${prefix}_${counter}`;
}

export const Ids = {
  source: (): SourceId => nextId("src") as SourceId,
  claim: (): ClaimId => nextId("clm") as ClaimId,
  hypothesis: (): HypothesisId => nextId("hyp") as HypothesisId,
  finding: (): FindingId => nextId("fnd") as FindingId,
  check: (): CheckId => nextId("chk") as CheckId,
};
