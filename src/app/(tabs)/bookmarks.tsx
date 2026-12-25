import { router } from 'expo-router';
import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AppText,
  EmptyState,
  NewsCard,
  ScreenContainer,
} from '@/components';
import { colors, radius, spacing } from '@/constants';
import { getBookmarkedArticles } from '@/features';
import { useBookmarks, useLanguage } from '@/hooks';
import { newsService } from '@/services';

export default function BookmarksScreen() {
  const { t } = useLanguage();
  const { bookmarkedIds } = useBookmarks();

  const savedArticles = useMemo(() => {
    const all = newsService.getArticles();
    return getBookmarkedArticles(all, bookmarkedIds);
  }, [bookmarkedIds]);

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <AppText variant="display" style={styles.title}>
            {t.bookmarks.title}
          </AppText>
          <View style={styles.countBadge}>
            <AppText variant="label" color="textOnAccent">
              {savedArticles.length} {t.bookmarks.savedCount}
            </AppText>
          </View>
        </View>
        <AppText variant="bodySmall" color="textSecondary">
          {t.bookmarks.subtitle}
        </AppText>
      </View>

      {savedArticles.length > 0 ? (
        <View style={styles.list}>
          {savedArticles.map((article) => {
            const category = newsService.getCategoryById(article.category);
            if (!category) return null;
            return (
              <NewsCard
                key={article.id}
                article={article}
                category={category}
                onPress={() =>
                  router.push({ pathname: '/article/[id]', params: { id: article.id } })
                }
              />
            );
          })}
        </View>
      ) : (
        <EmptyState
          icon="bookmark"
          title={t.bookmarks.emptyTitle}
          description={t.bookmarks.emptyDescription}
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: spacing.xs,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  title: {
    flex: 1,
  },
  countBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.pill,
    backgroundColor: colors.accentLime,
  },
  list: {
    gap: spacing.md,
  },
});
