// src/shared/utils/retryAsync.ts
export type RetryOptions = {
  retries?: number; // max attempts (default 3)
  initialDelayMs?: number; // wait before first retry (default 500)
  factor?: number; // exponential backoff factor (default 2)
  jitter?: boolean; // add small random jitter
  onRetry?: (err: Error, attempt: number) => void;
  shouldRetry?: (err: Error) => boolean; // decide whether to retry
  signal?: AbortSignal; // optional abort signal (for axios fetch)
};

function sleep(ms: number, signal?: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    if (signal?.aborted)
      return reject(new DOMException("Aborted", "AbortError"));
    const t = setTimeout(() => resolve(), ms);
    const onAbort = () => {
      clearTimeout(t);
      reject(new DOMException("Aborted", "AbortError"));
    };
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

export async function retryAsync<T>(
  fn: (signal?: AbortSignal) => Promise<T>,
  opts: RetryOptions = {}
): Promise<T> {
  const {
    retries = 3,
    initialDelayMs = 500,
    factor = 2,
    jitter = true,
    onRetry,
    shouldRetry = () => true,
    signal,
  } = opts;

  let attempt = 0;
  let lastErr: any = null;

  while (attempt < retries) {
    if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
    try {
      return await fn(signal);
    } catch (err) {
      lastErr = err;
      attempt += 1;
      onRetry?.(err, attempt);
      if (attempt >= retries || !shouldRetry(err)) break;

      // compute delay with exponential backoff + optional jitter
      let delay = initialDelayMs * Math.pow(factor, attempt - 1);
      if (jitter) delay = Math.round(delay * (0.75 + Math.random() * 0.5));
      await sleep(delay, signal);
    }
  }
  throw lastErr;
}
