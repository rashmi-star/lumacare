# LumaCare 🕯️

**Lighting the Way for Every Caregiver.**

LumaCare is an AI-powered caregiving companion for family caregivers of older adults and
people with disabilities. This is a **React Native (Expo + TypeScript)** prototype with a
complete, polished frontend running entirely on **mock data** — no backend required.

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
| ❤️ **Caregiver Wellness AI** | Strain score from sleep/workload/mood, daily mood check-in, health metrics, and tailored recharge tips. |
| 🚑 **AI Emergency Response** | One-tap 911, patient responder info, consent-based alert to contacts with location, and voice-guided, step-by-step first aid (CPR, choking, falls, seizures) with a compression timer. |
| 🥗 **AI Nutrition & Meal Planner** | Condition-aware meal plan (diabetes / hypertension / lactose-free), hydration tracker, smart substitutions, and an interactive grocery list. |
| 📅 **AI Care Coordinator** | Medication tracker, daily schedule, appointments, voice/text observation log, and an AI "doctor-ready" visit summary with suggested questions. |
| 🎓 **AI Care Coach** | Browsable, narrated lessons (transfers, dementia communication, bathing, feeding, med organization) with step-by-step guided mode. |
| 🚗 **Transportation** *(added for caregivers)* | Live ride tracker, wheelchair-accessible booking, ride options (Uber Assist, Lyft, community carpool, Medicaid NEMT), auto-scheduling around appointments, saved places, and upcoming trips. |

## Why Transportation matters

Getting a care recipient to appointments is one of the biggest hidden burdens for caregivers.
LumaCare adds an accessible-first rides feature that auto-books wheelchair-friendly transport
around the care schedule, offers low-cost community carpool and covered medical (NEMT)
options, and notifies emergency contacts when a trip starts.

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
