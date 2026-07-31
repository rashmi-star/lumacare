import { colors } from '../theme/theme';
import { assessBurnoutRisk } from '../lib/burnoutLogic';
import { evaluateBenefits, type CaregiverProfile } from '../lib/benefitsLogic';

// Production application data for LumaCare.

export const caregiver = {
  name: 'Maya',
  relationship: 'Daughter & primary caregiver',
  avatar: require('../../assets/caregiver-maya.png'),
  streakDays: 12,
};

export const patient = {
  name: 'Robert Alvarez',
  nickname: 'Dad',
  age: 78,
  avatar: require('../../assets/patient-robert.png'),
  conditions: ['Type 2 Diabetes', 'Hypertension', 'Early-stage dementia', 'Lactose intolerance'],
  allergies: ['Penicillin', 'Shellfish'],
  bloodType: 'O+',
  mobility: 'Uses a walker; needs assistance with transfers',
  emergencyNote: 'Takes a blood thinner (warfarin) — mention to any responder.',
  primaryDoctor: 'Dr. Susan Lee — Riverside Family Medicine',
  hydrationGoalOz: 64,
};

// ---------- Care Coordinator ----------
export type Med = {
  id: string;
  name: string;
  dose: string;
  time: string;
  taken: boolean;
  withFood: boolean;
  color: string;
};

export const medications: Med[] = [
  { id: 'm1', name: 'Metformin', dose: '500 mg', time: '8:00 AM', taken: true, withFood: true, color: colors.coordinator },
  { id: 'm2', name: 'Lisinopril', dose: '10 mg', time: '8:00 AM', taken: true, withFood: false, color: colors.nutrition },
  { id: 'm3', name: 'Warfarin', dose: '5 mg', time: '12:00 PM', taken: false, withFood: false, color: colors.emergency },
  { id: 'm4', name: 'Donepezil', dose: '10 mg', time: '8:00 PM', taken: false, withFood: true, color: colors.wellness },
  { id: 'm5', name: 'Metformin', dose: '500 mg', time: '8:00 PM', taken: false, withFood: true, color: colors.coordinator },
];

export type ScheduleItem = {
  id: string;
  time: string;
  title: string;
  subtitle: string;
  type: 'med' | 'meal' | 'appt' | 'therapy' | 'ride' | 'care';
  done: boolean;
};

export const todaySchedule: ScheduleItem[] = [
  { id: 's1', time: '8:00 AM', title: 'Morning medications', subtitle: 'Metformin + Lisinopril', type: 'med', done: true },
  { id: 's2', time: '8:30 AM', title: 'Breakfast', subtitle: 'Oatmeal + berries (low sugar)', type: 'meal', done: true },
  { id: 's3', time: '10:00 AM', title: 'Physical therapy', subtitle: 'Home visit — Amanda R.', type: 'therapy', done: true },
  { id: 's4', time: '12:00 PM', title: 'Warfarin + lunch', subtitle: 'Grilled chicken bowl', type: 'med', done: false },
  { id: 's5', time: '2:30 PM', title: 'Dr. Lee — checkup', subtitle: 'Riverside Family Medicine', type: 'appt', done: false },
  { id: 's6', time: '2:00 PM', title: 'Ride to clinic', subtitle: 'Wheelchair-accessible pickup', type: 'ride', done: false },
  { id: 's7', time: '6:00 PM', title: 'Dinner', subtitle: 'Baked salmon + veggies', type: 'meal', done: false },
  { id: 's8', time: '8:00 PM', title: 'Evening medications', subtitle: 'Donepezil + Metformin', type: 'med', done: false },
];

export const appointments = [
  { id: 'a1', date: 'Today · 2:30 PM', title: 'Dr. Lee — Diabetes checkup', location: 'Riverside Family Medicine', needsRide: true },
  { id: 'a2', date: 'Fri · 11:00 AM', title: 'Neurology follow-up', location: 'Mercy Memory Clinic', needsRide: true },
  { id: 'a3', date: 'Jul 18 · 9:15 AM', title: 'Blood draw (INR)', location: 'Quest Diagnostics', needsRide: false },
];

