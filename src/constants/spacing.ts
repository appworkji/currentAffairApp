import { ViewStyle } from 'react-native';

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const radius = {
  sm: 10,
  md: 14,
  lg: 20,
  xl: 24,
  xxl: 28,
  pill: 999,
} as const;

export const dimensions = {
  featuredCardWidth: 292,
  featuredImageHeight: 156,
  newsCardThumbWidth: 104,
  newsCardThumbHeight: 104,
  compactCardThumbSize: 72,
  articleHeroHeight: 228,
  categoryCardWidth: 148,
  categoryCardHeight: 112,
  iconButtonSize: 40,
  tabBarHeightAndroid: 68,
} as const;

export const shadows: Record<'none' | 'card' | 'floating', ViewStyle> = {
  none: {},
  card: {
    elevation: 3,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 10,
  },
  floating: {
    elevation: 6,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.36,
    shadowRadius: 16,
  },
};
