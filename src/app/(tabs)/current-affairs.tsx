import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import {
  AppText,
  CategoryChip,
  EmptyState,
  NewsCard,
  ScreenContainer,
} from '@/components';
import { colors, radius, spacing } from '@/constants';
import { useAppContext } from '@/context';
import {
  filterArticlesByCategory,
  filterHistoricalArticles,
  getAvailableYears,
  type NewsFilterId,
} from '@/features';
import { useLanguage } from '@/hooks';
import { newsService } from '@/services';
import type { CategoryId } from '@/types';

type AffairsMode = 'today' | 'historical';

const MONTHS = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  hi: ['जन', 'फर', 'मार्च', 'अप्रै', 'मई', 'जून', 'जुल', 'अग', 'सित', 'अक्टू', 'नव', 'दिस'],
};

const VALID_CATEGORY_IDS = new Set<string>([
  'national',
  'international',
  'politics',
  'schemes',
  'economy',
  'science',
  'space-defence',
  'environment',
  'sports',
  'awards',
  'appointments',
  'reports',
  'summits',
]);

export default function CurrentAffairsScreen() {
  const { t, language } = useLanguage();
  const { currentAffairsResetToken } = useAppContext();
  const params = useLocalSearchParams<{ category?: string }>();

  const verticalScrollRef = useRef<React.ComponentRef<typeof ScrollView> | null>(null);
  const filterScrollRef = useRef<React.ComponentRef<typeof ScrollView> | null>(null);
  const lastHandledResetRef = useRef(0);

  const [mode, setMode] = useState<AffairsMode>('today');
  const [selectedYear, setSelectedYear] = useState<number | 'all'>('all');
  const [selectedMonth, setSelectedMonth] = useState<number | 'all'>('all');
  const [historicalCategory, setHistoricalCategory] = useState<NewsFilterId>('all');

  const selectedCategory: NewsFilterId =
    params.category && VALID_CATEGORY_IDS.has(params.category)
      ? (params.category as CategoryId)
      : 'all';

  // Reset to main listing (Today's Affairs + All filter + scroll to top) when the Current Affairs tab is tapped.
  useEffect(() => {
    if (currentAffairsResetToken === lastHandledResetRef.current) {
      return;
    }
    lastHandledResetRef.current = currentAffairsResetToken;

    setMode('today');
    if (params.category) {
      router.setParams({ category: undefined });
    }
    verticalScrollRef.current?.scrollTo({ y: 0, animated: true });
    filterScrollRef.current?.scrollTo({ x: 0, animated: true });
  }, [currentAffairsResetToken, params.category]);

  // Also scroll to top and show Today's Affairs when navigating here with a new category filter (e.g. from Home).
  useEffect(() => {
    if (params.category && VALID_CATEGORY_IDS.has(params.category)) {
      setMode('today');
      verticalScrollRef.current?.scrollTo({ y: 0, animated: false });
    }
  }, [params.category]);

  const handleSelectCategory = (next: NewsFilterId) => {
    router.setParams({ category: next === 'all' ? undefined : next });
  };

  const categories = useMemo(() => newsService.getCategories(), []);
  const latestArticles = useMemo(
    () => [...newsService.getArticles()].sort((a, b) => b.date.localeCompare(a.date)),
    []
  );
  const filteredArticles = useMemo(
    () => filterArticlesByCategory(latestArticles, selectedCategory),
    [latestArticles, selectedCategory]
  );

  const historicalArticles = useMemo(
    () =>
      [...newsService.getHistoricalArticles()].sort((a, b) =>
        (b.eventDate ?? b.date).localeCompare(a.eventDate ?? a.date)
      ),
    []
  );
  const availableYears = useMemo(
    () => getAvailableYears(historicalArticles),
    [historicalArticles]
  );
  const filteredHistoricalArticles = useMemo(
    () =>
      filterHistoricalArticles(historicalArticles, {
        year: selectedYear,
        month: selectedMonth,
        category: historicalCategory,
      }),
    [historicalArticles, selectedYear, selectedMonth, historicalCategory]
  );

  const activeArticles = mode === 'today' ? filteredArticles : filteredHistoricalArticles;

  return (
    <ScreenContainer scrollRef={verticalScrollRef}>
      <View style={styles.header}>
        <AppText variant="display">{t.currentAffairs.title}</AppText>
        <AppText variant="bodySmall" color="textSecondary">
          {t.currentAffairs.subtitle}
        </AppText>
      </View>

      {/* Segmented selector: Today's Affairs / Historical Affairs */}
      <View style={styles.segmentedControl} accessibilityRole="tablist">
        <Pressable
          onPress={() => setMode('today')}
          accessibilityRole="tab"
          accessibilityState={{ selected: mode === 'today' }}
          style={[
            styles.segmentButton,
            mode === 'today' && styles.segmentButtonActive,
          ]}
        >
          <AppText
            variant="label"
            numberOfLines={2}
            style={[
              styles.segmentLabel,
              { color: mode === 'today' ? colors.textOnAccent : colors.textSecondary },
            ]}
          >
            {t.currentAffairs.todaysTab}
          </AppText>
        </Pressable>

        <Pressable
          onPress={() => setMode('historical')}
          accessibilityRole="tab"
          accessibilityState={{ selected: mode === 'historical' }}
          style={[
            styles.segmentButton,
            mode === 'historical' && styles.segmentButtonActive,
          ]}
        >
          <AppText
            variant="label"
            numberOfLines={2}
            style={[
              styles.segmentLabel,
              {
                color:
                  mode === 'historical' ? colors.textOnAccent : colors.textSecondary,
              },
            ]}
          >
            {t.currentAffairs.historicalTab}
          </AppText>
        </Pressable>
      </View>

      {mode === 'today' ? (
        <ScrollView
          ref={filterScrollRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          <CategoryChip
            label={t.common.all}
            active={selectedCategory === 'all'}
            onPress={() => handleSelectCategory('all')}
          />
          {categories.map((cat) => (
            <CategoryChip
              key={cat.id}
              label={cat.shortName[language]}
              active={selectedCategory === cat.id}
              onPress={() => handleSelectCategory(cat.id)}
            />
          ))}
        </ScrollView>
      ) : (
        <View style={styles.historicalFilters}>
          <View style={styles.filterGroup}>
            <AppText variant="label" color="textMuted">
              {t.currentAffairs.yearLabel}
            </AppText>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filterRow}
            >
              <CategoryChip
                label={t.common.all}
                active={selectedYear === 'all'}
                onPress={() => setSelectedYear('all')}
              />
              {availableYears.map((year) => (
                <CategoryChip
                  key={year}
                  label={String(year)}
                  active={selectedYear === year}
                  onPress={() => setSelectedYear(year)}
                />
              ))}
            </ScrollView>
          </View>

          <View style={styles.filterGroup}>
            <AppText variant="label" color="textMuted">
              {t.currentAffairs.monthLabel}
            </AppText>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filterRow}
            >
              <CategoryChip
                label={t.common.all}
                active={selectedMonth === 'all'}
                onPress={() => setSelectedMonth('all')}
              />
              {MONTHS[language].map((monthLabel, index) => {
                const monthNumber = index + 1;
                return (
                  <CategoryChip
                    key={monthNumber}
                    label={monthLabel}
                    active={selectedMonth === monthNumber}
                    onPress={() => setSelectedMonth(monthNumber)}
                  />
                );
              })}
            </ScrollView>
          </View>

          <View style={styles.filterGroup}>
            <AppText variant="label" color="textMuted">
              {t.currentAffairs.categoryLabel}
            </AppText>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filterRow}
            >
              <CategoryChip
                label={t.common.all}
                active={historicalCategory === 'all'}
                onPress={() => setHistoricalCategory('all')}
              />
              {categories.map((cat) => (
                <CategoryChip
                  key={cat.id}
                  label={cat.shortName[language]}
                  active={historicalCategory === cat.id}
                  onPress={() => setHistoricalCategory(cat.id)}
                />
              ))}
            </ScrollView>
          </View>
        </View>
      )}

      {activeArticles.length > 0 ? (
        <View style={styles.list}>
          {activeArticles.map((article) => {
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
          icon="news"
          title={
            mode === 'today'
              ? t.currentAffairs.emptyTitle
              : t.currentAffairs.historicalEmptyTitle
          }
          description={
            mode === 'today'
              ? t.currentAffairs.emptyDescription
              : t.currentAffairs.historicalEmptyDescription
          }
        />
      )}

      <AppText variant="caption" color="textMuted" style={styles.note}>
        {t.common.previewNote}
      </AppText>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: spacing.xs,
  },
  segmentedControl: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    padding: spacing.xs,
    gap: spacing.xs,
  },
  segmentButton: {
    flex: 1,
    minHeight: 40,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs + 2,
  },
  segmentButtonActive: {
    backgroundColor: colors.accentYellow,
  },
  segmentLabel: {
    fontWeight: '700',
    textAlign: 'center',
  },
  historicalFilters: {
    gap: spacing.md,
  },
  filterGroup: {
    gap: spacing.xs + 2,
  },
  filterRow: {
    gap: spacing.sm,
    paddingRight: spacing.lg,
  },
  list: {
    gap: spacing.md,
  },
  note: {
    textAlign: 'center',
    marginTop: spacing.xs,
  },
});
