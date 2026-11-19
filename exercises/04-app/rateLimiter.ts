/**
 * Sliding-window-log rate limiter, per key.
 *
 * allow(key): true if this key has made fewer than `limit` allowed requests in
 * the last `windowMs` (window is (now - windowMs, now] — a request exactly
 * windowMs old no longer counts). Denied requests do NOT count.
 * `now` is injected so tests don't need real time.
 *
 * Memory: make sure old timestamps are evicted (and think about what happens
 * with a million distinct keys — mention it in the interview!).
 * Stretch: implement TokenBucket(capacity, refillPerSec, now) with
 * tryRemove(n = 1) and compare the burst behavior.
 */
export class SlidingWindowLimiter {
  constructor(
    private readonly limit: number,
    private readonly windowMs: number,
    private readonly now: () => number = Date.now,
  ) {}

  allow(key: string): boolean {
    throw new Error("TODO");
  }
}
