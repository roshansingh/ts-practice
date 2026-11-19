import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { debounce } from "./debounce";

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

it("calls once with latest args after quiet period", () => {
  const fn = vi.fn();
  const d = debounce(fn, 100);
  d(1);
  vi.advanceTimersByTime(50);
  d(2);
  vi.advanceTimersByTime(99);
  expect(fn).not.toHaveBeenCalled();
  vi.advanceTimersByTime(1);
  expect(fn).toHaveBeenCalledTimes(1);
  expect(fn).toHaveBeenCalledWith(2);
});

it("can fire again later", () => {
  const fn = vi.fn();
  const d = debounce(fn, 10);
  d("a");
  vi.advanceTimersByTime(10);
  d("b");
  vi.advanceTimersByTime(10);
  expect(fn.mock.calls).toEqual([["a"], ["b"]]);
});

it("cancel drops pending call", () => {
  const fn = vi.fn();
  const d = debounce(fn, 10);
  d();
  d.cancel();
  vi.advanceTimersByTime(100);
  expect(fn).not.toHaveBeenCalled();
});
