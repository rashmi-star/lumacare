import { colors } from '../theme/theme';

// Mock data for LumaCare. Everything the app shows is generated from here so the
// prototype feels real without any backend.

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
  checkInDone: false,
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
  reason: string;
};

export const meals: Meal[] = [
  {
    id: 'me1', meal: 'Breakfast', name: 'Steel-cut oats with berries & cinnamon', emoji: '🥣',
    tags: ['Low sugar', 'Lactose-free', 'High fiber'], kcal: 290,
    reason: 'Slow-release carbs help keep morning blood sugar stable.',
  },
  {
    id: 'me2', meal: 'Lunch', name: 'Grilled chicken & quinoa bowl', emoji: '🥗',
    tags: ['Low sodium', 'High protein', 'Lactose-free'], kcal: 430,
    reason: 'Lean protein + no added salt supports blood pressure goals.',
  },
  {
    id: 'me3', meal: 'Snack', name: 'Apple slices with almond butter', emoji: '🍎',
    tags: ['Low sugar', 'Heart healthy'], kcal: 180,
    reason: 'Healthy fats keep him full without spiking glucose.',
  },
  {
    id: 'me4', meal: 'Dinner', name: 'Baked salmon, roasted veggies & brown rice', emoji: '🐟',
    tags: ['Low sodium', 'Omega-3', 'Lactose-free'], kcal: 480,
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
  video: string; // real playable demo clip (swap for licensed footage)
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
] as const;

export const trustBadges = [
  { icon: 'shield-checkmark', label: 'Secure & private' },
  { icon: 'people', label: 'Built for families' },
  { icon: 'watch', label: 'iPhone & Apple Watch' },
  { icon: 'pulse', label: 'Apple Health' },
];
