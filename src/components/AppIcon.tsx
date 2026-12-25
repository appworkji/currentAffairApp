import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import React from 'react';
import type { ColorValue } from 'react-native';

import { colors } from '@/constants';

export type AppIconName =
  | 'home'
  | 'news'
  | 'bookmark'
  | 'bookmarkFilled'
  | 'person'
  | 'settings'
  | 'chevronRight'
  | 'arrowBack'
  | 'language'
  | 'flame'
  | 'checkCircle'
  | 'schedule'
  | 'notifications'
  | 'download'
  | 'info'
  | 'openInNew'
  | 'lightbulb'
  | 'factCheck'
  | 'sparkle'
  | 'flag'
  | 'public'
  | 'gavel'
  | 'policy'
  | 'accountBalance'
  | 'science'
  | 'rocket'
  | 'eco'
  | 'sports'
  | 'award'
  | 'badge'
  | 'assessment'
  | 'groups';

const ICON_MAP: Record<AppIconName, SymbolViewProps['name']> = {
  home: { android: 'home', ios: 'house', web: 'home' },
  news: { android: 'article', ios: 'newspaper', web: 'article' },
  bookmark: { android: 'bookmark_border', ios: 'bookmark', web: 'bookmark_border' },
  bookmarkFilled: { android: 'bookmark', ios: 'bookmark.fill', web: 'bookmark' },
  person: { android: 'person', ios: 'person.circle', web: 'person' },
  settings: { android: 'settings', ios: 'gearshape', web: 'settings' },
  chevronRight: { android: 'chevron_right', ios: 'chevron.right', web: 'chevron_right' },
  arrowBack: { android: 'arrow_back', ios: 'chevron.left', web: 'arrow_back' },
  language: { android: 'translate', ios: 'globe', web: 'translate' },
  flame: { android: 'local_fire_department', ios: 'flame', web: 'local_fire_department' },
  checkCircle: { android: 'check_circle', ios: 'checkmark.circle', web: 'check_circle' },
  schedule: { android: 'schedule', ios: 'clock', web: 'schedule' },
  notifications: { android: 'notifications', ios: 'bell', web: 'notifications' },
  download: { android: 'download', ios: 'arrow.down.circle', web: 'download' },
  info: { android: 'info', ios: 'info.circle', web: 'info' },
  openInNew: { android: 'open_in_new', ios: 'arrow.up.right.square', web: 'open_in_new' },
  lightbulb: { android: 'lightbulb', ios: 'lightbulb', web: 'lightbulb' },
  factCheck: { android: 'fact_check', ios: 'checkmark.seal', web: 'fact_check' },
  sparkle: { android: 'auto_awesome', ios: 'sparkles', web: 'auto_awesome' },
  flag: { android: 'flag', ios: 'flag', web: 'flag' },
  public: { android: 'public', ios: 'globe', web: 'public' },
  gavel: { android: 'gavel', ios: 'building.columns', web: 'gavel' },
  policy: { android: 'policy', ios: 'shield', web: 'policy' },
  accountBalance: { android: 'account_balance', ios: 'banknote', web: 'account_balance' },
  science: { android: 'science', ios: 'atom', web: 'science' },
  rocket: { android: 'rocket_launch', ios: 'airplane', web: 'rocket_launch' },
  eco: { android: 'eco', ios: 'leaf', web: 'eco' },
  sports: { android: 'emoji_events', ios: 'trophy', web: 'emoji_events' },
  award: { android: 'workspace_premium', ios: 'rosette', web: 'workspace_premium' },
  badge: { android: 'badge', ios: 'person.text.rectangle', web: 'badge' },
  assessment: { android: 'assessment', ios: 'chart.bar', web: 'assessment' },
  groups: { android: 'groups', ios: 'person.3', web: 'groups' },
};

interface AppIconProps {
  name: AppIconName;
  size?: number;
  color?: ColorValue;
}

export function AppIcon({ name, size = 22, color = colors.textPrimary }: AppIconProps) {
  return <SymbolView name={ICON_MAP[name]} size={size} tintColor={color} />;
}
