import {
  articlesUrl,
  articleUrl,
  tagsUrl,
  type ArticleFilter,
} from '@/api/articles';
import type { ArticleResponse, ArticlesResponse } from '@/types/article';

import { useAuth } from '@/hooks/useAuth';
import { useFetch } from '@hooks/useFetch';

export function useArticles(page: number, limit = 10, filter?: ArticleFilter) {
  const { user } = useAuth();
  return useFetch<ArticlesResponse>(
    articlesUrl(page, limit, filter),
    user?.token,
  );
}

export function useArticle(slug: string) {
  const { user } = useAuth();
  return useFetch<ArticleResponse>(articleUrl(slug), user?.token);
}

export function useTags() {
  return useFetch<{ tags: string[] }>(tagsUrl);
}
