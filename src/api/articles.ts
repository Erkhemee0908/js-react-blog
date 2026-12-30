import { API } from '@api/client';

export function articlesUrl(page: number, limit: number) {
  const offset = (page - 1) * limit;
  return `${API}/articles?limit=${limit}&offset=${offset}`;
}

export const articleUrl = (slug: string) =>
  `${API}/articles/${encodeURIComponent(slug)}`;

export const tagsUrl = `${API}/tags`;
