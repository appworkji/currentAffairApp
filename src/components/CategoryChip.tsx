import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { colors, radius, spacing } from '@/constants';
import { AppText } from './ui/AppText';

interface CategoryChipProps {
  label: string;
  active: boolean;
  onPress: () => void;
}

export function CategoryChip({ label, active, onPress }: CategoryChipProps) {
  return (
    <Pressable
      onPress={onPress}
      android_ripple={{ color: active ? colors.rippleDark : colors.rippleLight }}
      style={({ pressed }) => [
        styles.chip,
        active ? styles.activeChip : styles.inactiveChip,
        pressed && styles.pressed,
      ]}
    >
      <AppText
        variant="label"
        style={[
          styles.label,
          { color: active ? colors.textOnAccent : colors.textSecondary },
        ]}
      >
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: 36,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  activeChip: {
    backgroundColor: colors.accentYellow,
  },
  inactiveChip: {
    backgroundColor: colors.surface,
  },
  label: {
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.85,
  },
});