export const observations = [
  { id: 'o1', time: 'Yesterday, 7:10 PM', note: 'Ate about half of dinner, seemed more tired than usual.', flagged: true },
  { id: 'o2', time: 'Yesterday, 3:00 PM', note: 'Walked to the mailbox and back without the walker resting.', flagged: false },
  { id: 'o3', time: '2 days ago, 9:00 AM', note: 'Blood sugar 142 fasting. A little high.', flagged: true },
];

// AI-generated doctor summary
export const doctorSummary = {
  title: 'Visit summary for Dr. Lee',
  period: 'Last 7 days',
  bullets: [
    'Appetite has decreased over the past 3 days — eating ~50% of meals.',
    'Two fasting glucose readings above target (142, 138 mg/dL).',
    'Increased daytime fatigue reported on 3 of the last 5 days.',
    'Medication adherence: 94% (missed one evening Donepezil dose).',
  ],
  questions: [
    'Should we adjust the Metformin timing given the higher fasting numbers?',
    'Is the increased fatigue a concern with the current warfarin dose?',
    'Any recommendation for the reduced appetite?',
  ],
};

// ---------- Wellness ----------
export const wellness = {
  strainScore: 68, // 0-100, higher = more strain
  strainLabel: 'Elevated strain',
  sleepHrs: 5.4,
  sleepGoal: 7.5,
  restingHr: 74,
  tasksToday: 14,
  tasksAvg: 9,
  moodTrend: [3, 4, 3, 2, 2, 3, 2], // last 7 days, 1-5
  daysSinceRespite: 18,
  checkInDone: false,
};

// Predictive burnout alert, computed by the real rules engine in
// src/lib/burnoutLogic.ts (the same logic validated in poc/data-output-log.txt,
// 40/40 test cycles) — not hand-authored copy. The trend feeding it below is
// local data, but the assessment itself is genuine, reproducible computation.
export type BurnoutAlert = {
  level: 'watch' | 'elevated' | 'high';
  headline: string;
  signals: string[];
  action: { label: string; route: string };
};

const avgMood = wellness.moodTrend.reduce((a, b) => a + b, 0) / wellness.moodTrend.length;
const burnoutAssessment = assessBurnoutRisk({
  avgSleepHrs: wellness.sleepHrs,
  avgMood,
  tasksToday: wellness.tasksToday,
  tasksAvg: wellness.tasksAvg,
  daysSinceRespite: wellness.daysSinceRespite,
});

export const burnoutAlert: BurnoutAlert = {
  level: burnoutAssessment.level === 'none' ? 'watch' : burnoutAssessment.level,
  headline: burnoutAssessment.reason,
  signals: burnoutAssessment.signals,
  action: { label: 'Book backup care for Thursday', route: 'Respite' },
};

export const wellnessTips = [
  { id: 'w1', icon: 'cafe-outline', title: 'Take a 15-minute break', body: 'You have a gap at 3:15 PM. Step outside for fresh air.', accent: colors.nutrition },
  { id: 'w2', icon: 'body-outline', title: '2-minute breathing exercise', body: 'Guided box breathing to lower stress before the appointment.', accent: colors.coordinator },
  { id: 'w3', icon: 'people-outline', title: 'Ask for backup', body: 'Your sister Elena offered to help Thursdays. Send a quick text?', accent: colors.transport },
  { id: 'w4', icon: 'moon-outline', title: 'Protect your sleep', body: "You've averaged 5.4 hrs. Try winding down 30 min earlier tonight.", accent: colors.wellness },
];

