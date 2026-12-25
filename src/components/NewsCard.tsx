import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { accentSurfaceMap, colors, dimensions, radius, shadows, spacing } from '@/constants';
import { useLanguage } from '@/hooks';
import type { NewsArticle, NewsCategory } from '@/types';
import { formatShortDate } from '@/utils';
import { BookmarkButton } from './BookmarkButton';
import { NewsImage } from './NewsImage';
import { AppText } from './ui/AppText';

interface NewsCardProps {
  article: NewsArticle;
  category: NewsCategory;
  onPress: () => void;
  compact?: boolean;
}

/**
 * Primary article card for Current Affairs feed, Bookmarks, and Home Recently Added.
 * Consistent image proportions, subject pill, source/date metadata, and bookmark action.
 */
export function NewsCard({
  article,
  category,
  onPress,
  compact = false,
}: NewsCardProps) {
  const { language } = useLanguage();
  const palette = accentSurfaceMap[category.accent];

  return (
    <Pressable
      onPress={onPress}
      android_ripple={{ color: colors.rippleLight }}
      style={({ pressed }) => [
        styles.card,
        compact && styles.compactCard,
        pressed && styles.pressed,
      ]}
    >
      <NewsImage
        source={article.image}
        style={compact ? styles.compactThumb : styles.thumb}
      />

      <View style={styles.content}>
        <View style={styles.topRow}>
          <View style={[styles.catPill, { backgroundColor: palette.soft }]}>
            <View style={[styles.catDot, { backgroundColor: palette.bg }]} />
            <AppText
              variant="label"
              numberOfLines={1}
              style={{ color: palette.bg }}
            >
              {category.shortName[language]}
            </AppText>
          </View>
          <BookmarkButton articleId={article.id} size={17} variant="dark" />
        </View>

        <AppText variant={compact ? 'bodyMedium' : 'h3'} numberOfLines={2}>
          {article.title[language]}
        </AppText>

        {!compact ? (
          <AppText variant="bodySmall" color="textSecondary" numberOfLines={2}>
            {article.shortSummary[language]}
          </AppText>
        ) : null}

        <View style={styles.metaRow}>
          <AppText variant="caption" color="textMuted" numberOfLines={1} style={styles.source}>
            {article.source}
          </AppText>
          <AppText variant="caption" color="textMuted">
            · {formatShortDate(article.eventDate ?? article.date, language)}
          </AppText>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.md,
    gap: spacing.md,
    alignItems: 'flex-start',
    ...shadows.card,
  },
  compactCard: {
    alignItems: 'center',
    padding: spacing.sm + 2,
  },
  thumb: {
    width: dimensions.newsCardThumbWidth,
    aspectRatio: 1,
    borderRadius: radius.md,
    flexShrink: 0,
  },
  compactThumb: {
    width: dimensions.compactCardThumbSize,
    aspectRatio: 1,
    borderRadius: radius.md,
    flexShrink: 0,
  },
  content: {
    flex: 1,
    minWidth: 0,
    gap: spacing.xs + 1,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  catPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 1,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.pill,
    flexShrink: 1,
  },
  catDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    flexShrink: 0,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: spacing.xxs,
  },
  source: {
    flexShrink: 1,
  },
  pressed: {
    opacity: 0.88,
  },
});
