export type TaxonomyCategory = "source" | "claim" | "hypothesis" | "finding" | "check";
export interface TaxonomyTag {
    category: TaxonomyCategory;
    label: string;
}
