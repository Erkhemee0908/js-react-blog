import { useEffect, useState } from 'react';

interface Result<T> {
  key: string;
  data: T | null;
  error: string | null;
}

export function useFetch<T>(url: string, token?: string) {
  const key = `${token ?? ''} ${url}`;
  const [result, setResult] = useState<Result<T>>({
    key: '',
    data: null,
    error: null,
  });

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const res = await fetch(url, {
          signal: controller.signal,
          headers: token ? { Authorization: `Token ${token}` } : undefined,
        });
        if (res.status === 429)
          throw new Error('Too many requests. Wait a minute, then reload.');
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        const data: T = await res.json();
        setResult({ key, data, error: null });
      } catch (err) {
        if (controller.signal.aborted) return;
        const message = err instanceof Error ? err.message : 'Unknown error';
        setResult({ key, data: null, error: message });
      }
    }

    load();
    return () => controller.abort();
  }, [url, token, key]);

  const loading = result.key !== key;

  return {
    data: loading ? null : result.data,
    error: loading ? null : result.error,
    loading,
  };
}
