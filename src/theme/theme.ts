// LumaCare design system.
// Calm healthcare palette inspired by the reference: deep teal actions,
// sea-glass surfaces, pale aqua backgrounds, and coral only for urgency.

const slate = {
  50: '#F8FAFC',
  100: '#F1F5F9',
  200: '#E2E8F0',
  300: '#CBD5E1',
  400: '#94A3B8',
  500: '#64748B',
  600: '#475569',
  700: '#334155',
  800: '#1E293B',
  900: '#0F172A',
};

const teal = {
  50: '#F0FDFA',
  100: '#DDF7F5',
  200: '#BDEDE7',
  500: '#2AA7B2',
  600: '#168C9A',
  700: '#117681',
  800: '#0B5E68',
};

export const colors = {
  // Neutral semantic tokens
  background: '#FFFFFF',
  foreground: slate[900],
  card: '#FFFFFF',
  cardForeground: slate[900],
  primary: teal[600],
  primaryForeground: '#FFFFFF',
  secondary: slate[100],
  secondaryForeground: slate[900],
  muted: slate[100],
  mutedForeground: slate[500],
  accent: slate[100],
  destructive: '#F05A6E',
  ring: teal[600],
  input: slate[200],

  // App aliases
  brand: teal[700],
  primarySoft: teal[100],
  bg: '#F5F8F8',
  cardMuted: '#F1F6F6',
  border: '#E6EDED',
  borderStrong: '#CFDEDE',
  text: slate[900],
  textMuted: slate[500],
  textFaint: slate[400],
  white: '#FFFFFF',

  // Product areas share the teal language from the reference.
  wellness: teal[600],
  wellnessSoft: teal[50],
  emergency: '#F05A6E',
  emergencySoft: '#FFF1F3',
  nutrition: teal[600],
  nutritionSoft: teal[50],
  coordinator: teal[600],
  coordinatorSoft: teal[50],
  coach: teal[600],
  coachSoft: teal[50],
  transport: teal[600],
  transportSoft: teal[50],

  // Status colors appear only when they communicate state.
  success: '#16A34A',
  warning: '#D88A2D',
  danger: '#F05A6E',
  info: teal[600],
};

export const gradients = {
  brand: [teal[700], teal[500]] as const,
  hero: [teal[800], teal[500]] as const,
  sidebar: ['#FFFFFF', teal[50]] as const,
  wellness: [teal[700], teal[500]] as const,
  emergency: ['#D94158', '#F05A6E'] as const,
  nutrition: [teal[700], teal[500]] as const,
  coordinator: [teal[700], teal[500]] as const,
  coach: [teal[700], teal[500]] as const,
  transport: [teal[700], teal[500]] as const,
};

export const layout = { contentMax: 760 };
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

// Tighter, more editorial corners — the large radii read as playful/cartoonish.
export const radius = {
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  pill: 999,
};

// Wider ramp — headings carry more presence, body stays quiet. Real hierarchy
// comes from size contrast, not just weight.
export const font = {
  h1: 30,
  h2: 24,
  h3: 18,
  body: 15,
  small: 13,
  tiny: 11,
};

export const shadow = {
  // Restrained, neutral elevation — definition comes from the hairline border,
  // not a colored glow. This reads more premium than a soft teal halo.
  card: {
    shadowColor: '#0F172A',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 1,
  },
  soft: {
    shadowColor: '#0F172A',
    shadowOpacity: 0.03,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
};
