/**
 * Python: functools.lru_cache / functools.cache.
 *
 * Write a typed `memoize` that preserves the wrapped function's parameter and
 * return types. Default cache key: JSON.stringify(args). Allow a custom keyFn.
 * Expose `.cache` (a Map) so tests can inspect/clear it.
 *
 * Focus: generic tuples (`A extends unknown[]`), Parameters<>/ReturnType<>,
 * intersection types for "function with extra property".
 */
export type Memoized<A extends unknown[], R> = ((...args: A) => R) & { cache: Map<string, R> };

export function memoize<A extends unknown[], R>(
  fn: (...args: A) => R,
  keyFn: (...args: A) => string = (...args) => JSON.stringify(args),
): Memoized<A, R> {
  const cache: Map<string, R> = new Map<string, R>();

  function wrapper(...args: A): R {
    const k = keyFn(...args);
    if (cache.has(k)) {
      return cache.get(k) as R;
    }
    const result = fn(...args);
    cache.set(k, result);
    return result;
  }

  wrapper.cache = cache;
  return wrapper;
}
