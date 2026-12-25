import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

import { APP_CONFIG, translations, type Language, type TranslationDictionary } from '@/constants';

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: TranslationDictionary;
  bookmarkedIds: string[];
  isBookmarked: (id: string) => boolean;
  toggleBookmark: (id: string) => void;
  currentAffairsResetToken: number;
  triggerCurrentAffairsReset: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

interface AppProviderProps {
  children: React.ReactNode;
}

/**
 * Lightweight app-wide state for language (EN/HI) and saved bookmarks.
 * Persistence (AsyncStorage / backend sync) can be layered in later.
 */
export function AppProvider({ children }: AppProviderProps) {
  const [language, setLanguage] = useState<Language>(APP_CONFIG.defaultLanguage);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(['news-1', 'news-2']);
  const [currentAffairsResetToken, setCurrentAffairsResetToken] = useState(0);

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === 'en' ? 'hi' : 'en'));
  }, []);

  const isBookmarked = useCallback(
    (id: string) => bookmarkedIds.includes(id),
    [bookmarkedIds]
  );

  const toggleBookmark = useCallback((id: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const triggerCurrentAffairsReset = useCallback(() => {
    setCurrentAffairsResetToken((prev) => prev + 1);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t: translations[language],
      bookmarkedIds,
      isBookmarked,
      toggleBookmark,
      currentAffairsResetToken,
      triggerCurrentAffairsReset,
    }),
    [
      language,
      toggleLanguage,
      bookmarkedIds,
      isBookmarked,
      toggleBookmark,
      currentAffairsResetToken,
      triggerCurrentAffairsReset,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppContext must be used inside AppProvider.');
  }
  return ctx;
}
