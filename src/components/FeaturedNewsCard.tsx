import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import {
  accentSurfaceMap,
  colors,
  dimensions,
  radius,
  shadows,
  spacing,
} from '@/constants';
import { useLanguage } from '@/hooks';
import type { NewsArticle, NewsCategory } from '@/types';
import { formatShortDate } from '@/utils';
import { BookmarkButton } from './BookmarkButton';
import { NewsImage } from './NewsImage';
import { AppText } from './ui/AppText';

interface FeaturedNewsCardProps {
  article: NewsArticle;
  category: NewsCategory;
  onPress: () => void;
}

/**
 * Bold accent-styled featured card inspired by our dark editorial reference.
 */
export function FeaturedNewsCard({
  article,
  category,
  onPress,
}: FeaturedNewsCardProps) {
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
      <View style={styles.imageWrap}>
        <NewsImage source={article.image} style={styles.image} />
        <View style={styles.categoryBadge}>
          <AppText variant="label" color="textPrimary">
            {category.shortName[language]}
          </AppText>
        </View>
        <View style={styles.bookmarkWrap}>
          <BookmarkButton articleId={article.id} variant="overlay" size={17} />
        </View>
      </View>

      <View style={styles.body}>
        <AppText
          variant="h3"
          numberOfLines={2}
          style={[styles.title, { color: palette.ink }]}
        >
          {article.title[language]}
        </AppText>

        <View style={styles.metaBar}>
          <AppText variant="caption" style={styles.metaText} numberOfLines={1}>
            {article.source}
          </AppText>
          <View style={styles.metaDot} />
          <AppText variant="caption" style={styles.metaText}>
            {formatShortDate(article.date, language)}
          </AppText>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: dimensions.featuredCardWidth,
    borderRadius: radius.xl,
    overflow: 'hidden',
    ...shadows.card,
  },
  imageWrap: {
    height: dimensions.featuredImageHeight,
    padding: spacing.sm,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: radius.lg,
  },
  categoryBadge: {
    position: 'absolute',
    top: spacing.md + 4,
    left: spacing.md + 4,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    backgroundColor: colors.overlayChip,
  },
  bookmarkWrap: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
  },
  body: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
    paddingTop: spacing.xs,
    gap: spacing.sm,
  },
  title: {
    fontWeight: '700',
    minHeight: 46,
  },
  metaBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: 'rgba(18, 19, 22, 0.10)',
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs + 1,
    borderRadius: radius.pill,
  },
  metaText: {
    color: colors.textOnAccent,
    fontWeight: '600',
  },
  metaDot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.textOnAccentMuted,
  },
  pressed: {
    transform: [{ scale: 0.985 }],
    opacity: 0.94,
  },
});
