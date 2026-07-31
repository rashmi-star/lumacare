// Financial & Benefits Navigator — real eligibility-gating logic, mirrored
// as a standalone Node copy in poc/benefits-logic.js for the ACL Data Output
// Log. Program categories and state lists are illustrative approximations of
// real, verified program rules researched this session (see
// ACL_APPLICATION_DRAFT.md Section 1/2) — state program lists change over
// time, so this is a "likely/possibly eligible" screening tool, never a
// benefits determination. Every output the app shows says so explicitly.

export type CaregiverProfile = {
  state: string; // 2-letter code
  employerSize: number;
  monthsEmployed: number;
  livesWithRecipient: boolean;
  recipientOnMedicaid: boolean;
  recipientAge: number;
  recipientHasDementiaDx: boolean;
  recipientIsVeteran: boolean;
  recipientHasServiceConnectedDisability: boolean;
};

export type BenefitMatch = 'Likely eligible' | 'Possibly eligible' | 'Not eligible' | 'Learn more';

export type BenefitResult = {
  id: string;
  name: string;
  match: BenefitMatch;
  why: string;
};

// Approximate, illustrative — confirm current program lists with each state
// before relying on this for a real applicant; sourced from public program
// summaries current as of this research (2025-2026), not an authoritative feed.
const TAX_CREDIT_STATES = ['OK', 'NE', 'NV', 'GA', 'MO', 'MD', 'NJ', 'MT', 'ND', 'SC'];
const SFC_STATES = ['CT', 'GA', 'IN', 'LA', 'MA', 'MO', 'NV', 'NC', 'OH', 'RI', 'SD'];

export function evaluateBenefits(profile: CaregiverProfile): BenefitResult[] {
  const results: BenefitResult[] = [];

  const inTaxCreditState = TAX_CREDIT_STATES.includes(profile.state);
  results.push({
    id: 'b1',
    name: 'State Family Caregiver Tax Credit',
    match: inTaxCreditState ? 'Likely eligible' : 'Not eligible',
    why: inTaxCreditState
      ? `${profile.state} is one of the ~10 states currently offering a caregiver-specific tax credit.`
      : `${profile.state} does not currently have a caregiver-specific state tax credit program.`,
  });

  const sfcEligible = SFC_STATES.includes(profile.state) && profile.recipientOnMedicaid && profile.livesWithRecipient;
  results.push({
    id: 'b2',
    name: 'Medicaid Structured Family Caregiving',
    match: sfcEligible
      ? 'Likely eligible'
      : SFC_STATES.includes(profile.state)
        ? 'Possibly eligible'
        : 'Not eligible',
    why: sfcEligible
      ? `${profile.state} offers Structured Family Caregiving, and living with a Medicaid-eligible relative typically qualifies.`
      : SFC_STATES.includes(profile.state)
        ? `${profile.state} offers this program, but Medicaid status or living arrangement needs to be confirmed.`
        : `${profile.state} does not currently offer Structured Family Caregiving.`,
  });

  const fmlaEligible = profile.employerSize >= 50 && profile.monthsEmployed >= 12;
  results.push({
    id: 'b3',
    name: 'FMLA — Job-Protected Leave',
    match: fmlaEligible ? 'Likely eligible' : 'Not eligible',
    why: fmlaEligible
      ? 'Federal law: employers with 50+ staff must hold your job after 12+ months of employment for a qualifying family member\'s serious health condition.'
      : profile.employerSize < 50
        ? 'FMLA generally only covers employers with 50+ employees within 75 miles — smaller employers are not required to comply.'
        : 'FMLA requires at least 12 months of employment with your current employer.',
  });

  const nfcspEligible = profile.recipientAge >= 60 || profile.recipientHasDementiaDx;
  results.push({
    id: 'b4',
    name: 'Area Agency on Aging Respite Grant (National Family Caregiver Support Program)',
    match: nfcspEligible ? 'Possibly eligible' : 'Not eligible',
    why: nfcspEligible
      ? 'NFCSP funds respite for caregivers of someone 60+, or any age with Alzheimer\'s/dementia — funding levels vary by local Area Agency on Aging.'
      : 'NFCSP respite funding generally requires the care recipient to be 60+ or have a dementia diagnosis.',
  });

  const vaEligible = profile.recipientIsVeteran && profile.recipientHasServiceConnectedDisability;
  results.push({
    id: 'b5',
    name: 'VA Program of Comprehensive Assistance for Family Caregivers',
    match: profile.recipientIsVeteran ? (vaEligible ? 'Likely eligible' : 'Learn more') : 'Not eligible',
    why: vaEligible
      ? 'The care recipient is a veteran with a qualifying service-connected disability.'
      : profile.recipientIsVeteran
        ? 'The care recipient is a veteran — confirm the specific disability rating qualifies with the VA directly.'
        : 'This program only applies when the care recipient is a veteran.',
  });

  return results;
}
