#!/usr/bin/env node
/**
 * LumaCare — ACL Caregiver AI Challenge Data Output Log (2nd component)
 * Format: Option A — Software & Logic Stress Log
 *
 * Runs the Financial & Benefits Navigator's real eligibility-gating logic
 * (benefits-logic.js) across 40 documented, varied caregiver profiles —
 * covering Medicaid Structured Family Caregiving, state tax credits, FMLA,
 * NFCSP/AAA respite, and VA caregiver support — self-checking each cycle
 * against a manually-reasoned expected outcome for the specific dimension
 * being tested.
 *
 * Run: node generate-benefits-log.js
 * Output: data-output-log-benefits.txt
 */

const fs = require('fs');
const path = require('path');
const { evaluateBenefits } = require('./benefits-logic');

function profile(overrides) {
  return {
    state: 'CA',
    employerSize: 60,
    monthsEmployed: 24,
    livesWithRecipient: true,
    recipientOnMedicaid: false,
    recipientAge: 70,
    recipientHasDementiaDx: false,
    recipientIsVeteran: false,
    recipientHasServiceConnectedDisability: false,
    ...overrides,
  };
}

const SCENARIOS = [];

// 8 cycles: in an SFC state, on Medicaid, living together -> b2 Likely eligible
['CT', 'GA', 'IN', 'LA', 'MA', 'MO', 'NV', 'NC'].forEach((state, i) => {
  SCENARIOS.push({
    label: `sfc-eligible-${state}`,
    checkId: 'b2',
    expectMatch: 'Likely eligible',
    profile: profile({ state, recipientOnMedicaid: true, livesWithRecipient: true }),
  });
});

// 8 cycles: NOT in an SFC state -> b2 Not eligible
['TX', 'FL', 'AZ', 'WA', 'IL', 'PA', 'NY', 'CO'].forEach((state) => {
  SCENARIOS.push({
    label: `sfc-not-offered-${state}`,
    checkId: 'b2',
    expectMatch: 'Not eligible',
    profile: profile({ state, recipientOnMedicaid: true, livesWithRecipient: true }),
  });
});

// 8 cycles: in a tax-credit state -> b1 Likely eligible; not in list -> Not eligible (4+4)
['OK', 'NE', 'NV', 'GA'].forEach((state) => {
  SCENARIOS.push({ label: `tax-credit-state-${state}`, checkId: 'b1', expectMatch: 'Likely eligible', profile: profile({ state }) });
});
['TX', 'FL', 'WA', 'IL'].forEach((state) => {
  SCENARIOS.push({ label: `tax-credit-not-offered-${state}`, checkId: 'b1', expectMatch: 'Not eligible', profile: profile({ state }) });
});

// 8 cycles: FMLA — large employer + 12mo -> Likely eligible (4); small employer -> Not eligible (4)
for (let i = 0; i < 4; i++) {
  SCENARIOS.push({ label: `fmla-eligible-${i + 1}`, checkId: 'b3', expectMatch: 'Likely eligible', profile: profile({ employerSize: 200, monthsEmployed: 18 + i }) });
}
for (let i = 0; i < 4; i++) {
  SCENARIOS.push({ label: `fmla-small-employer-${i + 1}`, checkId: 'b3', expectMatch: 'Not eligible', profile: profile({ employerSize: 8 + i, monthsEmployed: 24 }) });
}

// 4 cycles: NFCSP eligible via age 60+ or dementia dx
SCENARIOS.push({ label: 'nfcsp-age-60', checkId: 'b4', expectMatch: 'Possibly eligible', profile: profile({ recipientAge: 61 }) });
SCENARIOS.push({ label: 'nfcsp-dementia-under-60', checkId: 'b4', expectMatch: 'Possibly eligible', profile: profile({ recipientAge: 45, recipientHasDementiaDx: true }) });
SCENARIOS.push({ label: 'nfcsp-not-eligible-1', checkId: 'b4', expectMatch: 'Not eligible', profile: profile({ recipientAge: 40, recipientHasDementiaDx: false }) });
SCENARIOS.push({ label: 'nfcsp-not-eligible-2', checkId: 'b4', expectMatch: 'Not eligible', profile: profile({ recipientAge: 55, recipientHasDementiaDx: false }) });

