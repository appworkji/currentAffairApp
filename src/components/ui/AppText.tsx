import React from 'react';
import { Text, type TextProps } from 'react-native';

import { colors, typography, type ColorToken, type TypographyVariant } from '@/constants';

interface AppTextProps extends TextProps {
  variant?: TypographyVariant;
  color?: ColorToken;
}

export function AppText({
  variant = 'body',
  color = 'textPrimary',
  style,
  ...rest
}: AppTextProps) {
  return (
    <Text
      style={[typography[variant], { color: colors[color] }, style]}
      {...rest}
    />
  );
}
