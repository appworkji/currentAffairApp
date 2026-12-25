import { router } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import {
  AppIcon,
  AppText,
  ScreenContainer,
  SectionHeader,
} from '@/components';
import { colors, radius, shadows, spacing } from '@/constants';
import { useBookmarks, useLanguage } from '@/hooks';
import { newsService } from '@/services';

export default function ProfileScreen() {
  const { t } = useLanguage();
  const { bookmarkedIds } = useBookmarks();
  const profile = newsService.getUserProfile();

  const stats = [
    {
      label: t.profile.articlesRead,
      value: String(profile.articlesRead),
      bg: colors.accentYellow,
    },
    {
      label: t.profile.savedArticles,
      value: String(bookmarkedIds.length),
      bg: colors.accentLime,
    },
    {
      label: t.profile.readingStreak,
      value: `${profile.streakDays} ${t.profile.days}`,
      bg: colors.accentCoral,
    },
    {
      label: t.profile.categoriesExplored,
      value: String(profile.categoriesExplored),
      bg: colors.accentBlue,
    },
  ];

  return (
    <ScreenContainer edges={['bottom']}>
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <AppIcon name="person" size={32} color={colors.textOnAccent} />
        </View>
        <View style={styles.profileInfo}>
          <AppText variant="h1">{profile.name}</AppText>
          <AppText variant="bodySmall" color="textSecondary">
            {t.profile.subtitle}
          </AppText>
          <View style={styles.pill}>
            <AppText variant="label" color="accentYellow">
              {t.profile.preparingSince}: {profile.readingSince}
            </AppText>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <SectionHeader title={t.profile.statsTitle} />
        <View style={styles.grid}>
          {stats.map((stat) => (
            <View key={stat.label} style={[styles.statCard, { backgroundColor: stat.bg }]}>
              <AppText variant="display" color="textOnAccent">
                {stat.value}
              </AppText>
              <AppText variant="caption" style={styles.statLabel}>
                {stat.label}
              </AppText>
            </View>
          ))}
        </View>
      </View>

      <Pressable
        onPress={() => router.push('/settings')}
        android_ripple={{ color: colors.rippleLight }}
        style={({ pressed }) => [styles.settingsBtn, pressed && styles.pressed]}
      >
        <AppIcon name="settings" size={20} color={colors.accentYellow} />
        <AppText variant="button" style={styles.settingsBtnText}>
          {t.profile.openSettings}
        </AppText>
        <AppIcon name="chevronRight" size={20} color={colors.textMuted} />
      </Pressable>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    ...shadows.card,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: radius.pill,
    backgroundColor: colors.accentYellow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    flex: 1,
    gap: spacing.xs,
  },
  pill: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 3,
    borderRadius: radius.pill,
    backgroundColor: colors.accentYellowSoft,
    marginTop: spacing.xxs,
  },
  section: {
    gap: spacing.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  statCard: {
    width: '47.5%',
    borderRadius: radius.xl,
    padding: spacing.lg,
    gap: spacing.xs,
    ...shadows.card,
  },
  statLabel: {
    color: colors.textOnAccent,
    fontWeight: '600',
  },
  settingsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    overflow: 'hidden',
  },
  settingsBtnText: {
    flex: 1,
  },
  pressed: {
    opacity: 0.85,
  },
});
