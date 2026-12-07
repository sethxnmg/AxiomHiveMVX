export type TaxonomyCategory =
  | "source"
  | "claim"
  | "hypothesis"
  | "finding"
  | "check"
  | "task_contract"
  | "approval"
  | "statement";

export interface TaxonomyTag {
  category: TaxonomyCategory;
  label: string;
}
