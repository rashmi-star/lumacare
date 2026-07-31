// LumaCare — Financial & Benefits Navigator: real eligibility-gating logic.
// Standalone Node mirror of ../src/lib/benefitsLogic.ts — keep in sync.

const TAX_CREDIT_STATES = ['OK', 'NE', 'NV', 'GA', 'MO', 'MD', 'NJ', 'MT', 'ND', 'SC'];
const SFC_STATES = ['CT', 'GA', 'IN', 'LA', 'MA', 'MO', 'NV', 'NC', 'OH', 'RI', 'SD'];

function evaluateBenefits(profile) {
  const results = [];

  const inTaxCreditState = TAX_CREDIT_STATES.includes(profile.state);
  results.push({
    id: 'b1',
    name: 'State Family Caregiver Tax Credit',
    match: inTaxCreditState ? 'Likely eligible' : 'Not eligible',
  });

  const sfcEligible = SFC_STATES.includes(profile.state) && profile.recipientOnMedicaid && profile.livesWithRecipient;
  results.push({
    id: 'b2',
    name: 'Medicaid Structured Family Caregiving',
    match: sfcEligible ? 'Likely eligible' : SFC_STATES.includes(profile.state) ? 'Possibly eligible' : 'Not eligible',
  });

  const fmlaEligible = profile.employerSize >= 50 && profile.monthsEmployed >= 12;
  results.push({
    id: 'b3',
    name: 'FMLA — Job-Protected Leave',
    match: fmlaEligible ? 'Likely eligible' : 'Not eligible',
  });

  const nfcspEligible = profile.recipientAge >= 60 || profile.recipientHasDementiaDx;
  results.push({
    id: 'b4',
    name: 'Area Agency on Aging Respite Grant (NFCSP)',
    match: nfcspEligible ? 'Possibly eligible' : 'Not eligible',
  });

  const vaEligible = profile.recipientIsVeteran && profile.recipientHasServiceConnectedDisability;
  results.push({
    id: 'b5',
    name: 'VA Program of Comprehensive Assistance for Family Caregivers',
    match: profile.recipientIsVeteran ? (vaEligible ? 'Likely eligible' : 'Learn more') : 'Not eligible',
  });

  return results;
}

module.exports = { evaluateBenefits, TAX_CREDIT_STATES, SFC_STATES };
