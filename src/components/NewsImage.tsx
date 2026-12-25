import React, { useState } from 'react';
import {
  Image,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { colors } from '@/constants';
import type { NewsImageSource } from '@/types';

const FALLBACK_IMAGE = require('../../assets/images/article-fallback.jpg');

interface NewsImageProps {
  source: NewsImageSource;
  style?: StyleProp<ViewStyle>;
  resizeMode?: 'cover' | 'contain';
}

/**
 * Unified image component supporting local assets and remote URLs
 * with graceful fallback if loading fails.
 */
export function NewsImage({
  source,
  style,
  resizeMode = 'cover',
}: NewsImageProps) {
  const [hasError, setHasError] = useState(false);

  const resolvedSource = hasError
    ? FALLBACK_IMAGE
    : typeof source === 'string'
      ? { uri: source }
      : source;

  return (
    <View style={[styles.container, style]}>
      <Image
        source={resolvedSource}
        resizeMode={resizeMode}
        onError={() => setHasError(true)}
        style={styles.image}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surfaceElevated,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
