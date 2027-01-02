import {
  articlesUrl,
  articleUrl,
  tagsUrl,
  type ArticleFilter,
} from '@/api/articles';
import type { ArticleResponse, ArticlesResponse } from '@/types/article';

import { useFetch } from '@hooks/useFetch';

export function useArticles(page: number, limit = 10, filter?: ArticleFilter) {
  return useFetch<ArticlesResponse>(articlesUrl(page, limit, filter));
}

export function useArticle(slug: string) {
  return useFetch<ArticleResponse>(articleUrl(slug));
}

export function useTags() {
  return useFetch<{ tags: string[] }>(tagsUrl);
}
