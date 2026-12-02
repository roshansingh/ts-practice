/**
 * Python: collections.defaultdict(list) + loop.
 *
 * Group items by the result of `key`. Preserve insertion order of keys and of
 * items inside each group. Return a Map (NOT a plain object — keys can be any
 * type, and Map keeps order for non-integer keys).
 *
 * Focus: Map API (get/set/has), generics, why `obj[key] ??= []` is risky.
 */
export function groupBy<T, K>(items: readonly T[], key: (item: T) => K): Map<K, T[]> {
  const res: Map<K, T[]> = new Map<K, T[]>();
  for (const item of items) {
    const k = key(item);
    let group = res.get(k);
    if (group === undefined) {
      group = [];
      res.set(k, group);
    }
    group.push(item);
  }
  return res;
}
