import type { NewsArticle } from '@/types';

export function getBookmarkedArticles(
  articles: NewsArticle[],
  bookmarkedIds: string[]
): NewsArticle[] {
  const idSet = new Set(bookmarkedIds);
  return articles.filter((article) => idSet.has(article.id));
}
