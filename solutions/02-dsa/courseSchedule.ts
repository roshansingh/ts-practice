import { Deque } from "../../src/lib/deque";

export function findOrder(n: number, prereqs: readonly (readonly [number, number])[]): number[] {
  const adj: number[][] = Array.from({ length: n }, () => []);
  const indeg = new Array<number>(n).fill(0);
  for (const [c, p] of prereqs) {
    adj[p]!.push(c);
    indeg[c]!++;
  }
  const q = new Deque<number>();
  for (let i = 0; i < n; i++) if (indeg[i] === 0) q.pushBack(i);
  const order: number[] = [];
  while (q.size) {
    const u = q.popFront()!;
    order.push(u);
    for (const v of adj[u]!) if (--indeg[v]! === 0) q.pushBack(v);
  }
  return order.length === n ? order : [];
}

export function canFinish(n: number, prereqs: readonly (readonly [number, number])[]): boolean {
  return findOrder(n, prereqs).length === n;
}
