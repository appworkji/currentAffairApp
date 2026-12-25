import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import {
  AppIcon,
  AppText,
  ScreenContainer,
  SectionHeader,
} from '@/components';
import { APP_CONFIG, colors, radius, shadows, spacing, type Language } from '@/constants';
import { useLanguage } from '@/hooks';

export default function SettingsScreen() {
  const { language, setLanguage, t } = useLanguage();

  const languageOptions: { code: Language; label: string }[] = [
    { code: 'en', label: t.settings.english },
    { code: 'hi', label: t.settings.hindi },
  ];

  return (
    <ScreenContainer edges={['bottom']}>
      {/* Language Section — preserves exact existing EN/HI selection */}
      <View style={styles.section}>
        <SectionHeader title={t.settings.languageSection} />
        <View style={styles.card}>
          <View style={styles.rowHeader}>
            <AppIcon name="language" size={20} color={colors.accentYellow} />
            <AppText variant="h3">{t.settings.languageLabel}</AppText>
          </View>
          <AppText variant="bodySmall" color="textSecondary" style={styles.desc}>
            {t.settings.languageDescription}
          </AppText>
          <View style={styles.langOptions}>
            {languageOptions.map((option) => {
              const selected = language === option.code;
              return (
                <Pressable
                  key={option.code}
                  onPress={() => setLanguage(option.code)}
                  style={({ pressed }) => [
                    styles.langOption,
                    selected && styles.langOptionActive,
                    pressed && styles.pressed,
                  ]}
                >
                  <AppText
                    variant="bodyMedium"
                    color={selected ? 'textOnAccent' : 'textPrimary'}
                  >
                    {option.label}
                  </AppText>
                  {selected ? (
                    <AppIcon name="checkCircle" size={20} color={colors.textOnAccent} />
                  ) : null}
                </Pressable>
              );
            })}
          </View>
        </View>
      </View>

      {/* Preferences Section */}
      <View style={styles.section}>
        <SectionHeader title={t.settings.preferencesSection} />
        <View style={styles.card}>
          <View style={styles.prefRow}>
            <View style={styles.prefIconWrap}>
              <AppIcon name="notifications" size={19} color={colors.accentBlue} />
            </View>
            <View style={styles.prefText}>
              <AppText variant="bodyMedium">{t.settings.notificationsLabel}</AppText>
              <AppText variant="caption" color="textMuted">
                {t.settings.notificationsDescription}
              </AppText>
            </View>
            <View style={styles.soonBadge}>
              <AppText variant="label" color="textSecondary">
                {t.common.comingNext}
              </AppText>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.prefRow}>
            <View style={styles.prefIconWrap}>
              <AppIcon name="download" size={19} color={colors.accentLime} />
            </View>
            <View style={styles.prefText}>
              <AppText variant="bodyMedium">{t.settings.offlineReadingLabel}</AppText>
              <AppText variant="caption" color="textMuted">
                {t.settings.offlineReadingDescription}
              </AppText>
            </View>
            <View style={styles.soonBadge}>
              <AppText variant="label" color="textSecondary">
                {t.common.comingNext}
              </AppText>
            </View>
          </View>
        </View>
      </View>

      {/* About Section */}
      <View style={styles.section}>
        <SectionHeader title={t.settings.aboutSection} />
        <View style={styles.card}>
          <View style={styles.aboutRow}>
            <AppText variant="bodyMedium">{t.settings.versionLabel}</AppText>
            <AppText variant="bodySmall" color="accentYellow">
              {APP_CONFIG.name} v{APP_CONFIG.version}
            </AppText>
          </View>
          <AppText variant="caption" color="textMuted">
            {t.settings.aboutNote}
          </AppText>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: spacing.md,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    gap: spacing.md,
    ...shadows.card,
  },
  rowHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  desc: {
    marginTop: -spacing.xs,
  },
  langOptions: {
    gap: spacing.sm,
  },
  langOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceElevated,
  },
  langOptionActive: {
    backgroundColor: colors.accentYellow,
  },
  prefRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  prefIconWrap: {
    width: 38,
    height: 38,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  prefText: {
    flex: 1,
    gap: 2,
  },
  soonBadge: {
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceMuted,
  },
  divider: {
    height: 1,
    backgroundColor: colors.borderSubtle,
  },
  aboutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pressed: {
    opacity: 0.86,
  },
});
