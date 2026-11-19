import { expect, it } from "vitest";
import { networkDelayTime as f } from "./networkDelay";

it("examples", () => {
  expect(f([[2, 1, 1], [2, 3, 1], [3, 4, 1]], 4, 2)).toBe(2);
  expect(f([[1, 2, 1]], 2, 1)).toBe(1);
  expect(f([[1, 2, 1]], 2, 2)).toBe(-1);
});
it("prefers shorter multi-hop path", () => {
  expect(f([[1, 2, 10], [1, 3, 1], [3, 2, 1]], 3, 1)).toBe(2);
});
it("single node", () => expect(f([], 1, 1)).toBe(0));
