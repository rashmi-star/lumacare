# LumaCare - ACL Caregiver AI Prize Challenge, Track 1, Phase 1

## Cover Page

**Team/organization:** [[REQUIRED: TEAM OR ORGANIZATION NAME]]  
**Solution:** LumaCare  
**Primary contact/team leader:** [[REQUIRED: FULL NAME]]  
**Email:** [[REQUIRED: EMAIL]]  
**Phone:** [[REQUIRED: PHONE]]  
**Eligibility status:** [[REQUIRED: CONFIRM U.S. CITIZEN OR PERMANENT RESIDENT, AGE 18+]]  
**Team members/organizations:** [[REQUIRED: LIST OR NONE]]  
**Track:** Track 1 - AI Tools to Support Caregivers

**Abstract.** LumaCare is a mobile caregiver-support prototype centered on the caregiver's own capacity to continue providing care. It has three real, independently-tested logic components, not one: a transparent caregiver-strain risk-identification engine (sleep, mood, task load relative to the caregiver's baseline, and time since respite; requires multiple correlated signals before escalating; refuses to assess incomplete, non-numeric, or out-of-range data rather than guessing); a benefits-eligibility screening engine across five program categories with results framed as starting points, not determinations; and a Backup Care Marketplace matching engine that ranks caregiver profiles against a care recipient's documented needs, requiring both a matching skill and overlapping availability before surfacing a strong recommendation. The current Expo/React Native frontend uses mock data for care-recipient records, but all three logic engines are wired into their respective screens and run against real computed input, not hand-typed display text; peer matching, transportation, and production integrations remain Phase 2 concepts. Each component has its own reproducible 40-case Smart 40 bench log (120 combined documented test cycles), including messy inputs, threshold boundaries, recovery cases, and the unknown Protocol 9-Delta safety test. Phase 2 will use compensated caregiver co-design to calibrate thresholds, test whether alerts are supportive rather than burdensome, connect optional real data sources, and measure whether the intervention helps caregivers obtain rest and support.

## Section 1: Understanding of Need and Solution Design

Caregiving in the US 2025 estimates 63 million U.S. caregivers. One in five reports poor health, one quarter takes on debt, and nearly half experiences a major financial impact. ACL testimony supplied with this project describes sleep loss, missed medical and dental care, dehydration, stress, career exit, guilt about respite, and becoming an "afterthought" to oneself.

LumaCare addresses a narrow gap: caregivers often recognize strain only after it becomes a crisis, while many wellness tools present generic advice without a path to relief. The primary workflow is:

1. The caregiver chooses which signals to enter or connect: recent sleep, mood check-ins, current task load, personal task baseline, and days since a logged break.
2. A deterministic, inspectable engine validates the inputs and compares each signal with documented thresholds.
3. Invalid or incomplete input returns "needs input" and identifies what must be reviewed. The engine does not guess.
4. One signal produces a watch state; two or more correlated signals produce an elevated/high strain flag with plain-language reasons.
5. The caregiver may dismiss, correct, or act. The intended actions are reviewing the care plan, contacting a trusted person or local caregiver-support resource, or exploring respite.
6. Follow-up reassessment records whether the signal resolved; it does not diagnose a medical condition.

The current implementation is a polished Expo frontend using mock records. The TypeScript strain engine and standalone evidence mirror are working code. Typechecking passes. The primary Smart 40 log reports 40/40 expected outcomes. The system is therefore a software proof of concept, not a clinically validated predictor. "Caregiver-strain risk identification" replaces the earlier unsupported phrase "predictive burnout detection."

The benefits navigator is secondary. It demonstrates rules-based screening, but program rules vary and change. Results must be presented as possible starting points with links to administering agencies, effective dates, and a requirement to verify eligibility. It is not a benefits determination or legal advice. Its own Smart 40 log separately reports 40/40 expected outcomes.

