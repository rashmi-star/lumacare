# LumaCare — Proof of Concept (Data Output Log evidence)

The main app (`../src`, `../App.tsx`) is a polished frontend prototype running on mock data —
the README at the repo root says so plainly. This folder gives LumaCare **real, testable logic**
behind two of its headline features (predictive burnout detection, and Financial & Benefits
Navigator eligibility matching), producing two Data Output Logs for the ACL Caregiver AI
Challenge, in the same pattern used for the applicant's iConnect submission.

**Both engines are now wired into the live app**, not just standalone here: `../src/lib/burnoutLogic.ts`
and `../src/lib/benefitsLogic.ts` are the canonical TypeScript versions, consumed directly by
`WellnessScreen` and `BenefitsScreen` via `../src/data/mockData.ts`. The Node scripts in this
folder are dependency-free mirrors of that exact logic, used to produce the required log format
without pulling in the RN/Expo toolchain.

No install needed — plain Node.js, zero dependencies.

```bash
node generate-data-output-log.js    # burnout-detection engine -> data-output-log.txt
node generate-benefits-log.js       # benefits-eligibility engine -> data-output-log-benefits.txt
```

## What this demonstrates

`burnout-logic.js` is the real logic behind the app's `burnoutAlert` mock data
(`src/data/mockData.ts`) — a deterministic, rules-based correlation engine that:

- Reads four caregiver trend signals (sleep, mood, task load vs. personal average, days since
  last respite booking)
- **Requires 2+ correlated signals before escalating** — a single bad night of sleep, or one hard
  day, does not trigger a burnout alert on its own. This is the same false-positive-guard design
  already used in the applicant's iConnect alert-engine, applied here to wellness data instead of
  vitals/motion data — directly answering the "designed to prevent use-related risk" framing of
  the Usability criterion (an over-sensitive wellness nudge that fires constantly gets ignored,
  which defeats the point of a burnout warning).

`generate-data-output-log.js` runs this logic across 40 documented, synthetic test cycles —
healthy weeks, genuine multi-factor risk, single-factor-only weeks (which correctly do NOT
escalate), and recovering weeks — and writes `data-output-log.txt`, formatted per ACL's **Option
A: Software & Logic Stress Log** requirement.

## Second component: Financial & Benefits Navigator eligibility engine

`benefits-logic.js` / `../src/lib/benefitsLogic.ts` — real eligibility-gating logic for the 5
benefit categories (state tax credits, Medicaid Structured Family Caregiving, FMLA, NFCSP/AAA
respite, VA caregiver support), using the actual program rules researched and verified this
session (state program lists, employer-size/tenure thresholds, Medicaid/veteran/dementia gates)
as real conditional logic — not hand-typed match labels. `generate-benefits-log.js` runs 40
documented caregiver-profile scenarios, each checking one specific eligibility dimension against
a manually-reasoned expected outcome. Current result: 40/40.

## What this is and isn't

This **is**: real, runnable, deterministic logic proving both the burnout-detection and
benefits-eligibility concepts work and behave consistently, satisfying the Data Output Log
evidence requirement — and both are now genuinely wired into the live app, so what a reviewer
sees in the product matches what these logs demonstrate.

This **is not**: a clinically validated predictive model or a legal benefits determination. The
burnout thresholds are illustrative starting points, not calibrated against real caregiver
population data. The benefits engine's state program lists are illustrative approximations of
real, published program summaries current as of this research, not a live authoritative feed —
see the scope notes at the end of each `.txt` log for the full caveat.