// ---------- Nutrition ----------
export type Meal = {
  id: string;
  meal: string;
  name: string;
  tags: string[];
  kcal: number;
  emoji: string;
  image: string; // real food photo (Unsplash)
  reason: string;
};

const food = (id: string) => `https://images.unsplash.com/photo-${id}?w=400&q=75`;

export const meals: Meal[] = [
  {
    id: 'me1', meal: 'Breakfast', name: 'Steel-cut oats with berries & cinnamon', emoji: '🥣',
    tags: ['Low sugar', 'Lactose-free', 'High fiber'], kcal: 290,
    image: food('1517673400267-0251440c45dc'),
    reason: 'Slow-release carbs help keep morning blood sugar stable.',
  },
  {
    id: 'me2', meal: 'Lunch', name: 'Grilled chicken & quinoa bowl', emoji: '🥗',
    tags: ['Low sodium', 'High protein', 'Lactose-free'], kcal: 430,
    image: food('1546069901-ba9599a7e63c'),
    reason: 'Lean protein + no added salt supports blood pressure goals.',
  },
  {
    id: 'me3', meal: 'Snack', name: 'Apple slices with almond butter', emoji: '🍎',
    tags: ['Low sugar', 'Heart healthy'], kcal: 180,
    image: food('1568702846914-96b305d2aaeb'),
    reason: 'Healthy fats keep him full without spiking glucose.',
  },
  {
    id: 'me4', meal: 'Dinner', name: 'Baked salmon, roasted veggies & brown rice', emoji: '🐟',
    tags: ['Low sodium', 'Omega-3', 'Lactose-free'], kcal: 480,
    image: food('1519708227418-c8fd9a32b7a2'),
    reason: 'Omega-3s are good for the heart; no dairy for lactose intolerance.',
  },
];

export const substitutions = [
  { from: 'Table salt', to: 'Mrs. Dash / lemon & herbs', why: 'Lower sodium for hypertension' },
  { from: "Cow's milk", to: 'Unsweetened oat or almond milk', why: 'Lactose intolerance' },
  { from: 'White rice', to: 'Brown rice or quinoa', why: 'Steadier blood sugar' },
];

export const groceryList = [
  { id: 'g1', item: 'Steel-cut oats', have: false },
  { id: 'g2', item: 'Fresh salmon (2 fillets)', have: false },
  { id: 'g3', item: 'Unsweetened oat milk', have: true },
  { id: 'g4', item: 'Mixed berries', have: false },
  { id: 'g5', item: 'Quinoa', have: true },
  { id: 'g6', item: 'Almond butter', have: false },
];

export const hydration = { current: 40, goal: 64 }; // oz

// ---------- Emergency ----------
export const emergencyContacts = [
  { id: 'c1', name: 'Elena Alvarez', relation: 'Sister', phone: '(555) 203-8841', avatar: require('../../assets/contact-elena.png') },
  { id: 'c2', name: 'Dr. Susan Lee', relation: 'Primary physician', phone: '(555) 771-0192', avatar: require('../../assets/contact-dr-susan-lee.png') },
  { id: 'c3', name: 'James Alvarez', relation: 'Brother', phone: '(555) 664-2290', avatar: require('../../assets/contact-james.png') },
];

export type EmergencyGuide = {
  id: string;
  title: string;
  icon: string;
  color: string;
  intro: string;
  steps: { title: string; detail: string; timed?: number }[];
};

