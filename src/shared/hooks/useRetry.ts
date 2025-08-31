// src/shared/hooks/useRetry.ts
import { useCallback, useRef, useState } from "react";
import { retryAsync, RetryOptions } from "@/shared/utils/retryAsync";

export type UseRetryOptions = Omit<RetryOptions, "signal"> & {
  confirmOnError?: boolean; // show window.confirm per error (client only)
};

export function useRetry(defaultOpts: UseRetryOptions = {}) {
  const controllerRef = useRef<AbortController | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);
  const [attempts, setAttempts] = useState(0);

  const cancel = useCallback(() => {
    controllerRef.current?.abort();
    controllerRef.current = null;
    setLoading(false);
  }, []);

  const run = useCallback(
    async <T>(
      fn: (signal?: AbortSignal) => Promise<T>,
      opts?: UseRetryOptions
    ): Promise<T> => {
      const merged = { ...(defaultOpts || {}), ...(opts || {}) };
      controllerRef.current?.abort();
      controllerRef.current = new AbortController();

      setLoading(true);
      setError(null);
      setAttempts(0);

      // prepare wrapper that handles confirm logic between retries (client-only)
      let lastErr: any = null;

      return retryAsync<T>(
        async (signal) => {
          // the fn should accept signal (axios supports signal)
          return fn(signal);
        },
        {
          ...merged,
          signal: controllerRef.current.signal,
          onRetry: (err, attempt) => {
            setAttempts(attempt);
            setError(err);
            merged.onRetry?.(err, attempt);
          },
          shouldRetry: (err) => {
            // if confirmOnError is enabled, ask user; else default behavior
            if (merged.confirmOnError && typeof window !== "undefined") {
              const msg = err?.message ?? "Terjadi kesalahan. Coba lagi?";
              const ok = window.confirm(`${msg}\n\nMau coba lagi?`);
              return ok;
            }
            // otherwise follow shouldRetry from options if provided, default true
            return (
              (defaultOpts.shouldRetry?.(err) ?? true) &&
              !(err?.isFatal === true)
            );
          },
        }
      )
        .then((res) => {
          setLoading(false);
          setError(null);
          return res;
        })
        .catch((err) => {
          setLoading(false);
          setError(err);
          throw err;
        });
    },
    [defaultOpts]
  );

  return { run, loading, error, cancel, attempts };
}
