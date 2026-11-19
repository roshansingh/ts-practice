import { expect, it } from "vitest";
import { maxSlidingWindow as f } from "./maxSlidingWindow";

it("examples", () => {
  expect(f([1, 3, -1, -3, 5, 3, 6, 7], 3)).toEqual([3, 3, 5, 5, 6, 7]);
  expect(f([1], 1)).toEqual([1]);
  expect(f([9, 8, 7], 1)).toEqual([9, 8, 7]);
  expect(f([1, 2, 3], 3)).toEqual([3]);
});
it("is O(n)", () => {
  const nums = Array.from({ length: 300_000 }, (_, i) => (i * 7919) % 10007);
  const t = Date.now();
  expect(f(nums, 1000).length).toBe(nums.length - 999);
  expect(Date.now() - t).toBeLessThan(1500);
});
