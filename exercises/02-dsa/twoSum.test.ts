import { expect, it } from "vitest";
import { twoSum } from "./twoSum";

it("finds a pair", () => {
  const nums = [2, 7, 11, 15];
  const r = twoSum(nums, 9)!;
  expect(r).not.toBeNull();
  expect(r[0]).toBeLessThan(r[1]);
  expect(nums[r[0]]! + nums[r[1]]!).toBe(9);
});
it("duplicates", () => expect(twoSum([3, 3], 6)).toEqual([0, 1]));
it("does not reuse same element", () => expect(twoSum([3, 2, 4], 6)).toEqual([1, 2]));
it("none", () => expect(twoSum([1, 2], 10)).toBeNull());
it("is fast on large input", () => {
  const nums = Array.from({ length: 200_000 }, (_, i) => i * 2);
  const t = Date.now();
  expect(twoSum(nums, 1)).toBeNull();
  expect(Date.now() - t).toBeLessThan(1000);
});
