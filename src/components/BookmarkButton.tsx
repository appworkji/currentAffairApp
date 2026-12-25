import React from 'react';
import { Pressable, StyleSheet, type ViewStyle } from 'react-native';

import { colors, radius } from '@/constants';
import { useBookmarks, useLanguage } from '@/hooks';
import { AppIcon } from './AppIcon';

interface BookmarkButtonProps {
  articleId: string;
  size?: number;
  variant?: 'dark' | 'light' | 'overlay';
  style?: ViewStyle;
}

export function BookmarkButton({
  articleId,
  size = 18,
  variant = 'dark',
  style,
}: BookmarkButtonProps) {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const { t } = useLanguage();
  const saved = isBookmarked(articleId);

  const iconColor =
    variant === 'light'
      ? colors.textOnAccent
      : saved
        ? colors.accentYellow
        : colors.textPrimary;

  return (
    <Pressable
      onPress={() => toggleBookmark(articleId)}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={saved ? t.common.saved : t.common.save}
      android_ripple={{
        color: variant === 'light' ? colors.rippleDark : colors.rippleLight,
        borderless: true,
      }}
      style={({ pressed }) => [
        styles.button,
        variant === 'dark' && styles.darkBg,
        variant === 'light' && styles.lightBg,
        variant === 'overlay' && styles.overlayBg,
        pressed && styles.pressed,
        style,
      ]}
    >
      <AppIcon
        name={saved ? 'bookmarkFilled' : 'bookmark'}
        size={size}
        color={iconColor}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  darkBg: {
    backgroundColor: colors.surfaceElevated,
  },
  lightBg: {
    backgroundColor: colors.textOnAccent,
  },
  overlayBg: {
    backgroundColor: colors.overlayChip,
  },
  pressed: {
    opacity: 0.8,
  },
});
