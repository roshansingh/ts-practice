import { expect, it } from "vitest";
import { searchRotated as f } from "./searchRotated";

it("examples", () => {
  expect(f([4, 5, 6, 7, 0, 1, 2], 0)).toBe(4);
  expect(f([4, 5, 6, 7, 0, 1, 2], 3)).toBe(-1);
  expect(f([1], 0)).toBe(-1);
  expect(f([1], 1)).toBe(0);
  expect(f([3, 1], 1)).toBe(1);
  expect(f([1, 2, 3], 3)).toBe(2);
  expect(f([], 1)).toBe(-1);
});
it("exhaustive over all rotations", () => {
  const base = [1, 3, 5, 7, 9, 11, 13];
  for (let r = 0; r < base.length; r++) {
    const a = [...base.slice(r), ...base.slice(0, r)];
    for (const [i, v] of a.entries()) expect(f(a, v)).toBe(i);
    expect(f(a, 4)).toBe(-1);
  }
});
