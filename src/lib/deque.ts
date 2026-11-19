/**
 * Python gives you `collections.deque`. In JS, `array.shift()` is O(n), which
 * silently turns BFS into O(n^2). This is a minimal amortized O(1) queue/deque
 * (no pushFront — add it as an exercise with a circular buffer).
 */
export class Deque<T> {
  private a: T[] = [];
  private head = 0;

  get size(): number {
    return this.a.length - this.head;
  }

  pushBack(v: T): void {
    this.a.push(v);
  }

  popBack(): T | undefined {
    if (this.size === 0) return undefined;
    return this.a.pop();
  }

  popFront(): T | undefined {
    if (this.size === 0) return undefined;
    const v = this.a[this.head];
    this.head++;
    if (this.head > 32 && this.head * 2 > this.a.length) {
      this.a = this.a.slice(this.head);
      this.head = 0;
    }
    return v;
  }

  peekFront(): T | undefined {
    return this.size === 0 ? undefined : this.a[this.head];
  }

  peekBack(): T | undefined {
    return this.size === 0 ? undefined : this.a[this.a.length - 1];
  }
}
