export class LRUCache<K, V> {
  private readonly m = new Map<K, V>();
  constructor(private readonly capacity: number) {}

  get(key: K): V | undefined {
    if (!this.m.has(key)) return undefined;
    const v = this.m.get(key) as V;
    this.m.delete(key);
    this.m.set(key, v);
    return v;
  }

  put(key: K, value: V): void {
    this.m.delete(key);
    this.m.set(key, value);
    if (this.m.size > this.capacity) this.m.delete(this.m.keys().next().value as K);
  }

  get size(): number {
    return this.m.size;
  }
}
