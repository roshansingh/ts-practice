/**
 * Python: asyncio.wait_for(coro, timeout).
 *
 * Race `p` against a timer. If the timer wins reject with
 * new Error(`timeout after ${ms}ms`). ALWAYS clear the timer when p settles
 * (a dangling timer keeps a Node process alive and leaks in servers).
 */
export function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  throw new Error("TODO");
}
