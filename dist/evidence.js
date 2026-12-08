export const NOT_STATED = "not stated";
export const RELEVANCE_RANK = { low: 1, medium: 2, high: 3 };
export function isProvenanceStated(source) {
    return source.provenance !== NOT_STATED && source.provenance.trim().length > 0;
}
