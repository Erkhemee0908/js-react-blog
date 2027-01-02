import type { ServerErrors } from '@/types/user';

export const API = 'https://realworld.habsida.net/api';

export class ApiError extends Error {
  status: number;
  errors: ServerErrors;

  constructor(status: number, errors: ServerErrors) {
    super(`Request failed: ${status}`);
    this.status = status;
    this.errors = errors;
  }
}

export async function request<T>(
  path: string,
  options: RequestInit = {},
  token?: string,
): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Token ${token}` }),
    },
  });

  const data = await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(res.status, data?.errors ?? {});
  return data as T;
}