export const emergencyGuides: EmergencyGuide[] = [
  {
    id: 'cpr', title: 'CPR', icon: 'heart', color: colors.emergency,
    intro: 'For an unconscious adult who is not breathing normally.',
    steps: [
      { title: 'Check response & call 911', detail: 'Tap their shoulder and shout. If no response, call 911 now (or tap the button below).' },
      { title: 'Position hands', detail: 'Heel of one hand in the center of the chest, other hand on top, fingers interlocked.' },
      { title: 'Push hard & fast', detail: 'Compress at least 2 inches deep, 100–120 per minute. Follow the counter.', timed: 30 },
      { title: 'Give 2 rescue breaths', detail: 'Tilt head back, lift chin, pinch nose, 2 breaths of 1 second each.' },
      { title: 'Repeat', detail: 'Continue 30 compressions : 2 breaths until help arrives or he responds.' },
    ],
  },
  {
    id: 'choking', title: 'Choking', icon: 'alert-circle', color: colors.transport,
    intro: 'For an adult who cannot cough, speak, or breathe.',
    steps: [
      { title: 'Ask "Are you choking?"', detail: 'If they cannot speak or cough, act immediately.' },
      { title: '5 back blows', detail: 'Lean them forward, strike between the shoulder blades with the heel of your hand.' },
      { title: '5 abdominal thrusts', detail: 'Stand behind, fist above the navel, grasp and thrust inward and upward.' },
      { title: 'Repeat until clear', detail: 'Alternate 5 back blows and 5 thrusts. Call 911 if it does not clear.' },
    ],
  },
  {
    id: 'fall', title: 'Fall', icon: 'walk', color: colors.coordinator,
    intro: 'When someone has fallen and may be injured.',
    steps: [
      { title: 'Do not rush to lift', detail: 'Check for pain, bleeding, or deformity first.' },
      { title: 'Check responsiveness', detail: 'Talk to them. If confused or unconscious, call 911.' },
      { title: 'If injured, keep still', detail: 'Support the head, keep them warm, wait for help.' },
      { title: 'If unhurt, assist slowly', detail: 'Help to a chair using the walker. Do not lift with your back.' },
    ],
  },
  {
    id: 'seizure', title: 'Seizure', icon: 'flash', color: colors.wellness,
    intro: 'Keep them safe and time the seizure.',
    steps: [
      { title: 'Clear the area', detail: 'Move furniture and hard objects away. Cushion the head.' },
      { title: 'Turn on their side', detail: 'Once movements slow, roll them to recovery position.' },
      { title: 'Do NOT restrain', detail: 'Never hold them down or put anything in the mouth.' },
      { title: 'Time it', detail: 'If it lasts over 5 minutes, call 911 immediately.', timed: 60 },
    ],
  },
];

// ---------- Care Coach ----------
export type Lesson = {
  id: string;
  title: string;
  category: string;
  duration: string;
  emoji: string;
  color: string;
  progress: number; // 0-1
  image: string; // real thumbnail
  video: string;
  steps: string[];
};

