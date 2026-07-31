# LumaCare 🕯️

**Lighting the Way for Every Caregiver.**

LumaCare is a mobile caregiver-support prototype for family caregivers of older adults and
people with disabilities. This is a **React Native (Expo + TypeScript)** frontend running
entirely on **mock data**; it has no production backend or clinical deployment.

## Run it

```bash
npm install        # already done during setup
npm run ios        # open in iOS Simulator
npm run android    # open on Android emulator/device
npm run web        # open in the browser
# or:
npm start          # then scan the QR code with the Expo Go app on your phone
```

## Features

Five bottom tabs (**Home · Care Plan · SOS · Wellness · Rides**) plus two deep-link screens
(Nutrition, Care Coach) reachable from the Home dashboard.

| Feature | What it does |
|---|---|
| 🏠 **Home** | AI daily brief, next-up task, live ride banner, and a toolkit grid linking to everything. |
| ❤️ **Caregiver Wellness** | An illustrative strain screen based on sleep, workload, mood, and respite inputs, with input-quality checks and caregiver confirmation. It is not a diagnosis. |
| 🚑 **Emergency-support concept** | Mock screens for an emergency call, responder information, contact alerts, and first-aid guidance. No emergency-service integration is implemented. |
| 🥗 **AI Nutrition & Meal Planner** | Condition-aware meal plan (diabetes / hypertension / lactose-free), hydration tracker, smart substitutions, and an interactive grocery list. |
| 📅 **AI Care Coordinator** | Medication tracker, daily schedule, appointments, voice/text observation log, and an AI "doctor-ready" visit summary with suggested questions. |
| 🎓 **AI Care Coach** | Browsable, narrated lessons (transfers, dementia communication, bathing, feeding, med organization) with step-by-step guided mode. |
| 🚗 **Transportation concept** *(added for caregivers)* | Mock accessible-ride screens and scheduling flows; no transportation provider is integrated. |
| 🧑‍🤝‍🧑 **Backup Care concept** *(added for caregivers)* | Mock screens show how a caregiver could review respite options after confirming a strain signal. No providers are integrated or bookable. |
| 💰 **Financial Navigator concept** *(added for caregivers)* | Illustrative screening logic demonstrates transparent rule matching. It is not an eligibility determination, legal advice, or a benefits application service. |

## Why LumaCare is different

Hearth and Iconnect both organize the **care recipient's** information and safety. LumaCare exists
for the **caregiver's own survival** — it's the one of the three built around the person doing the
caregiving, not the person being cared for. Its current differentiators are a transparent,
caregiver-confirmed strain check and concepts for respite and benefits navigation. Direct
caregiver research, threshold calibration, partner integrations, and outcome testing remain
future work.

## Why Transportation matters

Getting a care recipient to appointments is one of the biggest hidden burdens for caregivers.
LumaCare currently contains mock accessible-ride and scheduling screens. Provider integrations,
coverage validation, booking, live tracking, and outcome testing are future work.

## Project structure

```
App.tsx                  # Navigation (stack + bottom tabs)
src/
  theme/theme.ts         # Colors, spacing, radius, typography
  data/mockData.ts       # All mock data (patient, meds, meals, rides, lessons…)
  components/ui.tsx       # Reusable UI kit (Card, Button, Pill, ProgressBar…)
  screens/               # One screen per feature
```

All data lives in `src/data/mockData.ts` — edit it to change what the app displays.
