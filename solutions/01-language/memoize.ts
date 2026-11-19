export type Memoized<A extends unknown[], R> = ((...args: A) => R) & { cache: Map<string, R> };

export function memoize<A extends unknown[], R>(
  fn: (...args: A) => R,
  keyFn: (...args: A) => string = (...args) => JSON.stringify(args),
): Memoized<A, R> {
  const cache = new Map<string, R>();
  const wrapped = (...args: A): R => {
    const k = keyFn(...args);
    if (cache.has(k)) return cache.get(k) as R;
    const v = fn(...args);
    cache.set(k, v);
    return v;
  };
  return Object.assign(wrapped, { cache });
}
