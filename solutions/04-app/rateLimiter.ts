export class SlidingWindowLimiter {
  private readonly log = new Map<string, number[]>();
  constructor(
    private readonly limit: number,
    private readonly windowMs: number,
    private readonly now: () => number = Date.now,
  ) {}

  allow(key: string): boolean {
    const t = this.now();
    const q = this.log.get(key) ?? [];
    let i = 0;
    while (i < q.length && q[i]! <= t - this.windowMs) i++;
    const live = i ? q.slice(i) : q;
    if (live.length >= this.limit) {
      this.log.set(key, live);
      return false;
    }
    live.push(t);
    this.log.set(key, live);
    return true;
  }
}
