import { useEffect, useState } from 'react';

interface Result<T> {
  url: string;
  data: T | null;
  error: string | null;
}

export function useFetch<T>(url: string) {
  const [result, setResult] = useState<Result<T>>({
    url: '',
    data: null,
    error: null,
  });

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const res = await fetch(url, { signal: controller.signal });
        if (res.status === 429)
          throw new Error('Too many requests. Wait a minute, then reload.');
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        const data: T = await res.json();
        setResult({ url, data, error: null });
      } catch (err) {
        if (controller.signal.aborted) return;
        const message = err instanceof Error ? err.message : 'Unknown error';
        setResult({ url, data: null, error: message });
      }
    }

    load();
    return () => controller.abort();
  }, [url]);

  const loading = result.url !== url;

  return {
    data: loading ? null : result.data,
    error: loading ? null : result.error,
    loading,
  };
}
