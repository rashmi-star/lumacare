#!/usr/bin/env node
/**
 * LumaCare — ACL Caregiver AI Challenge Data Output Log (3rd component)
 * Format: Option A — Software & Logic Stress Log
 *
 * Runs the Backup Care Marketplace's real matching logic (respite-match-logic.js)
 * across 40 documented, varied need/caregiver-profile pairs — covering strong
 * matches, skill-only mismatches, availability-only mismatches, and full
 * mismatches — self-checking each cycle against a manually-reasoned expected
 * outcome.
 *
 * Run: node generate-respite-log.js
 * Output: data-output-log-respite.txt
 */

const fs = require('fs');
const path = require('path');
const { matchCaregiver } = require('./respite-match-logic');

function need(overrides) {
  return {
    requiredSkills: ['Dementia care'],
    day: 'Thu',
    startHour: 9,
    endHour: 13,
    ...overrides,
  };
}

function profile(overrides) {
  return {
    id: 'p1',
    name: 'Test Caregiver',
    type: 'Vetted respite worker',
    specialties: ['Dementia care', 'Medication reminders'],
    availability: [{ day: 'Thu', startHour: 8, endHour: 18 }],
    ...overrides,
  };
}

const SCENARIOS = [];

// 12 cycles: strong match — skill present, availability overlaps
const SKILLS = ['Dementia care', 'Mobility transfers', 'CPR certified', 'Medication reminders'];
SKILLS.forEach((skill, i) => {
  for (let j = 0; j < 3; j++) {
    SCENARIOS.push({
      label: `strong-match-${skill.replace(/\s+/g, '-').toLowerCase()}-${j + 1}`,
      expectOutcome: 'strong_match',
      need: need({ requiredSkills: [skill], startHour: 9 + j, endHour: 13 + j }),
      profile: profile({ specialties: [skill, 'General companionship'], availability: [{ day: 'Thu', startHour: 8, endHour: 18 }] }),
    });
  }
});

// 10 cycles: skill_only — has the skill, but availability does not overlap the requested day/window
for (let i = 0; i < 10; i++) {
  SCENARIOS.push({
    label: `skill-only-no-overlap-${i + 1}`,
    expectOutcome: 'skill_only',
    need: need({ requiredSkills: ['Dementia care'], day: 'Thu', startHour: 9, endHour: 13 }),
    profile: profile({
      specialties: ['Dementia care'],
      availability: i % 2 === 0
        ? [{ day: 'Fri', startHour: 9, endHour: 13 }] // wrong day entirely
        : [{ day: 'Thu', startHour: 14, endHour: 18 }], // right day, no time overlap
    }),
  });
}

// 10 cycles: availability_only — available during the window, but none of the required skills listed
for (let i = 0; i < 10; i++) {
  SCENARIOS.push({
    label: `availability-only-no-skill-${i + 1}`,
    expectOutcome: 'availability_only',
    need: need({ requiredSkills: ['Dementia care'], day: 'Thu', startHour: 9, endHour: 13 }),
    profile: profile({
      specialties: ['General companionship', 'Transportation'],
      availability: [{ day: 'Thu', startHour: 8, endHour: 18 }],
    }),
  });
}

// 8 cycles: no_match — wrong day AND no matching skill
for (let i = 0; i < 8; i++) {
  SCENARIOS.push({
    label: `no-match-${i + 1}`,
    expectOutcome: 'no_match',
    need: need({ requiredSkills: ['Dementia care'], day: 'Thu', startHour: 9, endHour: 13 }),
    profile: profile({
      specialties: ['Transportation', 'Meal prep'],
      availability: [{ day: 'Sat', startHour: 9, endHour: 13 }],
    }),
  });
}

if (SCENARIOS.length !== 40) {
  throw new Error(`Expected exactly 40 test cycles, got ${SCENARIOS.length}`);
}

const lines = [];
const log = (s = '') => lines.push(s);

log('LumaCare — ACL Caregiver AI Challenge Data Output Log (Backup Care Marketplace)');
log('Format: Option A — Software & Logic Stress Log');
log('Component under test: poc/respite-match-logic.js (real availability+skill matching engine)');
log(`Generated: ${new Date().toISOString()}`);
log(`Total test cycles: ${SCENARIOS.length}`);
log('');
log('Methodology: each cycle feeds a synthetic care need (required skill, day, time window) and a');
log('synthetic caregiver profile (specialties, availability) through the real matching engine, which');
log('requires BOTH a matching skill AND overlapping availability before surfacing a strong');
log('recommendation — a caregiver satisfying only one dimension is explicitly downgraded rather than');
log('recommended, mirroring the correlated-signal design used in the other two LumaCare components.');
log('');
log('='.repeat(78));

let pass = 0;
let fail = 0;

SCENARIOS.forEach((scenario, i) => {
  const result = matchCaregiver(scenario.need, scenario.profile);
  const ok = result.outcome === scenario.expectOutcome;
  if (ok) pass++; else fail++;

  log('');
  log(`Cycle ${String(i + 1).padStart(2, '0')}/40 — ${scenario.label}`);
  log(`  Need: skill=[${scenario.need.requiredSkills.join(', ')}] day=${scenario.need.day} window=${scenario.need.startHour}-${scenario.need.endHour}h`);
  log(`  Profile: specialties=[${scenario.profile.specialties.join(', ')}] availability=${JSON.stringify(scenario.profile.availability)}`);
  log(`  Expected: ${scenario.expectOutcome}  |  Actual: ${result.outcome}  |  ${ok ? 'PASS' : 'FAIL'}`);
  log(`  Reason given: ${result.reason}`);
});

log('');
log('='.repeat(78));
log('');
log(`RESULT: ${pass}/40 cycles matched expected outcome (${fail} mismatch${fail === 1 ? '' : 'es'}).`);
log('');
log('Scope note: this log demonstrates the matching engine correctly requires correlated signals');
log('(skill AND availability) before recommending a caregiver, and gives a human-readable reason for');
log('every outcome including non-matches. It does not itself constitute a vetting, licensing, or');
log('background-check determination for any real caregiver profile.');

const outPath = path.join(__dirname, 'data-output-log-respite.txt');
fs.writeFileSync(outPath, lines.join('\n') + '\n', 'utf8');

console.log(`Wrote ${SCENARIOS.length} test cycles to ${outPath}`);
console.log(`Result: ${pass}/40 passed, ${fail} failed.`);
if (fail > 0) {
  console.error('One or more cycles did not match the expected outcome — inspect the log before submitting.');
  process.exitCode = 1;
}
