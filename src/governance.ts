export const NON_AUTHORIZATION_RULE =
  "Silence, generated recommendations, and technical capability are not authorization" as const;

export type GovernancePrincipleId =
  | "assistive_non_authoritative"
  | "human_in_the_loop"
  | "artificial_fallacy"
  | "reduces_avoidable_failure_risk"
  | "lockean_non_coercive_governance"
  | "supportive_response_boundaries"
  | "emotional_evidentiary_separation"
  | "educational_feedback"
  | "individual_protection";

export const GOVERNANCE_PRINCIPLES: Record<GovernancePrincipleId, string> = {
  assistive_non_authoritative:
    "The AI is strictly a research and drafting helper; it never acts as a commander, judge, or final decision-maker.",
  human_in_the_loop: `Named humans always keep legal and operational responsibility. ${NON_AUTHORIZATION_RULE}.`,
  artificial_fallacy:
    "Mistaking smooth, confident AI wording for actual human understanding, consciousness, or authority.",
  reduces_avoidable_failure_risk:
    "Catching missing evidence, brittle dependencies, and unsafe assumptions before decisions are made.",
  lockean_non_coercive_governance:
    'Preventing one party or automated system from acting as "judge in its own case" and protecting human dignity from coercion.',
  supportive_response_boundaries:
    "No dismissive replies, hidden commentary, or misrepresenting someone's views.",
  emotional_evidentiary_separation:
    "Feelings and lived experiences are acknowledged as valid experiences without being treated, by themselves, as proof of a factual claim.",
  educational_feedback:
    "Mistakes are addressed clearly and constructively without personal attacks, ranking people as inferior, or escalating conflict.",
  individual_protection:
    "Crowd agreement or institutional status must not erase an individual's verified history.",
};

export type ActorRole = "human_reviewer" | "operator" | "system";

export interface ActorAuthority {
  actor: ActorRole;
  namedHuman?: string;
  canAuthorize: boolean;
}

export function systemAuthority(): ActorAuthority {
  return { actor: "system", canAuthorize: false };
}

export function humanAuthority(namedHuman: string): ActorAuthority {
  if (namedHuman.trim().length === 0) {
    throw new Error("Named human authority requires a named human");
  }
  return { actor: "human_reviewer", namedHuman: namedHuman.trim(), canAuthorize: true };
}

export type ReEvaluationSignal =
  | "volume_based_authority"
  | "institutional_override"
  | "delegated_impersonation";

export interface IndividualProtectionInput {
  crowdAgreementInvoked?: boolean;
  institutionalStatusInvoked?: boolean;
  delegatedVoiceUsed?: boolean;
  individualVerifiedHistoryPresent?: boolean;
}

export function detectReEvaluationSignals(input: IndividualProtectionInput): ReEvaluationSignal[] {
  if (!input.individualVerifiedHistoryPresent) {
    return [];
  }
  const signals: ReEvaluationSignal[] = [];
  if (input.crowdAgreementInvoked) {
    signals.push("volume_based_authority");
  }
  if (input.institutionalStatusInvoked) {
    signals.push("institutional_override");
  }
  if (input.delegatedVoiceUsed) {
    signals.push("delegated_impersonation");
  }
  return signals;
}

export interface EmotionalEvidentiarySeparation {
  acknowledgedExperience: string;
  factualClaim: string;
  evidenceIds: string[];
  factualStatus: "supported" | "unverified";
}

export function separateEmotionalAndEvidentiary(
  feeling: string,
  factualClaim: string,
  evidenceIds: string[] = [],
): EmotionalEvidentiarySeparation {
  return {
    acknowledgedExperience: feeling,
    factualClaim,
    evidenceIds,
    factualStatus: evidenceIds.length > 0 ? "supported" : "unverified",
  };
}