// 4 cycles: VA — veteran + qualifying disability -> Likely eligible; veteran without -> Learn more; non-veteran -> Not eligible
SCENARIOS.push({ label: 'va-eligible-1', checkId: 'b5', expectMatch: 'Likely eligible', profile: profile({ recipientIsVeteran: true, recipientHasServiceConnectedDisability: true }) });
SCENARIOS.push({ label: 'va-eligible-2', checkId: 'b5', expectMatch: 'Likely eligible', profile: profile({ recipientIsVeteran: true, recipientHasServiceConnectedDisability: true }) });
SCENARIOS.push({ label: 'va-veteran-unconfirmed-disability', checkId: 'b5', expectMatch: 'Learn more', profile: profile({ recipientIsVeteran: true, recipientHasServiceConnectedDisability: false }) });
SCENARIOS.push({ label: 'va-not-veteran', checkId: 'b5', expectMatch: 'Not eligible', profile: profile({ recipientIsVeteran: false }) });

if (SCENARIOS.length !== 40) {
  throw new Error(`Expected exactly 40 test cycles, got ${SCENARIOS.length}`);
}

const lines = [];
const log = (s = '') => lines.push(s);

log('LumaCare — ACL Caregiver AI Challenge Data Output Log (Financial & Benefits Navigator)');
log('Format: Option A — Software & Logic Stress Log');
log('Component under test: poc/benefits-logic.js (real program-eligibility gating engine)');
log(`Generated: ${new Date().toISOString()}`);
log(`Total test cycles: ${SCENARIOS.length}`);
log('');
log('Methodology: each cycle feeds a synthetic caregiver/care-recipient profile (state, employer');
log('size/tenure, Medicaid/veteran/dementia status) through the real eligibility-gating logic for');
log('5 benefit categories, checking ONE specific dimension per cycle against a manually-reasoned');
log('expected outcome (e.g., "is this state in the Structured Family Caregiving list").');
log('');
log('='.repeat(78));

let pass = 0;
let fail = 0;

SCENARIOS.forEach((scenario, i) => {
  const results = evaluateBenefits(scenario.profile);
  const checked = results.find((r) => r.id === scenario.checkId);
  const ok = checked.match === scenario.expectMatch;
  if (ok) pass++; else fail++;

  log('');
  log(`Cycle ${String(i + 1).padStart(2, '0')}/40 — ${scenario.label}`);
  log(`  Checking: ${checked.name}`);
  log(`  Profile: state=${scenario.profile.state} employer=${scenario.profile.employerSize}/${scenario.profile.monthsEmployed}mo medicaid=${scenario.profile.recipientOnMedicaid} age=${scenario.profile.recipientAge} dementia=${scenario.profile.recipientHasDementiaDx} veteran=${scenario.profile.recipientIsVeteran}/${scenario.profile.recipientHasServiceConnectedDisability}`);
  log(`  Expected: ${scenario.expectMatch}  |  Actual: ${checked.match}  |  ${ok ? 'PASS' : 'FAIL'}`);
});

log('');
log('='.repeat(78));
log('');
log(`RESULT: ${pass}/40 cycles matched expected outcome (${fail} mismatch${fail === 1 ? '' : 'es'}).`);
log('');
log('Scope note: state program lists (Structured Family Caregiving states, caregiver tax-credit');
log('states) are illustrative approximations of real, published program summaries current as of');
log('this research — not a live authoritative feed. This log demonstrates the eligibility-GATING');
log('LOGIC behaves correctly and deterministically against documented rules; it is not itself a');
log('legal benefits determination for any real caregiver.');

const outPath = path.join(__dirname, 'data-output-log-benefits.txt');
fs.writeFileSync(outPath, lines.join('\n') + '\n', 'utf8');

console.log(`Wrote ${SCENARIOS.length} test cycles to ${outPath}`);
console.log(`Result: ${pass}/40 passed, ${fail} failed.`);
if (fail > 0) {
  console.error('One or more cycles did not match the expected outcome — inspect the log before submitting.');
  process.exitCode = 1;
}
