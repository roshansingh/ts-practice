export interface RetryOptions {
  retries: number;
  baseMs: number;
  factor?: number;
  sleep?: (ms: number) => Promise<void>;
}

export async function retry<T>(fn: (attempt: number) => Promise<T>, opts: RetryOptions): Promise<T> {
  const { retries, baseMs, factor = 2, sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms)) } = opts;
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn(attempt);
    } catch (e) {
      if (attempt >= retries) throw e;
      await sleep(baseMs * factor ** attempt);
    }
  }
}
