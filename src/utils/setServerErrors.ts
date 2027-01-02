import { ApiError } from '@/api/client';
import type { FieldValues, Path, UseFormSetError } from 'react-hook-form';

export function setServerErrors<T extends FieldValues>(
  err: unknown,
  setError: UseFormSetError<T>,
  fields: readonly Path<T>[],
  fallback: string,
) {
  const serverErrors = err instanceof ApiError ? err.errors : {};
  let shown = false;

  for (const field of fields) {
    const message = serverErrors[field];
    if (!message) continue;
    setError(field, { message: `${field} ${[message].flat().join(', ')}` });
    shown = true;
  }

  if (!shown) setError('root', { message: fallback });
}
