import { TextStyle } from 'react-native';

/**
 * Typography scale tuned for both English (Latin) and Hindi (Devanagari).
 * Generous line heights prevent Devanagari vowel marks from clipping on Android.
 */
export const typography = {
  display: {
    fontSize: 26,
    lineHeight: 35,
    fontWeight: '700',
    letterSpacing: -0.4,
  },
  h1: {
    fontSize: 22,
    lineHeight: 30,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  h2: {
    fontSize: 18,
    lineHeight: 26,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  h3: {
    fontSize: 16,
    lineHeight: 23,
    fontWeight: '600',
  },
  body: {
    fontSize: 15,
    lineHeight: 24,
    fontWeight: '400',
  },
  bodyMedium: {
    fontSize: 15,
    lineHeight: 23,
    fontWeight: '500',
  },
  bodySmall: {
    fontSize: 13.5,
    lineHeight: 20,
    fontWeight: '400',
  },
  caption: {
    fontSize: 12.5,
    lineHeight: 18,
    fontWeight: '500',
  },
  label: {
    fontSize: 11.5,
    lineHeight: 16,
    fontWeight: '700',
    letterSpacing: 0.25,
  },
  button: {
    fontSize: 14.5,
    lineHeight: 20,
    fontWeight: '700',
  },
} satisfies Record<string, TextStyle>;

export type TypographyVariant = keyof typeof typography;
