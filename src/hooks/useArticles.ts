import type { ArticleResponse, ArticlesResponse } from '@/types/article';
import { articlesUrl, articleUrl, tagsUrl } from '@api/articles';
import { useFetch } from '@hooks/useFetch';

export function useArticles(page: number, limit = 10) {
  return useFetch<ArticlesResponse>(articlesUrl(page, limit));
}

export function useArticle(slug: string) {
  return useFetch<ArticleResponse>(articleUrl(slug));
}

export function useTags() {
  return useFetch<{ tags: string[] }>(tagsUrl);
}
