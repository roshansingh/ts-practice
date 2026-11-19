import { describe, expect, it, vi } from "vitest";
import { memoize } from "./memoize";

describe("memoize", () => {
  it("caches by args", () => {
    const spy = vi.fn((a: number, b: number) => a + b);
    const f = memoize(spy);
    expect(f(1, 2)).toBe(3);
    expect(f(1, 2)).toBe(3);
    expect(f(2, 1)).toBe(3);
    expect(spy).toHaveBeenCalledTimes(2);
  });

  it("caches falsy / undefined results (don't use `if (cache.get(k))`)", () => {
    const spy = vi.fn((_: number) => 0);
    const f = memoize(spy);
    f(1);
    f(1);
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it("supports custom keyFn", () => {
    const spy = vi.fn((o: { id: number; noise: number }) => o.id * 2);
    const f = memoize(spy, (o) => String(o.id));
    f({ id: 1, noise: 1 });
    f({ id: 1, noise: 2 });
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it("exposes cache", () => {
    const f = memoize((n: number) => n * 2);
    f(2);
    expect(f.cache.size).toBe(1);
    f.cache.clear();
    expect(f.cache.size).toBe(0);
  });

  it("is usable for recursion (fib)", () => {
    const fib: (n: number) => number = memoize((n: number): number => (n < 2 ? n : fib(n - 1) + fib(n - 2)));
    expect(fib(50)).toBe(12586269025);
  });
});
