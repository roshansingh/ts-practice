/**
 * Python gives you `heapq`. TypeScript gives you nothing.
 * In an interview you'll usually be expected to write this (or be told to
 * assume it exists). Practice writing it from memory — see GUIDE.md.
 *
 * Min-heap by default; pass a comparator for anything else:
 *   new Heap<[number, string]>((a, b) => a[0] - b[0])
 *   new Heap<number>((a, b) => b - a)   // max-heap
 */
export class Heap<T> {
  private a: T[] = [];
  constructor(private readonly cmp: (x: T, y: T) => number = (x, y) => (x as number) - (y as number)) {}

  get size(): number {
    return this.a.length;
  }

  peek(): T | undefined {
    return this.a[0];
  }

  push(v: T): void {
    const a = this.a;
    a.push(v);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.cmp(a[i]!, a[p]!) >= 0) break;
      [a[i], a[p]] = [a[p]!, a[i]!];
      i = p;
    }
  }

  pop(): T | undefined {
    const a = this.a;
    if (a.length === 0) return undefined;
    const top = a[0]!;
    const last = a.pop()!;
    if (a.length > 0) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1;
        const r = l + 1;
        let m = i;
        if (l < a.length && this.cmp(a[l]!, a[m]!) < 0) m = l;
        if (r < a.length && this.cmp(a[r]!, a[m]!) < 0) m = r;
        if (m === i) break;
        [a[i], a[m]] = [a[m]!, a[i]!];
        i = m;
      }
    }
    return top;
  }
}