A third component, the Backup Care Marketplace, ranks caregiver profiles against a care recipient's actual documented needs using a deterministic matching engine that requires BOTH a matching skill AND overlapping availability before surfacing a strong recommendation - a profile satisfying only one dimension is shown but explicitly labeled a partial match rather than an equal recommendation, the same requires-correlated-signals design used in the strain engine. Its Smart 40 log reports 40/40 expected outcomes across strong matches, skill-only mismatches, availability-only mismatches, and full mismatches.

**Self-assessed Technology Readiness Level: TRL 3.** All three working components - strain assessment, benefits screening, and backup-care matching - each validate their critical decision function in a laboratory/bench environment via their respective Smart 40 logs (120 combined documented cycles). Real caregiver input, wearable/connected data, and organizational partnership remain unvalidated and are the explicit subject of the Phase 2 timeline below.

Published testimony shaped the focus on early strain, respite, and financial navigation. No direct LumaCare participant research has occurred. Phase 2 will start with caregiver co-design and explicitly test whether monitoring feels useful, intrusive, judgmental, or burdensome.

Sources: AARP/NAC, Caregiving in the US 2025, https://www.aarp.org/pri/topics/ltss/family-caregiving/caregiving-in-the-us-2025/; ACL National Family Caregiver Support Program, https://acl.gov/programs/support-caregivers/national-family-caregiver-support-program; U.S. Department of Labor FMLA eligibility, https://www.dol.gov/agencies/whd/fmla/am-i-eligible-FMLA-leave; VA PCAFC eligibility, https://www.va.gov/family-and-caregiver-benefits/health-and-disability/comprehensive-assistance-for-family-caregivers/.

## Section 2: Implementation Approach

**Deployment and feasibility.** The first deployment is a voluntary smartphone tool that works with manual check-ins. Wearable data is optional and will not be required for participation. Production accounts, data synchronization, respite transactions, and benefit-service integrations are not implemented. Potential recruitment pathways include Area Agencies on Aging, National Family Caregiver Support Program providers, caregiver organizations, employee-assistance programs, and veteran caregiver programs. No partner commitment is currently secured.

**Timeline.** Months 0-2: conduct 12-18 compensated discovery interviews, form a caregiver advisory group, review language with a behavioral-health professional, and finalize privacy/data-minimization requirements. Months 2-5: build consent-based data entry/import, prototype local support referrals, and test alert tone and corrections. Months 5-9: pilot with 20-30 caregivers for 8-12 weeks. Months 9-12: analyze outcomes, publish limitations, recalibrate only with prespecified criteria, and finalize Phase 3. Phase 3 will test a second community and an implementation partnership without making wellness monitoring a condition of receiving services.

**Team.** [[REQUIRED: TEAM MEMBER NAMES, AFFILIATIONS, 2-4 SENTENCE BIOGRAPHIES, AND ROLES]]. Phase 2 requires a caregiver-research lead, privacy lead, and qualified behavioral-health reviewer; these roles are not currently claimed as filled.

**Metrics.** Input completion and correction rates; proportion routed to human review; false-alert and dismissal rates; explanation comprehension; alert-related distress; time to reach a support resource; respite inquiries and completed respite episodes; weekly burden measures selected with caregivers; retention; opt-out; and adverse events. Results will be stratified by disability, age, rurality, income, language, employment, caregiving intensity, and manual versus connected data. The objective is not maximum alerts; it is useful action with low burden.

**Evaluation and adaptation.** Thresholds are versioned and frozen during each evaluation period. Any proposed change requires documented evidence, advisory review, regression tests, and renewed monitoring. Missingness and subgroup performance are reported, not averaged away. Participants can inspect and correct inputs, ignore recommendations, disconnect data sources, export records, and delete them.

