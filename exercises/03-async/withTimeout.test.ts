import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { withTimeout } from "./withTimeout";

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

it("resolves if fast enough and leaves no timers behind", async () => {
  const p = withTimeout(Promise.resolve(42), 100);
  await expect(p).resolves.toBe(42);
  expect(vi.getTimerCount()).toBe(0);
});

it("propagates rejection and clears timer", async () => {
  const p = withTimeout(Promise.reject(new Error("bad")), 100);
  await expect(p).rejects.toThrow("bad");
  expect(vi.getTimerCount()).toBe(0);
});

it("times out", async () => {
  const never = new Promise<number>(() => {});
  const p = withTimeout(never, 100);
  const assertion = expect(p).rejects.toThrow("timeout after 100ms");
  await vi.advanceTimersByTimeAsync(100);
  await assertion;
});
