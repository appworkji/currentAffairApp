import { useAppContext } from '@/context';

export function useBookmarks() {
  const { bookmarkedIds, isBookmarked, toggleBookmark } = useAppContext();
  return { bookmarkedIds, isBookmarked, toggleBookmark };
}
