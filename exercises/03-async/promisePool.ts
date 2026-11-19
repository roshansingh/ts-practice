/**
 * Python: asyncio.Semaphore + gather, or concurrent.futures with max_workers.
 *
 * Run `tasks` with at most `limit` in flight at once. Resolve with results IN
 * INPUT ORDER. If any task rejects, reject with that error (don't need to
 * cancel in-flight tasks, but don't START new ones after a failure).
 *
 * Gotchas: `tasks.map(t => t())` starts everything at once. `forEach(async ...)`
 * doesn't await. Use N worker loops sharing an index.
 */
export async function promisePool<T>(tasks: readonly (() => Promise<T>)[], limit: number): Promise<T[]> {
  throw new Error("TODO");
}
