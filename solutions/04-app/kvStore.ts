export class KVStore {
  private data = new Map<string, string>();
  private counts = new Map<string, number>();
  private undo: Map<string, string | undefined>[] = [];

  private raw(key: string, value: string | undefined): void {
    const old = this.data.get(key);
    if (old !== undefined) {
      const c = (this.counts.get(old) ?? 0) - 1;
      if (c <= 0) this.counts.delete(old);
      else this.counts.set(old, c);
    }
    if (value === undefined) this.data.delete(key);
    else {
      this.data.set(key, value);
      this.counts.set(value, (this.counts.get(value) ?? 0) + 1);
    }
  }

  private record(key: string): void {
    const top = this.undo[this.undo.length - 1];
    if (top && !top.has(key)) top.set(key, this.data.get(key));
  }

  set(key: string, value: string): void {
    this.record(key);
    this.raw(key, value);
  }
  get(key: string): string | undefined {
    return this.data.get(key);
  }
  delete(key: string): void {
    this.record(key);
    this.raw(key, undefined);
  }
  count(value: string): number {
    return this.counts.get(value) ?? 0;
  }
  begin(): void {
    this.undo.push(new Map());
  }
  rollback(): void {
    const top = this.undo.pop();
    if (!top) throw new Error("NO TRANSACTION");
    for (const [k, prev] of top) this.raw(k, prev);
  }
  commit(): void {
    if (this.undo.length === 0) throw new Error("NO TRANSACTION");
    this.undo = [];
  }
}
