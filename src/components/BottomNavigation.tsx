import type { Tabs } from 'expo-router';
import React from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';

import { colors, radius, shadows, spacing } from '@/constants';
import { useAppContext } from '@/context';
import { AppIcon, type AppIconName } from './AppIcon';
import { AppText } from './ui/AppText';

type BottomTabBarProps = Parameters<
  NonNullable<React.ComponentProps<typeof Tabs>['tabBar']>
>[0];

const VISIBLE_TABS = new Set(['index', 'current-affairs', 'bookmarks']);

const TAB_ICONS: Record<string, { default: AppIconName; active: AppIconName }> = {
  index: { default: 'home', active: 'home' },
  'current-affairs': { default: 'news', active: 'news' },
  bookmarks: { default: 'bookmark', active: 'bookmarkFilled' },
};

/**
 * Custom dark floating bottom navigation bar with active yellow pill indicator.
 * Uses Expo Router SDK 58's BottomTabBarProps (`emitter`, `navigateToTab`, `insets`).
 * Renders only the 3 main tabs and hides nested routes such as `article/[id]`.
 */
export function BottomNavigation({
  state,
  descriptors,
  emitter,
  navigateToTab,
  insets,
}: BottomTabBarProps) {
  const { triggerCurrentAffairsReset } = useAppContext();
  const bottomPadding = Math.max(insets.bottom, Platform.OS === 'android' ? 10 : 12);
  const focusedRouteKey = state.routes[state.index]?.key;

  const visibleRoutes = state.routes.filter((route) => VISIBLE_TABS.has(route.name));

  return (
    <View style={[styles.wrapper, { paddingBottom: bottomPadding }]}>
      <View style={styles.bar}>
        {visibleRoutes.map((route) => {
          const { options } = descriptors[route.key];
          const label =
            typeof options.tabBarLabel === 'string'
              ? options.tabBarLabel
              : options.title ?? route.name;
          const isFocused = focusedRouteKey === route.key;
          const icons = TAB_ICONS[route.name] ?? { default: 'home', active: 'home' };

          const onPress = () => {
            const event = emitter.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (event.defaultPrevented) {
              return;
            }

            if (route.name === 'current-affairs') {
              triggerCurrentAffairsReset();
            }

            if (!isFocused) {
              navigateToTab(route.key);
            }
          };

          return (
            <Pressable
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={label}
              onPress={onPress}
              style={[styles.tabItem, isFocused && styles.tabItemActive]}
            >
              <AppIcon
                name={isFocused ? icons.active : icons.default}
                size={20}
                color={isFocused ? colors.textOnAccent : colors.textMuted}
              />
              <AppText
                variant="label"
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.85}
                style={[
                  styles.tabLabel,
                  {
                    color: isFocused ? colors.textOnAccent : colors.textMuted,
                    fontWeight: isFocused ? '700' : '600',
                  },
                ]}
              >
                {label}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.background,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'stretch',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: radius.xxl,
    padding: spacing.xs,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    ...shadows.floating,
  },
  tabItem: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xs,
    borderRadius: radius.xl,
  },
  tabLabel: {
    textAlign: 'center',
    maxWidth: '100%',
  },
  tabItemActive: {
    backgroundColor: colors.accentYellow,
  },
});
