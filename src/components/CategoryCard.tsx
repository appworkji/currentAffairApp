import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { accentSurfaceMap, colors, dimensions, radius, shadows, spacing } from '@/constants';
import { useLanguage } from '@/hooks';
import type { NewsCategory } from '@/types';
import { AppIcon } from './AppIcon';
import { NewsImage } from './NewsImage';
import { AppText } from './ui/AppText';

interface CategoryCardProps {
  category: NewsCategory;
  onPress: () => void;
  articleCount?: number;
}

/**
 * Visually rich category card pairing subtle background imagery
 * with controlled accent badges and rounded dark-theme depth.
 */
export function CategoryCard({ category, onPress, articleCount }: CategoryCardProps) {
  const { language } = useLanguage();
  const palette = accentSurfaceMap[category.accent];

  return (
    <Pressable
      onPress={onPress}
      android_ripple={{ color: colors.rippleDark }}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: palette.bg },
        pressed && styles.pressed,
      ]}
    >
      <NewsImage source={category.coverImage} style={styles.bgThumb} />
      <View
        style={[
          StyleSheet.absoluteFill,
          styles.tintOverlay,
          { backgroundColor: palette.bg },
        ]}
      />

      <View style={styles.topRow}>
        <View style={styles.iconCircle}>
          <AppIcon name={category.icon} size={18} color={palette.bg} />
        </View>
        {typeof articleCount === 'number' ? (
          <View style={styles.countPill}>
            <AppText variant="label" style={styles.countText}>
              {articleCount}
            </AppText>
          </View>
        ) : null}
      </View>

      <AppText
        variant="h3"
        numberOfLines={2}
        style={[styles.title, { color: palette.ink }]}
      >
        {category.name[language]}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: dimensions.categoryCardWidth,
    height: dimensions.categoryCardHeight,
    borderRadius: radius.xl,
    padding: spacing.md,
    justifyContent: 'space-between',
    overflow: 'hidden',
    ...shadows.card,
  },
  bgThumb: {
    position: 'absolute',
    right: -18,
    bottom: -14,
    width: 96,
    height: 96,
    borderRadius: radius.xl,
    opacity: 0.18,
  },
  tintOverlay: {
    opacity: 0.08,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: radius.pill,
    backgroundColor: colors.textOnAccent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countPill: {
    minWidth: 24,
    height: 22,
    paddingHorizontal: spacing.xs + 2,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(18, 19, 22, 0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  countText: {
    color: colors.textOnAccent,
  },
  title: {
    fontWeight: '700',
    fontSize: 14.5,
    lineHeight: 19,
  },
  pressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.92,
  },
});
