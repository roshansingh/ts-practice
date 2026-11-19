import { expect, it } from "vitest";
import { numIslands } from "./numIslands";

const g = (...rows: string[]) => rows.map((r) => r.split(""));

it("examples", () => {
  expect(numIslands(g("11110", "11010", "11000", "00000"))).toBe(1);
  expect(numIslands(g("11000", "11000", "00100", "00011"))).toBe(3);
});
it("empty", () => {
  expect(numIslands([])).toBe(0);
  expect(numIslands(g("000"))).toBe(0);
});
it("large single island does not blow the stack", () => {
  const n = 400;
  const grid = Array.from({ length: n }, () => Array.from({ length: n }, () => "1"));
  expect(numIslands(grid)).toBe(1);
});
