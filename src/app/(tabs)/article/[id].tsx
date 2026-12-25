import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  AppIcon,
  AppText,
  BookmarkButton,
  EmptyState,
  NewsImage,
} from '@/components';
import {
  accentSurfaceMap,
  colors,
  dimensions,
  radius,
  shadows,
  spacing,
} from '@/constants';
import { useLanguage } from '@/hooks';
import { newsService } from '@/services';
import { formatShortDate } from '@/utils';

export default function ArticleDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { language, t } = useLanguage();
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView> | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [id]);

  const article = id ? newsService.getArticleById(id) : undefined;
  const category = article ? newsService.getCategoryById(article.category) : undefined;

  if (!article || !category) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.topBar}>
          <Pressable
            onPress={() => router.back()}
            style={styles.navCircle}
            accessibilityRole="button"
          >
            <AppIcon name="arrowBack" size={20} color={colors.textPrimary} />
          </Pressable>
        </View>
        <EmptyState
          icon="news"
          title={t.articleDetail.notFoundTitle}
          description={t.articleDetail.notFoundDescription}
        />
      </SafeAreaView>
    );
  }

  const palette = accentSurfaceMap[category.accent];

  const handleOpenSource = async () => {
    try {
      const supported = await Linking.canOpenURL(article.sourceUrl);
      if (supported) {
        await Linking.openURL(article.sourceUrl);
      }
    } catch {
      // Gracefully ignore invalid external URLs during offline preview
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {/* Custom Top Bar */}
      <View style={styles.topBar}>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [styles.navCircle, pressed && styles.pressed]}
          accessibilityRole="button"
        >
          <AppIcon name="arrowBack" size={20} color={colors.textPrimary} />
        </Pressable>

        <View style={[styles.headerCategoryPill, { backgroundColor: palette.soft }]}>
          <AppText variant="label" numberOfLines={1} style={{ color: palette.bg }}>
            {category.shortName[language]}
          </AppText>
        </View>

        <BookmarkButton articleId={article.id} size={18} variant="dark" />
      </View>

      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* 1. Headline */}
        <AppText variant="display" style={styles.headline}>
          {article.title[language]}
        </AppText>

        {/* 3. Publication metadata */}
        <View style={styles.metaRow}>
          <AppText variant="caption" color="textSecondary">
            {article.source}
          </AppText>
          <AppText variant="caption" color="textMuted">
            · {formatShortDate(article.date, language)}
          </AppText>
          {article.eventDate ? (
            <AppText variant="caption" color="accentYellow">
              · {t.articleDetail.eventDateLabel}: {formatShortDate(article.eventDate, language)}
            </AppText>
          ) : null}
          <AppText variant="caption" color="textMuted">
            · {article.readTimeMinutes} {t.common.minRead}
          </AppText>
        </View>

        {/* 2. Large Hero Image */}
        <NewsImage source={article.image} style={styles.heroImage} />

        {/* 4. Short Overview */}
        <View style={styles.surfaceCard}>
          <AppText variant="label" color="accentYellow" style={styles.cardEyebrow}>
            {t.articleDetail.overviewTitle.toUpperCase()}
          </AppText>
          <AppText variant="bodyMedium">{article.shortSummary[language]}</AppText>
        </View>

        {/* 5. Detailed Explanation */}
        <View style={styles.block}>
          <AppText variant="h2">{t.articleDetail.detailedTitle}</AppText>
          <View style={styles.paragraphList}>
            {article.detailedExplanation[language].map((para, idx) => (
              <AppText key={idx} variant="body" color="textSecondary">
                {para}
              </AppText>
            ))}
          </View>
        </View>

        {/* 6. Important Facts to Remember (accent yellow card) */}
        <View style={[styles.accentCard, { backgroundColor: colors.accentYellow }]}>
          <View style={styles.accentHeader}>
            <View style={styles.accentIconCircle}>
              <AppIcon name="factCheck" size={18} color={colors.accentYellow} />
            </View>
            <AppText variant="h3" color="textOnAccent" style={styles.accentTitle}>
              {t.articleDetail.factsTitle}
            </AppText>
          </View>
          <View style={styles.factList}>
            {article.importantFacts[language].map((fact, idx) => (
              <View key={idx} style={styles.factRow}>
                <View style={styles.factBullet} />
                <AppText variant="bodySmall" style={styles.factText}>
                  {fact}
                </AppText>
              </View>
            ))}
          </View>
        </View>

        {/* 7. Why This News Matters (accent lime card) */}
        <View style={[styles.accentCard, { backgroundColor: colors.accentLime }]}>
          <View style={styles.accentHeader}>
            <View style={styles.accentIconCircle}>
              <AppIcon name="lightbulb" size={18} color={colors.accentLime} />
            </View>
            <AppText variant="h3" color="textOnAccent" style={styles.accentTitle}>
              {t.articleDetail.whyItMattersTitle}
            </AppText>
          </View>
          <AppText variant="body" style={styles.factText}>
            {article.whyItMatters[language]}
          </AppText>
        </View>

        {/* 8. Original Source / Reference Link */}
        <View style={styles.surfaceCard}>
          <AppText variant="label" color="textMuted">
            {t.articleDetail.originalSourceTitle.toUpperCase()}
          </AppText>
          <AppText variant="bodyMedium" style={styles.sourceName}>
            {article.source}
          </AppText>
          <Pressable
            onPress={handleOpenSource}
            android_ripple={{ color: colors.rippleLight }}
            style={({ pressed }) => [styles.sourceBtn, pressed && styles.pressed]}
          >
            <AppText variant="button" color="textPrimary">
              {t.articleDetail.openSourceButton}
            </AppText>
            <AppIcon name="openInNew" size={18} color={colors.accentYellow} />
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  navCircle: {
    width: dimensions.iconButtonSize,
    height: dimensions.iconButtonSize,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCategoryPill: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 1,
    borderRadius: radius.pill,
    flexShrink: 1,
    marginHorizontal: spacing.sm,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xxxl,
    gap: spacing.xl,
  },
  headline: {
    lineHeight: 36,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: -spacing.md,
  },
  heroImage: {
    width: '100%',
    height: dimensions.articleHeroHeight,
    borderRadius: radius.xl,
    ...shadows.card,
  },
  surfaceCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    gap: spacing.sm,
    ...shadows.card,
  },
  cardEyebrow: {
    letterSpacing: 0.8,
  },
  block: {
    gap: spacing.md,
  },
  paragraphList: {
    gap: spacing.md,
  },
  accentCard: {
    borderRadius: radius.xl,
    padding: spacing.lg,
    gap: spacing.md,
    ...shadows.card,
  },
  accentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  accentIconCircle: {
    width: 34,
    height: 34,
    borderRadius: radius.pill,
    backgroundColor: colors.textOnAccent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  accentTitle: {
    flex: 1,
    fontWeight: '700',
  },
  factList: {
    gap: spacing.sm,
  },
  factRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  factBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.textOnAccent,
    marginTop: 7,
  },
  factText: {
    flex: 1,
    color: colors.textOnAccent,
    fontWeight: '500',
  },
  sourceName: {
    marginTop: 2,
  },
  sourceBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceElevated,
    overflow: 'hidden',
  },
  pressed: {
    opacity: 0.82,
  },
});
