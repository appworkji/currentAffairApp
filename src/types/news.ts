import type { ImageSourcePropType } from 'react-native';

import type { AccentTone, Language } from '@/constants';

export type LocalizedText = Record<Language, string>;
export type LocalizedList = Record<Language, string[]>;

export type CategoryId =
  | 'national'
  | 'international'
  | 'politics'
  | 'schemes'
  | 'economy'
  | 'science'
  | 'space-defence'
  | 'environment'
  | 'sports'
  | 'awards'
  | 'appointments'
  | 'reports'
  | 'summits';

export interface NewsCategory {
  id: CategoryId;
  name: LocalizedText;
  shortName: LocalizedText;
  icon: CategoryIconKey;
  accent: AccentTone;
  coverImage: ImageSourcePropType;
}

export type CategoryIconKey =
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

/**
 * Supports either a bundled local image asset or a remote URL string
 * so future API responses can plug in seamlessly.
 */
export type NewsImageSource = ImageSourcePropType | string;

export interface NewsArticle {
  id: string;
  title: LocalizedText;
  category: CategoryId;
  image: NewsImageSource;
  date: string; // ISO YYYY-MM-DD (publication date)
  eventDate?: string; // ISO YYYY-MM-DD (event date for historical affairs)
  source: string;
  sourceUrl: string;
  readTimeMinutes: number;
  isFeatured: boolean;
  shortSummary: LocalizedText;
  detailedExplanation: LocalizedList;
  importantFacts: LocalizedList;
  whyItMatters: LocalizedText;
}

export interface UserProfile {
  name: string;
  readingSince: string;
  articlesRead: number;
  streakDays: number;
  categoriesExplored: number;
}
