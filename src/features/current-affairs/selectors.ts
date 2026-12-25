import type { CategoryId, NewsArticle } from '@/types';

export type NewsFilterId = CategoryId | 'all';

export function filterArticlesByCategory(
  articles: NewsArticle[],
  category: NewsFilterId
): NewsArticle[] {
  if (category === 'all') {
    return articles;
  }
  return articles.filter((article) => article.category === category);
}

export function getFeaturedArticles(articles: NewsArticle[]): NewsArticle[] {
  return articles.filter((article) => article.isFeatured);
}

export function getRecentArticles(articles: NewsArticle[], limit = 4): NewsArticle[] {
  return [...articles]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit);
}

export function countArticlesByCategory(
  articles: NewsArticle[],
  categoryId: CategoryId
): number {
  return articles.filter((article) => article.category === categoryId).length;
}

export function getAvailableYears(articles: NewsArticle[]): number[] {
  const years = new Set<number>();
  for (const article of articles) {
    const sourceDate = article.eventDate ?? article.date;
    const year = Number(sourceDate.slice(0, 4));
    if (!Number.isNaN(year)) {
      years.add(year);
    }
  }
  return Array.from(years).sort((a, b) => b - a);
}

export function filterHistoricalArticles(
  articles: NewsArticle[],
  options: {
    year: number | 'all';
    month: number | 'all'; // 1-12
    category: NewsFilterId;
  }
): NewsArticle[] {
  return articles.filter((article) => {
    const sourceDate = article.eventDate ?? article.date;
    const [y, m] = sourceDate.split('-').map(Number);

    if (options.year !== 'all' && y !== options.year) return false;
    if (options.month !== 'all' && m !== options.month) return false;
    if (options.category !== 'all' && article.category !== options.category) return false;
    return true;
  });
}
