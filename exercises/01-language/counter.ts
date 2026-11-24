/**
 * Python: collections.Counter and Counter.most_common(n).
 *
 * counter(): count occurrences of each item (any Iterable, e.g. a string,
 *            a Set, a generator).
 * mostCommon(): top-n entries by count descending. Ties keep first-seen order
 *            (same as Python). n omitted => all entries.
 *
 * Focus: Iterable<T> vs T[], Map iteration, Array#sort is stable (ES2019+).
 */
export function counter<T>(items: Iterable<T>): Map<T, number> {
  const counterMap = new Map<T, number>();

  for (const item of items) {
    let value = counterMap.get(item) ?? 0;
    value += 1;

    counterMap.set(item, value);
  }
  return counterMap;
}

export function mostCommon<T>(items: Iterable<T>, n?: number): [T, number][] {
  const counterMap = counter(items);

  const sorted = [...counterMap].sort((a, b) => b[1] - a[1]);

  return sorted.slice(0, n === undefined ? undefined : Math.max(0, n));
}
