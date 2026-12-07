export type MAgentStep = "A" | "B" | "C" | "D" | "E" | "F";
export type CerberusTag = "A" | "B" | "C" | "D" | "E" | "F";

export const M_AGENT_STEPS: Record<MAgentStep, { label: string; assigned: boolean }> = {
  A: { label: "Select", assigned: true },
  B: { label: "Apply", assigned: true },
  C: { label: "Configure", assigned: true },
  D: { label: "Structure", assigned: true },
  E: { label: "Generate", assigned: true },
  F: { label: "unassigned", assigned: false },
};

export const CERBERUS_TAGS: Record<CerberusTag, { label: string }> = {
  A: { label: "Primary subject" },
  B: { label: "New topic" },
  C: { label: "Follow-up" },
  D: { label: "Reuse/reference" },
  E: { label: "Duplication keeping differences" },
  F: { label: "Decision/open-question summary" },
};

export function mAgentStepLabel(step: MAgentStep): string {
  return M_AGENT_STEPS[step].label;
}

export function isMAgentStepAssigned(step: MAgentStep): boolean {
  return M_AGENT_STEPS[step].assigned;
}

export function cerberusTagLabel(tag: CerberusTag): string {
  return CERBERUS_TAGS[tag].label;
}

export interface TaggedResearchItem {
  text: string;
  tag: CerberusTag;
}

export function tagResearchItem(text: string, tag: CerberusTag): TaggedResearchItem {
  return { text, tag };
}
