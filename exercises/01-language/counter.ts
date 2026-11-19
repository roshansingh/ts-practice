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
  throw new Error("TODO");
}

export function mostCommon<T>(items: Iterable<T>, n?: number): [T, number][] {
  throw new Error("TODO");
}
