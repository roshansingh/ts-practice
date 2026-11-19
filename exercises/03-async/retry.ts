/**
 * Retry with exponential backoff.
 *
 * Call fn(attempt) (attempt starts at 0). On failure, if retries remain, wait
 * baseMs * factor^attemptIndex via opts.sleep (injected so tests are instant),
 * then try again. After `retries` retries (so retries + 1 total calls) throw
 * the LAST error. Default factor = 2, default sleep = real setTimeout.
 *
 * Focus: injecting time (staff-level testability), unknown-typed catch vars.
 */
export interface RetryOptions {
  retries: number;
  baseMs: number;
  factor?: number;
  sleep?: (ms: number) => Promise<void>;
}

export async function retry<T>(fn: (attempt: number) => Promise<T>, opts: RetryOptions): Promise<T> {
  throw new Error("TODO");
}
