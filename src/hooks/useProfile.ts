import type { ProfileResponse } from '@/types/article';
import { profileUrl } from '@api/articles';
import { useFetch } from '@hooks/useFetch';

export function useProfile(username: string) {
  return useFetch<ProfileResponse>(profileUrl(username));
}