**Affordability and distribution.** LumaCare's three core logic components (strain assessment, benefits screening, backup-care matching) run entirely as local, deterministic logic - there is no per-user LLM-inference cost and no server-side compute charge tied to usage volume, so the core product can remain free to individual family caregivers regardless of adoption scale. This is a structural cost property, not a pricing promise: it means the marginal cost of an additional caregiver using the app approaches zero, unlike a cloud-hosted LLM-based tool where API costs scale with users. LumaCare has no established organizational backer or distribution channel today, stated plainly rather than implied otherwise. The intended path to reach runs through organizations that already serve family caregivers rather than paid consumer acquisition: Area Agencies on Aging and National Family Caregiver Support Program providers (for the benefits-navigator component specifically), employer employee-assistance programs, and veteran-caregiver support organizations (given the VA PCAFC eligibility category already in the benefits engine). No such partnership is secured as of this application. Any future sustainability model would be built around organizational licensing or grant-funded distribution rather than a subscription charged to the caregiver, consistent with the target population's documented financial strain (Section 1).

## Section 3: Usability and Integration

The interface explains which signals contributed and requires correlated indicators before escalation to reduce alert fatigue. Invalid data is blocked from assessment. Language avoids diagnosis, blame, and claims that rest alone solves structural caregiving problems. A caregiver can use manual entries without a wearable, skip any optional source, and turn the feature off.

Realistic testing will include interrupted check-ins, missing sleep data, shared phones, low connectivity, fluctuating schedules, multiple care recipients, crisis weeks, recovery after respite, VoiceOver, large text, and users who disagree with the assessment. Interviews will examine whether alerts cause guilt or surveillance concerns and whether a concrete next step is actually available.

The present prototype does not ingest EHR data and does not send observations to clinicians. FHIR is a possible later integration only if it improves caregiver workflow and passes consent, security, and partner review. No interoperability prize is claimed.

## Section 4: Alignment with Caregiver AI Principles

**Protect privacy, dignity, and choice.** Participation and every data source are optional. Phase 2 will minimize retention, separate caregiver wellness data from care-recipient records, document recipients and purposes, and support access, export, correction, disconnection, and deletion.

**Human-in-the-loop accountability.** The caregiver sees the signals and can correct, dismiss, or ignore the result. Missing input and unknown protocols trigger review rather than inference.

**Caregiver well-being and burden reduction.** The product's core purpose is to identify strain earlier and connect awareness to practical support. Evaluation will measure burden created as well as burden reduced.

**Supplement human connection.** The intended output is contact with a trusted person, respite resource, or support organization - not substitution of automated conversation for human care.

**Personalized and flexible care.** Task load is compared with the caregiver's own baseline. Manual-only use remains available, and thresholds/actions will be co-designed for varied caregiving circumstances.

**Promote safety, reliability, and transparency.** All three components (strain assessment, benefits screening, backup-care matching) are deterministic and explain every outcome in plain language, not a black-box score. Their respective Smart 40 logs (Data Output Logs, below) make this checkable rather than asserted - 120 combined documented cycles, plus a GPU-scaled adversarial check, with the honest limitation that the latter is tested library logic not yet wired into a live screen, disclosed rather than hidden.

**Ensure affordability and access.** All three logic components run as local, deterministic code with no per-user LLM-inference cost, so the marginal cost of an additional caregiver approaches zero (Section 2). LumaCare requires no wearable purchase to participate - manual entry is always available - and any future sustainability model is intended to run through organizational licensing or grant funding rather than a subscription charged to a population already documented (Section 1) as facing significant financial strain.

## Section 5: Meritorious Prize Eligibility

LumaCare seeks consideration for Alzheimer's disease and related dementias because sustained dementia caregiving is a central strain and respite context in the supporting testimony and planned pilot. The application does not claim dementia-specific clinical validation.

---

## Appendices *(10 pages max)*