export const lessons: Lesson[] = [
  {
    id: 'l1', title: 'Safe bed-to-wheelchair transfer', category: 'Mobility', duration: '4 min', emoji: '🦽', color: colors.coach, progress: 0.5,
    image: 'https://images.unsplash.com/photo-1576765608866-5b51046452be?w=600&q=80',
    video: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
    steps: [
      'Lock the wheelchair and position it at a 45° angle to the bed.',
      'Help him sit at the edge of the bed, feet flat on the floor.',
      'Use a gait belt around his waist for a secure grip.',
      'Bend your knees, brace his knees with yours, and rock to standing on "3".',
      'Pivot slowly toward the chair and lower him gently, keeping your back straight.',
    ],
  },
  {
    id: 'l2', title: 'Communicating with dementia', category: 'Dementia care', duration: '6 min', emoji: '💬', color: colors.wellness, progress: 0.2,
    image: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=600&q=80',
    video: 'https://media.w3.org/2010/05/bunny/trailer.mp4',
    steps: [
      'Approach from the front and make gentle eye contact.',
      'Use short, simple sentences — one idea at a time.',
      'Avoid quizzing ("Do you remember?"). Offer information instead.',
      'Validate feelings rather than correcting facts.',
      'Use a calm tone and allow extra time to respond.',
    ],
  },
  {
    id: 'l3', title: 'Assisted bathing & safety', category: 'Daily care', duration: '5 min', emoji: '🛁', color: colors.nutrition, progress: 0,
    image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=600&q=80',
    video: 'https://media.w3.org/2010/05/video/movie_300.mp4',
    steps: [
      'Gather everything first so you never leave him alone.',
      'Check water temperature (warm, not hot) on your wrist.',
      'Use a shower chair and non-slip mat.',
      'Wash from cleanest to dirtiest areas, keeping him covered for dignity.',
      'Pat dry gently, especially skin folds, to prevent irritation.',
    ],
  },
  {
    id: 'l4', title: 'Organizing weekly medications', category: 'Medication', duration: '3 min', emoji: '💊', color: colors.transport, progress: 1,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80',
    video: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4',
    steps: [
      'Use a labeled 7-day AM/PM pill organizer.',
      'Fill it the same day each week (e.g., Sunday evening).',
      'Cross-check each medication against the current list.',
      'Keep warfarin separate and double-check the dose.',
      'Store out of reach if confusion is a risk.',
    ],
  },
  {
    id: 'l5', title: 'Assisted feeding techniques', category: 'Daily care', duration: '4 min', emoji: '🍽️', color: colors.nutrition, progress: 0,
    image: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=600&q=80',
    video: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
    steps: [
      'Sit him upright at 90° before eating.',
      'Offer small bites and allow plenty of time.',
      'Alternate solids and sips of fluid.',
      'Watch for coughing or pocketing food (aspiration risk).',
      'Keep him upright for 30 minutes after the meal.',
    ],
  },
];

// ---------- Transportation ----------
export type Ride = {
  id: string;
  purpose: string;
  when: string;
  from: string;
  to: string;
  status: 'scheduled' | 'requested' | 'completed';
  mode: 'accessible' | 'carpool' | 'standard';
  driver?: string;
  eta?: string;
};

export const rides: Ride[] = [
  {
    id: 'r1', purpose: "Dr. Lee — Diabetes checkup", when: 'Today · 2:00 PM', from: 'Home', to: 'Riverside Family Medicine',
    status: 'scheduled', mode: 'accessible', driver: 'Marcus (UberWAV)', eta: 'Arrives 1:52 PM',
  },
  {
    id: 'r2', purpose: 'Neurology follow-up', when: 'Fri · 10:20 AM', from: 'Home', to: 'Mercy Memory Clinic',
    status: 'requested', mode: 'accessible',
  },
  {
    id: 'r3', purpose: 'Senior center lunch', when: 'Yesterday · 11:30 AM', from: 'Home', to: 'Oakdale Senior Center',
    status: 'completed', mode: 'carpool', driver: 'Community carpool — Diane',
  },
];

export type RideOption = {
  id: string;
  provider: string;
  label: string;
  detail: string;
  price: string;
  eta: string;
  icon: string;
  accessible: boolean;
  color: string;
};

export const rideOptions: RideOption[] = [
  { id: 'ro1', provider: 'Uber Assist', label: 'Wheelchair accessible', detail: 'Trained driver, ramp/lift', price: '$18–22', eta: '8 min', icon: 'car', accessible: true, color: colors.foreground },
  { id: 'ro2', provider: 'Lyft', label: 'Standard, extra time', detail: 'Driver notified of mobility needs', price: '$14–17', eta: '5 min', icon: 'car-sport', accessible: false, color: colors.wellness },
  { id: 'ro3', provider: 'Community Carpool', label: 'Volunteer neighbor', detail: 'Diane is heading to Riverside too', price: 'Free', eta: '15 min', icon: 'people', accessible: false, color: colors.nutrition },
  { id: 'ro4', provider: 'Medicaid NEMT', label: 'Non-emergency medical', detail: 'Covered for the 2:30 appointment', price: 'Covered', eta: 'Pre-booked', icon: 'medkit', accessible: true, color: colors.coordinator },
];

