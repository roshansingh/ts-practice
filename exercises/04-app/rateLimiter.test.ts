import { expect, it } from "vitest";
import { SlidingWindowLimiter } from "./rateLimiter";

function clock(start = 0) {
  let t = start;
  return { now: () => t, advance: (ms: number) => void (t += ms) };
}

it("allows up to limit then denies", () => {
  const c = clock();
  const l = new SlidingWindowLimiter(3, 1000, c.now);
  expect([l.allow("a"), l.allow("a"), l.allow("a"), l.allow("a")]).toEqual([true, true, true, false]);
});

it("keys are independent", () => {
  const c = clock();
  const l = new SlidingWindowLimiter(1, 1000, c.now);
  expect(l.allow("a")).toBe(true);
  expect(l.allow("b")).toBe(true);
  expect(l.allow("a")).toBe(false);
});

it("window slides: boundary is exclusive", () => {
  const c = clock();
  const l = new SlidingWindowLimiter(2, 1000, c.now);
  expect(l.allow("a")).toBe(true); // t=0
  c.advance(500);
  expect(l.allow("a")).toBe(true); // t=500
  expect(l.allow("a")).toBe(false);
  c.advance(499); // t=999: first request still counts
  expect(l.allow("a")).toBe(false);
  c.advance(1); // t=1000: first request is exactly windowMs old -> expired
  expect(l.allow("a")).toBe(true);
  expect(l.allow("a")).toBe(false);
});

it("denied requests do not consume budget", () => {
  const c = clock();
  const l = new SlidingWindowLimiter(1, 100, c.now);
  expect(l.allow("a")).toBe(true);
  c.advance(50);
  expect(l.allow("a")).toBe(false);
  c.advance(50); // t=100 -> first expired; the denied one at t=50 must not count
  expect(l.allow("a")).toBe(true);
});
