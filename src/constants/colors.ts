/**
 * ExamPulse dark educational design palette.
 * Inspired by high-contrast matte charcoal surfaces paired with
 * controlled warm yellow, coral, lime green, and sky blue accent cards.
 */
export const colors = {
  // Surfaces
  background: '#121316',
  backgroundElevated: '#181A20',
  surface: '#1E2027',
  surfaceElevated: '#262932',
  surfaceMuted: '#2E323D',
  border: '#2D313B',
  borderSubtle: 'rgba(255, 255, 255, 0.08)',

  // Typography
  textPrimary: '#F8F9FA',
  textSecondary: '#A8B0BE',
  textMuted: '#7E8796',
  textOnAccent: '#121316',
  textOnAccentMuted: 'rgba(18, 19, 22, 0.72)',

  // Controlled Accent Palette
  accentYellow: '#FBD15A',
  accentYellowSoft: 'rgba(251, 209, 90, 0.16)',

  accentLime: '#CBE16B',
  accentLimeSoft: 'rgba(203, 225, 107, 0.16)',

  accentCoral: '#F26659',
  accentCoralSoft: 'rgba(242, 102, 89, 0.16)',

  accentBlue: '#6CA6F8',
  accentBlueSoft: 'rgba(108, 166, 248, 0.16)',

  accentCream: '#F1EFE9',

  // Primary Action (warm yellow on dark)
  primary: '#FBD15A',
  primaryPressed: '#E8BD46',
  primarySoft: 'rgba(251, 209, 90, 0.15)',

  // Semantic
  success: '#CBE16B',
  warning: '#FBD15A',
  error: '#F26659',
  info: '#6CA6F8',

  // Overlays
  overlayDark: 'rgba(12, 13, 16, 0.68)',
  overlayChip: 'rgba(18, 19, 22, 0.76)',
  tabBarBg: '#16181E',
  rippleLight: 'rgba(255, 255, 255, 0.12)',
  rippleDark: 'rgba(18, 19, 22, 0.14)',
} as const;

export type ColorToken = keyof typeof colors;
export type AccentTone = 'yellow' | 'lime' | 'coral' | 'blue' | 'cream';

export const accentSurfaceMap: Record<AccentTone, { bg: string; soft: string; ink: string }> = {
  yellow: { bg: colors.accentYellow, soft: colors.accentYellowSoft, ink: colors.textOnAccent },
  lime: { bg: colors.accentLime, soft: colors.accentLimeSoft, ink: colors.textOnAccent },
  coral: { bg: colors.accentCoral, soft: colors.accentCoralSoft, ink: colors.textOnAccent },
  blue: { bg: colors.accentBlue, soft: colors.accentBlueSoft, ink: colors.textOnAccent },
  cream: { bg: colors.accentCream, soft: 'rgba(241, 239, 233, 0.14)', ink: colors.textOnAccent },
};