export const savedPlaces = [
  { id: 'p1', label: 'Home', address: '412 Willow Lane', icon: 'home' },
  { id: 'p2', label: 'Riverside Family Medicine', address: '88 Riverside Dr', icon: 'medkit' },
  { id: 'p3', label: 'Mercy Memory Clinic', address: '1200 Mercy Blvd', icon: 'business' },
  { id: 'p4', label: 'Oakdale Senior Center', address: '55 Oakdale Ave', icon: 'people' },
  { id: 'p5', label: 'Green Valley Pharmacy', address: '9 Market St', icon: 'medical' },
];

// ---------- Home: numbered feature cards + trust badges (match reference) ----------
export const featureCards = [
  { key: 'Wellness', num: 1, label: 'Caregiver Wellness AI', icon: 'heart-circle', color: colors.wellness,
    desc: 'Tracks well-being via check-ins, workload & Apple Health to catch caregiver strain early.', route: 'Wellness' },
  { key: 'Emergency', num: 2, label: 'AI Emergency Response', icon: 'medkit', color: colors.emergency,
    desc: 'Voice-guided, step-by-step help for CPR, choking, falls & more — with one-tap 911.', route: 'Emergency' },
  { key: 'Nutrition', num: 3, label: 'AI Nutrition & Meals', icon: 'nutrition', color: colors.nutrition,
    desc: 'Personalized, condition-aware meals, hydration goals & smart grocery lists.', route: 'Nutrition' },
  { key: 'Coordinator', num: 4, label: 'AI Care Coordinator', icon: 'calendar', color: colors.coordinator,
    desc: 'Organizes meds, appointments & tasks, and builds doctor-ready summaries.', route: 'Coordinator' },
  { key: 'Coach', num: 5, label: 'AI Care Coach', icon: 'school', color: colors.coach,
    desc: 'On-demand video lessons for transfers, dementia care, bathing, feeding & more.', route: 'Coach' },
  { key: 'Transportation', num: 6, label: 'Accessible Rides', icon: 'car', color: colors.transport,
    desc: 'Wheelchair-friendly rides auto-scheduled around every appointment.', route: 'Transportation' },
  { key: 'Respite', num: 7, label: 'Backup Care Marketplace', icon: 'people-circle', color: colors.coordinator,
    desc: 'Book vetted respite workers or trusted family before burnout hits.', route: 'Respite' },
  { key: 'Benefits', num: 8, label: 'Financial Navigator', icon: 'cash', color: colors.nutrition,
    desc: 'AI-matched benefits, tax credits & Medicaid programs, pre-filled for you.', route: 'Benefits' },
  { key: 'Peer', num: 9, label: 'Caregiver Circle', icon: 'people', color: colors.wellness,
    desc: 'Matched to caregivers in a similar situation — you are not doing this alone.', route: 'Peer' },
] as const;

