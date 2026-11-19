import { expect, it } from "vitest";
import { coinChange as f } from "./coinChange";

it("examples", () => {
  expect(f([1, 2, 5], 11)).toBe(3);
  expect(f([2], 3)).toBe(-1);
  expect(f([1], 0)).toBe(0);
  expect(f([186, 419, 83, 408], 6249)).toBe(20);
  expect(f([1, 3, 4], 6)).toBe(2);
});
