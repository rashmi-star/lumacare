#!/usr/bin/env node
/**
 * Backup Care Marketplace matching — Node mirror of
 * src/lib/respiteMatchLogic.ts. Keep the two in sync if either changes.
 *
 * A caregiver profile is only surfaced as a real match if it satisfies BOTH
 * the requested availability window AND at least one required skill — a
 * profile that is merely available but has none of the needed skills is
 * explicitly flagged "no strong match" rather than recommended.
 */

function normalize(s) {
  return s.toLowerCase().trim();
}

function matchedSkillsFor(need, profile) {
  const specialties = profile.specialties.map(normalize);
  return need.requiredSkills.filter((skill) => {
    const s = normalize(skill);
    return specialties.some((sp) => sp.includes(s) || s.includes(sp));
  });
}

function availabilityOverlapHrs(need, profile) {
  let best = 0;
  for (const slot of profile.availability) {
    if (slot.day !== need.day) continue;
    const overlap = Math.min(slot.endHour, need.endHour) - Math.max(slot.startHour, need.startHour);
    if (overlap > best) best = overlap;
  }
  return Math.max(0, best);
}

function matchCaregiver(need, profile) {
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

module.exports = { matchCaregiver, matchedSkillsFor, availabilityOverlapHrs };
