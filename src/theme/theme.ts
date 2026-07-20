// LumaCare design system.
// Palette: warm, human, health-grade — deep teal primary with coral / sage /
// soft-blue accents on a warm-white ground (no cold grey).

const base = {
  teal: '#2A9D8F', // primary
  tealDeep: '#1F8073',
  blue: '#4F9DDE', // secondary
  blueDeep: '#3E8FCF',
  coral: '#F28482', // accent
  coralDeep: '#E24C41',
  sage: '#7CBF8E', // success
  sageDeep: '#3FA06E',
  amber: '#E6A23C', // derived accent for transport
  amberDeep: '#DFA23C',
  ink: '#24323D', // text — dark slate
};

export const colors = {
  // Semantic tokens
  background: '#FAFBFC',
  foreground: base.ink,
  card: '#FFFFFF',
  cardForeground: base.ink,
  primary: base.teal,
  primaryForeground: '#FFFFFF',
  secondary: '#EAF1F0',
  secondaryForeground: base.ink,
  muted: '#F3F6F7',
  mutedForeground: '#5E7079',
  accent: '#EAF1F0',
  destructive: base.coralDeep,
  ring: base.teal,
  input: '#E7ECEF',

  // App aliases
  brand: base.teal,
  primarySoft: '#E6F4F2',
  bg: '#FAFBFC',
  cardMuted: '#F3F6F7',
  border: '#E7ECEF',
  borderStrong: '#D6DEE3',
  text: base.ink,
  textMuted: '#5E7079',
  textFaint: '#93A2AA',
  white: '#FFFFFF',

  // Feature accents
  wellness: '#E86F6D',
  wellnessSoft: '#FDECEC',
  emergency: base.coralDeep,
  emergencySoft: '#FDECEA',
  nutrition: base.sageDeep,
  nutritionSoft: '#E9F6EE',
  coordinator: base.blueDeep,
  coordinatorSoft: '#E9F2FB',
  coach: base.teal,
  coachSoft: '#E6F4F2',
  transport: base.amberDeep,
  transportSoft: '#FBF1DE',

  // Status
  success: base.sageDeep,
  warning: base.amberDeep,
  danger: base.coralDeep,
  info: base.blueDeep,
};

export const gradients = {
  brand: ['#26A092', '#3B8FC9'] as const,
  hero: ['#26A092', '#3B8FC9'] as const, // teal → soft blue
  wellness: ['#F0908E', '#E1615F'] as const,
  emergency: ['#EC6A60', '#D63A30'] as const,
  nutrition: ['#6FBF90', '#43A06E'] as const,
  coordinator: ['#5FA8E0', '#3E8FCF'] as const,
  coach: ['#33AA9B', '#1F8073'] as const,
  transport: ['#ECB65C', '#DFA23C'] as const,
};

// Max readable content width so wide screens don't stretch the layout.
export const layout = { contentMax: 760 };

// At/above this width the sidebar can dock; below it collapses to an overlay drawer.
export const WIDE_BREAKPOINT = 900;
export const SIDEBAR_W = 288;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

// Friendly, rounded — warmer than shadcn's tight corners.
export const radius = {
  sm: 8,
  md: 12,
  lg: 18,
  xl: 24,
  pill: 999,
};

export const font = {
  h1: 28,
  h2: 22,
  h3: 17,
  body: 15,
  small: 13,
  tiny: 11,
};

export const shadow = {
  card: {
    shadowColor: '#24323D',
    shadowOpacity: 0.05,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 5 },
    elevation: 2,
  },
  soft: {
    shadowColor: '#24323D',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
};
