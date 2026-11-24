export function counter<T>(items: Iterable<T>): Map<T, number> {
  const m = new Map<T, number>();
  for (const x of items) m.set(x, (m.get(x) ?? 0) + 1);
  return m;
}

export function mostCommon<T>(items: Iterable<T>, n?: number): [T, number][] {
  const sorted = [...counter(items)].sort((a, b) => b[1] - a[1]);
  return n === undefined ? sorted : sorted.slice(0, Math.max(0, n));
}
