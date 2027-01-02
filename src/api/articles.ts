import { API } from '@api/client';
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
