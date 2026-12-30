import type {
  ServerErrors,
  SignInData,
  SignUpData,
  UpdateUserData,
  User,
} from '@/types/user';
import { API } from './client';

export class ApiError extends Error {
  status: number;
  errors: ServerErrors;

  constructor(status: number, errors: ServerErrors) {
    super(`Request failed: ${status}`);
    this.status = status;
    this.errors = errors;
  }
}

async function request(
  path: string,
  options: RequestInit = {},
  token?: string,
) {
  const res = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Token ${token}` }),
    },
  });

  const data = await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(res.status, data?.errors ?? {});
  return (data as { user: User }).user;
}

export const registerUser = (user: SignUpData) =>
  request('/users', { method: 'POST', body: JSON.stringify({ user }) });

export const loginUser = (user: SignInData) =>
  request('/users/login', { method: 'POST', body: JSON.stringify({ user }) });

export const getCurrentUser = (token: string, signal?: AbortSignal) =>
  request('/user', { signal }, token);

export const putUser = (token: string, user: UpdateUserData) =>
  request('/user', { method: 'PUT', body: JSON.stringify({ user }) }, token);