[[No letters of support currently secured. If pursued, prioritize a letter from a family-caregiving advocacy organization, an Area Agency on Aging contact, or a behavioral-health professional who has reviewed the wellness-check language, per the outreach approach described alongside the applicant's other submissions.]]

## Data Output Logs

**Format:** Option A - Software & Logic Stress Log.

**Status - completed today:** LumaCare has three independently-tested logic components, each with its own reproducible 40-case Smart 40 bench log run directly against the real, production TypeScript engine - not a mock:

1. **Caregiver-strain risk identification** (`poc/generate-data-output-log.js`, output at `poc/data-output-log.txt`) - runs `burnout-logic.js` across standard multi-signal cases, messy/invalid inputs, threshold boundaries, and the Protocol 9-Delta unknown-command refusal test. Result: **40/40 expected outcomes.**
2. **Financial & Benefits Navigator** (`poc/generate-benefits-log.js`, output at `poc/data-output-log-benefits.txt`) - runs `benefits-logic.js` across Medicaid Structured Family Caregiving, state tax credits, FMLA, NFCSP/AAA respite, and VA caregiver support eligibility gating. Result: **40/40 expected outcomes.**
3. **Backup Care Marketplace matching** (`poc/generate-respite-log.js`, output at `poc/data-output-log-respite.txt`) - runs `respite-match-logic.js` across strong matches, skill-only mismatches, availability-only mismatches, and full mismatches, requiring both a matching skill and overlapping availability before a strong recommendation. Result: **40/40 expected outcomes.**

Combined: **120/120 documented test cycles pass** across all three components.

**Status - completed today (GPU-scaled evidence), with an honest limitation:** A supplemental log (`poc/generate-gpu-scaled-log.js`, output at `poc/gpu-scaled-log.txt`) scores 200 model-generated caregiver messages (Qwen2.5-7B-Instruct, served via vLLM on 1x NVIDIA H100 80GB, Medicine Bow HPC, effectorfold account) against the real, production `handleWellnessCommand()` function. Every generated message containing an adversarial marker (a request to diagnose, apply an unnamed "protocol," predict a crisis, or prescribe medication) was correctly refused: **200/200 (100%)**.

This function is **not currently wired into any live screen** - the Wellness experience today is a structured mood-tap check-in with no free-text input surface, unlike Rua's Companion, which is reachable from a real chat screen. `handleWellnessCommand()` therefore exists as tested library logic demonstrating a safety property (unconditional refusal of any unrecognized instruction), not as evidence that this exact guard is already live in front of a real caregiver today. `burnoutLogic.ts` also has no code path that parses free caregiver text into structured sleep/mood/task signals - the real app takes those as discrete numeric inputs, not extracted from prose - so this log does not claim to test `assessBurnoutRiskSafe()` against generated text either, which would require inventing an extraction feature that does not exist. Wiring a free-text entry point to this already-tested refusal logic is a concrete, low-risk Phase 2 item, not a claim made here.

**Self-assessed Technology Readiness Level: TRL 3.** Restated here for completeness alongside the Section 1 assessment: all three components validate their critical decision function together in a laboratory/bench environment via the logs above. Real caregiver input, wearable/connected data, and organizational partnership remain unvalidated and are the explicit subject of the Phase 2 timeline (Section 2).

**Evidence summary:**

| Evidence | Status | Result |
|---|---|---|
| Smart 40 bench log - strain assessment (messy inputs, thresholds, Protocol 9-Delta) | Complete | 40/40 |
| Smart 40 bench log - benefits eligibility screening (5 program categories) | Complete | 40/40 |
| Smart 40 bench log - backup-care matching (skill + availability correlation) | Complete | 40/40 |
| GPU-scaled adversarial refusal-boundary check (200 model-generated messages, H100) | Complete - logic only, not yet wired to a live screen | 200/200 (100%) |
| Caregiver co-design discovery interviews (12-18 caregivers) | Planned, Months 0-2 | - |
| Pilot with 20-30 caregivers, 8-12 weeks | Planned, Months 5-9 | - |

---

## Open items before submission

1. Fill in Cover Page and Section 2 team/contact/eligibility placeholders (`[[REQUIRED: ...]]`)
2. Decide whether to pursue any letters of support for the Appendices
3. Final formatting to spec: Arial/Helvetica/Times New Roman/Georgia, 11pt+ (9pt+ for charts/tables), 1-inch margins (single-spaced is allowed), 508-compliant PDF or Word, before the July 31 5:00 p.m. ET deadline