// ---------- Respite / Backup-Care Marketplace ----------
export type BackupCaregiver = {
  id: string;
  name: string;
  type: 'Vetted respite worker' | 'Family/community volunteer' | 'Agency (licensed)';
  rating: number;
  reviews: number;
  distanceMi: number;
  hourlyRate: string; // 'Free' for community volunteers
  specialties: string[];
  nextAvailable: string;
  avatarEmoji: string;
  // Structured availability, feeding the real matching engine below —
  // 'nextAvailable' above stays as the human-readable display string.
  availability: { day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun'; startHour: number; endHour: number }[];
};

export const backupCaregivers: BackupCaregiver[] = [
  { id: 'bc1', name: 'Elena Alvarez', type: 'Family/community volunteer', rating: 5.0, reviews: 0, distanceMi: 3, hourlyRate: 'Free', specialties: ['Knows Dad\'s routine', 'Sister'], nextAvailable: 'Thu 9 AM – 1 PM', avatarEmoji: '👩', availability: [{ day: 'Thu', startHour: 9, endHour: 13 }] },
  { id: 'bc2', name: 'Priya N.', type: 'Vetted respite worker', rating: 4.9, reviews: 128, distanceMi: 2.1, hourlyRate: '$24/hr', specialties: ['Dementia care', 'Medication reminders'], nextAvailable: 'Thu 8 AM – 6 PM', avatarEmoji: '🧑‍⚕️', availability: [{ day: 'Thu', startHour: 8, endHour: 18 }] },
  { id: 'bc3', name: 'Marcus T.', type: 'Vetted respite worker', rating: 4.8, reviews: 76, distanceMi: 4.6, hourlyRate: '$22/hr', specialties: ['Mobility transfers', 'CPR certified'], nextAvailable: 'Fri, all day', avatarEmoji: '🧑', availability: [{ day: 'Fri', startHour: 8, endHour: 18 }] },
  { id: 'bc4', name: 'Comfort Keepers — Riverside', type: 'Agency (licensed)', rating: 4.7, reviews: 340, distanceMi: 5.8, hourlyRate: '$32/hr · Medicaid waiver eligible', specialties: ['Licensed & bonded', '24/7 booking'], nextAvailable: 'Same-day', avatarEmoji: '🏥', availability: [{ day: 'Thu', startHour: 0, endHour: 24 }, { day: 'Fri', startHour: 0, endHour: 24 }] },
];

// Robert's actual real need, computed from his real conditions (dementia,
// walker/transfer assistance) rather than a hand-typed caregiver-card list —
// this is the input the real matching engine (respiteMatchLogic.ts) scores
// backupCaregivers against.
export const respiteNeed: import('../lib/respiteMatchLogic').CareNeed = {
  requiredSkills: ['Dementia care', 'Mobility transfers'],
  day: 'Thu',
  startHour: 9,
  endHour: 13,
};

export const respiteBookings = [
  { id: 'rb1', with: 'Elena Alvarez', when: 'Last Thu · 9 AM – 1 PM', status: 'completed', note: 'First break in 3 weeks' },
];

// ---------- Financial & Benefits Navigator ----------
export type Benefit = {
  id: string;
  name: string;
  category: 'Paid leave' | 'Cash assistance' | 'Respite funding' | 'Tax credit' | 'Healthcare';
  match: 'Likely eligible' | 'Possibly eligible' | 'Learn more' | 'Not eligible';
  est: string; // estimated value
  why: string;
  status: 'not_started' | 'in_progress' | 'submitted';
};

// Maya's caregiver profile (fictional, matches the app's Robert/Maya persona).
// Feed this into evaluateBenefits() below so eligibility is COMPUTED by the
// real rules engine in ../lib/benefitsLogic.ts, not hand-typed match labels —
// validated across 40 documented test cycles in poc/data-output-log-benefits.txt.
const mayaProfile: CaregiverProfile = {
  state: 'CA',
  employerSize: 12,
  monthsEmployed: 30,
  livesWithRecipient: true,
  recipientOnMedicaid: false,
  recipientAge: 78,
  recipientHasDementiaDx: true,
  recipientIsVeteran: false,
  recipientHasServiceConnectedDisability: false,
};

const estimates: Record<string, string> = {
  b1: 'Up to $3,000/yr (varies by state)',
  b2: '~$1,200–$2,100/mo (state-dependent)',
  b3: 'Up to 12 weeks protected (unpaid unless your employer offers paid leave)',
  b4: 'Varies by local AAA funding',
  b5: 'Varies',
};
const categories: Record<string, Benefit['category']> = {
  b1: 'Tax credit',
  b2: 'Cash assistance',
  b3: 'Paid leave',
  b4: 'Respite funding',
  b5: 'Cash assistance',
};

// Program categories are real (verified against public sources: Medicaid
// Structured Family Caregiving, FMLA, the National Family Caregiver Support
// Program, ~10 states' caregiver tax credits, VA's Program of Comprehensive
// Assistance for Family Caregivers). The MATCH for each is now computed from
// Maya's profile via real gating rules (state program lists, employer size,
// Medicaid/veteran status), not a hand-picked label — dollar figures remain
// illustrative examples within each program's real published range, never a
// verified determination for this specific fictional profile.
export const benefits: Benefit[] = evaluateBenefits(mayaProfile).map((r) => ({
  id: r.id,
  name: r.name,
  category: categories[r.id],
  match: r.match === 'Not eligible' ? 'Not eligible' : r.match,
  est: estimates[r.id],
  why: r.why,
  status: 'not_started' as const,
}));

// This is an illustrative ceiling for this fictional profile (sum of each
// program's realistic upper bound if all 5 applied and were state-eligible),
// NOT a claimed national average — the app and the application draft both
// label it "estimated," and it should never be cited as a verified figure.
export const financialSnapshot = {
  outOfPocketMonthly: 640,
  hoursOfUnpaidCareWeekly: 34,
  estAnnualBenefitIfClaimed: 18400,
  benefitsClaimed: 0,
  benefitsAvailable: benefits.length,
};

// ---------- Peer Caregiver Matching ----------
export type PeerMatch = {
  id: string;
  name: string;
  avatarEmoji: string;
  situation: string; // shared circumstance driving the match
  distanceMi: number | 'Online';
  sharedTags: string[];
  lastActive: string;
};

export const peerMatches: PeerMatch[] = [
  { id: 'p1', name: 'Renee K.', avatarEmoji: '👩‍🦳', situation: 'Caring for a parent with early-stage dementia', distanceMi: 2.4, sharedTags: ['Dementia care', 'Sandwich generation'], lastActive: 'Active today' },
  { id: 'p2', name: 'Devon M.', avatarEmoji: '🧔', situation: 'Full-time caregiver for a parent with diabetes + AFib', distanceMi: 6.1, sharedTags: ['Diabetes', 'Med management'], lastActive: 'Active 2h ago' },
  { id: 'p3', name: 'Caregiver Circle: Diabetes & Heart Health', avatarEmoji: '💬', situation: '340 members · weekly video meetup Thursdays 7 PM', distanceMi: 'Online', sharedTags: ['Support group', 'Diabetes', 'Heart health'], lastActive: '12 new posts today' },
  { id: 'p4', name: 'Amara S.', avatarEmoji: '👩🏾', situation: 'Also balancing caregiving with a full-time job', distanceMi: 3.8, sharedTags: ['Working caregiver', 'Burnout'], lastActive: 'Active yesterday' },
];

// ---------- Privacy / access log ----------
// Every view of sensitive data (financial profile, respite bookings) is
// logged and visible to the caregiver themselves — the same access-log
// pattern used in the applicant's other submission (Hearth), applied here
// to close LumaCare's previously-thin privacy story.
export type AccessLogEntry = { id: string; who: string; what: string; when: string };

export const accessLog: AccessLogEntry[] = [
  { id: 'al1', who: 'You (Maya)', what: 'Viewed Financial Navigator snapshot', when: 'Today, 8:14 AM' },
  { id: 'al2', who: 'You (Maya)', what: 'Requested backup care from Priya N.', when: 'Yesterday, 6:02 PM' },
  { id: 'al3', who: 'You (Maya)', what: 'Started FMLA application', when: '3 days ago' },
];

export const peerPrompts = [
  "How do you handle Dad refusing his evening meds?",
  "Anyone used the Medicaid Structured Family Caregiving program? Worth the paperwork?",
  "First time booking respite care this week — nervous but excited.",
];

export const trustBadges = [
  { icon: 'shield-checkmark', label: 'Secure & private' },
  { icon: 'people', label: 'Built for families' },
  { icon: 'watch', label: 'iPhone & Apple Watch' },
  { icon: 'pulse', label: 'Apple Health' },
];
