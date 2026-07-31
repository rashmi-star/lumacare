// Backup Care Marketplace matching — the real logic behind who gets
// recommended on the Respite screen. This is the canonical TypeScript
// version; poc/respite-match-logic.js is a standalone Node-runnable mirror
// used to produce the ACL Data Output Log with documented test cycles. Keep
// the two in sync if either changes.
//
// A caregiver profile is only surfaced as a real match if it satisfies BOTH
// the requested availability window AND at least one required skill — a
// profile that is merely available but has none of the needed skills is
// explicitly flagged "no strong match" rather than recommended. This is the
// same requires-correlated-signals design already used in burnoutLogic.ts
// (2+ signals before escalating) and Iconnect's detection-logic.js (sustained
// pattern before escalating): a single matching dimension is not enough to
// act on, so the system does not guess.

export type CareNeed = {
  requiredSkills: string[];
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
  startHour: number; // 24h
  endHour: number; // 24h
};

export type CaregiverProfile = {
  id: string;
  name: string;
  type: 'Vetted respite worker' | 'Family/community volunteer' | 'Agency (licensed)';
  specialties: string[];
  availability: { day: CareNeed['day']; startHour: number; endHour: number }[];
};

export type MatchOutcome = 'strong_match' | 'skill_only' | 'availability_only' | 'no_match';

export type MatchResult = {
  caregiverId: string;
  outcome: MatchOutcome;
  matchedSkills: string[];
  availabilityOverlapHrs: number;
  reason: string;
};

function normalize(s: string): string {
  return s.toLowerCase().trim();
}

/** Does ANY of the caregiver's specialty strings contain/match a required skill? */
function matchedSkillsFor(need: CareNeed, profile: CaregiverProfile): string[] {
  const specialties = profile.specialties.map(normalize);
  return need.requiredSkills.filter((skill) => {
    const s = normalize(skill);
    return specialties.some((sp) => sp.includes(s) || s.includes(sp));
  });
}

/** Overlap in hours between the need's window and the caregiver's slots on the same day. */
function availabilityOverlapHrs(need: CareNeed, profile: CaregiverProfile): number {
  let best = 0;
  for (const slot of profile.availability) {
    if (slot.day !== need.day) continue;
    const overlap = Math.min(slot.endHour, need.endHour) - Math.max(slot.startHour, need.startHour);
    if (overlap > best) best = overlap;
  }
  return Math.max(0, best);
}

export function matchCaregiver(need: CareNeed, profile: CaregiverProfile): MatchResult {
  const matchedSkills = matchedSkillsFor(need, profile);
  const overlapHrs = availabilityOverlapHrs(need, profile);
  const hasSkill = matchedSkills.length > 0;
  const hasAvailability = overlapHrs > 0;

  if (hasSkill && hasAvailability) {
    return {
      caregiverId: profile.id,
      outcome: 'strong_match',
      matchedSkills,
      availabilityOverlapHrs: overlapHrs,
      reason: `Available ${overlapHrs}h during the requested window and matches: ${matchedSkills.join(', ')}.`,
    };
  }
  if (hasSkill) {
    return {
      caregiverId: profile.id,
      outcome: 'skill_only',
      matchedSkills,
      availabilityOverlapHrs: 0,
      reason: `Matches ${matchedSkills.join(', ')}, but is not available during the requested window.`,
    };
  }
  if (hasAvailability) {
    return {
      caregiverId: profile.id,
      outcome: 'availability_only',
      matchedSkills: [],
      availabilityOverlapHrs: overlapHrs,
      reason: `Available ${overlapHrs}h during the requested window, but none of the required skills (${need.requiredSkills.join(', ')}) are listed.`,
    };
  }
  return {
    caregiverId: profile.id,
    outcome: 'no_match',
    matchedSkills: [],
    availabilityOverlapHrs: 0,
    reason: 'No overlapping availability and no matching skill — not surfaced as a recommendation.',
  };
}

/** Ranked matches for a need across a pool of caregivers. Only strong_match results are real recommendations. */
export function rankMatches(need: CareNeed, pool: CaregiverProfile[]): MatchResult[] {
  return pool
    .map((p) => matchCaregiver(need, p))
    .sort((a, b) => {
      const order: Record<MatchOutcome, number> = { strong_match: 0, skill_only: 1, availability_only: 2, no_match: 3 };
      if (order[a.outcome] !== order[b.outcome]) return order[a.outcome] - order[b.outcome];
      return b.availabilityOverlapHrs - a.availabilityOverlapHrs;
    });
}
