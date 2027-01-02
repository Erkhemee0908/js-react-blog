import type {
  SignInData,
  SignUpData,
  UpdateUserData,
  User,
} from '@/types/user';
import { request } from './client';

async function userRequest(
  path: string,
  options?: RequestInit,
  token?: string,
) {
  const data = await request<{ user: User }>(path, options, token);
  return data.user;
}

export const registerUser = (user: SignUpData) =>
  userRequest('/users', { method: 'POST', body: JSON.stringify({ user }) });

export const loginUser = (user: SignInData) =>
  userRequest('/users/login', {
    method: 'POST',
    body: JSON.stringify({ user }),
  });

export const getCurrentUser = (token: string, signal?: AbortSignal) =>
  userRequest('/user', { signal }, token);

export const putUser = (token: string, user: UpdateUserData) =>
  userRequest(
    '/user',
    { method: 'PUT', body: JSON.stringify({ user }) },
    token,
  );
