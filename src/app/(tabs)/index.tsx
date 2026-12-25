import { router } from 'expo-router';
import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import {
  AppIcon,
  AppText,
  CategoryCard,
  FeaturedNewsCard,
  NewsCard,
  ScreenContainer,
  SectionHeader,
} from '@/components';
import { APP_CONFIG, colors, dimensions, radius, spacing } from '@/constants';
import { countArticlesByCategory, getFeaturedArticles, getRecentArticles } from '@/features';
import { useLanguage } from '@/hooks';
import { newsService } from '@/services';
import { getGreetingKey } from '@/utils';

export default function HomeScreen() {
  const { t, language, toggleLanguage } = useLanguage();
  const greetingKey = getGreetingKey();

  const categories = useMemo(() => newsService.getCategories(), []);
  const allArticles = useMemo(() => newsService.getArticles(), []);
  const featuredArticles = useMemo(
    () => getFeaturedArticles(allArticles),
    [allArticles]
  );
  const recentArticles = useMemo(
    () => getRecentArticles(allArticles, 4),
    [allArticles]
  );

  return (
    <ScreenContainer>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.brandBlock}>
          <View style={styles.logoRow}>
            <View style={styles.logoDot} />
            <AppText variant="label" color="accentYellow" style={styles.logoText}>
              {APP_CONFIG.name.toUpperCase()}
            </AppText>
          </View>
          <AppText variant="display">{t.greetings[greetingKey]}</AppText>
        </View>

        <View style={styles.headerActions}>
          <Pressable
            onPress={toggleLanguage}
            accessibilityRole="button"
            accessibilityLabel={t.home.languageToggle}
            style={({ pressed }) => [styles.langPill, pressed && styles.pressed]}
          >
            <AppText variant="label" style={styles.langText}>
              {language === 'en' ? 'EN/हि' : 'हि/EN'}
            </AppText>
          </Pressable>
          <Pressable
            onPress={() => router.push('/settings')}
            accessibilityRole="button"
            accessibilityLabel={t.home.settingsAction}
            style={({ pressed }) => [styles.circleBtn, pressed && styles.pressed]}
          >
            <AppIcon name="settings" size={20} color={colors.textPrimary} />
          </Pressable>
          <Pressable
            onPress={() => router.push('/profile')}
            accessibilityRole="button"
            accessibilityLabel={t.home.profileAction}
            style={({ pressed }) => [styles.profileBtn, pressed && styles.pressed]}
          >
            <AppIcon name="person" size={20} color={colors.textOnAccent} />
          </Pressable>
        </View>
      </View>

      {/* Today's Current Affairs (Featured) */}
      <View style={styles.section}>
        <SectionHeader
          title={t.home.todaysAffairsTitle}
          actionLabel={t.common.viewAll}
          onActionPress={() => router.push('/(tabs)/current-affairs')}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
          decelerationRate="fast"
          snapToInterval={dimensions.featuredCardWidth + spacing.md}
        >
          {featuredArticles.map((article) => {
            const category = newsService.getCategoryById(article.category);
            if (!category) return null;
            return (
              <FeaturedNewsCard
                key={article.id}
                article={article}
                category={category}
                onPress={() =>
                  router.push({ pathname: '/article/[id]', params: { id: article.id } })
                }
              />
            );
          })}
        </ScrollView>
      </View>

      {/* Explore Categories (All 13 Subject Cards) */}
      <View style={styles.section}>
        <SectionHeader title={t.home.exploreCategoriesTitle} />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        >
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              articleCount={countArticlesByCategory(allArticles, category.id)}
              onPress={() =>
                router.push({
                  pathname: '/(tabs)/current-affairs',
                  params: { category: category.id },
                })
              }
            />
          ))}
        </ScrollView>
      </View>

      {/* Recently Added */}
      <View style={styles.section}>
        <SectionHeader
          title={t.home.recentlyAddedTitle}
          actionLabel={t.common.viewAll}
          onActionPress={() => router.push('/(tabs)/current-affairs')}
        />
        <View style={styles.verticalList}>
          {recentArticles.map((article) => {
            const category = newsService.getCategoryById(article.category);
            if (!category) return null;
            return (
              <NewsCard
                key={article.id}
                article={article}
                category={category}
                compact
                onPress={() =>
                  router.push({ pathname: '/article/[id]', params: { id: article.id } })
                }
              />
            );
          })}
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  brandBlock: {
    flex: 1,
    gap: 2,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
  },
  logoDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.accentYellow,
  },
  logoText: {
    letterSpacing: 1.1,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  langPill: {
    height: 36,
    paddingHorizontal: spacing.sm + 2,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  langText: {
    color: colors.accentYellow,
  },
  circleBtn: {
    width: dimensions.iconButtonSize,
    height: dimensions.iconButtonSize,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileBtn: {
    width: dimensions.iconButtonSize,
    height: dimensions.iconButtonSize,
    borderRadius: radius.pill,
    backgroundColor: colors.accentYellow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: {
    gap: spacing.md,
  },
  horizontalList: {
    gap: spacing.md,
    paddingRight: spacing.lg,
  },
  verticalList: {
    gap: spacing.md,
  },
  pressed: {
    opacity: 0.82,
  },
});
