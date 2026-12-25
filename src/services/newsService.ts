import { CATEGORIES, MOCK_HISTORICAL_NEWS, MOCK_NEWS, MOCK_USER_PROFILE } from '@/data';
import type { CategoryId, NewsArticle, NewsCategory, UserProfile } from '@/types';

/**
 * Local mock service layer.
 * When live news APIs are integrated later, swap these implementations
 * without rewriting UI screens.
 */
export const newsService = {
  getCategories(): NewsCategory[] {
    return CATEGORIES;
  },

  getCategoryById(id: CategoryId): NewsCategory | undefined {
    return CATEGORIES.find((category) => category.id === id);
  },

  getArticles(): NewsArticle[] {
    return MOCK_NEWS;
  },

  getHistoricalArticles(): NewsArticle[] {
    return MOCK_HISTORICAL_NEWS;
  },

  getArticleById(id: string): NewsArticle | undefined {
    return (
      MOCK_NEWS.find((article) => article.id === id) ??
      MOCK_HISTORICAL_NEWS.find((article) => article.id === id)
    );
  },

  getUserProfile(): UserProfile {
    return MOCK_USER_PROFILE;
  },
};
