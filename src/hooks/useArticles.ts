import type { ArticleResponse, ArticlesResponse } from '@/types/article';
import { useFetch } from '@hooks/useFetch';

const API = 'https://realworld.habsida.net/api';

export function useArticles(page: number, limit = 10) {
  const offset = (page - 1) * limit;
  return useFetch<ArticlesResponse>(
    `${API}/articles?limit=${limit}&offset=${offset}`,
  );
}

export function useArticle(slug: string) {
  return useFetch<ArticleResponse>(
    `${API}/articles/${encodeURIComponent(slug)}`,
  );
}

export function useTags() {
  return useFetch<{ tags: string[] }>(`${API}/tags`);
}
