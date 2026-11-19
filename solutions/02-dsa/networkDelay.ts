import { Heap } from "../../src/lib/heap";

export function networkDelayTime(times: readonly (readonly [number, number, number])[], n: number, k: number): number {
  const adj = new Map<number, [number, number][]>();
  for (const [u, v, w] of times) {
    const l = adj.get(u);
    if (l) l.push([v, w]);
    else adj.set(u, [[v, w]]);
  }
  const dist = new Map<number, number>();
  const pq = new Heap<[number, number]>((a, b) => a[0] - b[0]);
  pq.push([0, k]);
  while (pq.size) {
    const [d, u] = pq.pop()!;
    if (dist.has(u)) continue;
    dist.set(u, d);
    for (const [v, w] of adj.get(u) ?? []) if (!dist.has(v)) pq.push([d + w, v]);
  }
  return dist.size === n ? Math.max(...dist.values()) : -1;
}
