import type { ArticleInput, ArticleResponse } from '@/types/article';
import { API, request } from '@api/client';

export type ArticleFilter = Record<string, string>;

export function articlesUrl(
  page: number,
  limit: number,
  filter: ArticleFilter = {},
) {
  const offset = (page - 1) * limit;
  const params = new URLSearchParams({
    limit: String(limit),
    offset: String(offset),
    ...filter,
  });
  return `${API}/articles?${params}`;
}

export const articleUrl = (slug: string) =>
  `${API}/articles/${encodeURIComponent(slug)}`;

export const tagsUrl = `${API}/tags`;

export const profileUrl = (username: string) =>
  `${API}/profiles/${encodeURIComponent(username)}`;

export const createArticle = (token: string, article: ArticleInput) =>
  request<ArticleResponse>(
    '/articles',
    { method: 'POST', body: JSON.stringify({ article }) },
    token,
  );

export const deleteArticle = (token: string, slug: string) =>
  request<null>(
    `/articles/${encodeURIComponent(slug)}`,
    { method: 'DELETE' },
    token,
  );

export const updateArticle = (
  token: string,
  slug: string,
  article: ArticleInput,
) =>
  request<ArticleResponse>(
    `/articles/${encodeURIComponent(slug)}`,
    { method: 'PUT', body: JSON.stringify({ article }) },
    token,
  );

export const setFavorite = (token: string, slug: string, favorite: boolean) =>
  request<ArticleResponse>(
    `/articles/${encodeURIComponent(slug)}/favorite`,
    { method: favorite ? 'POST' : 'DELETE' },
    token,
  );
