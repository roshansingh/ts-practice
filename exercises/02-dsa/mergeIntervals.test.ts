import { expect, it } from "vitest";
import { mergeIntervals } from "./mergeIntervals";

it("merges overlapping", () =>
  expect(mergeIntervals([[1, 3], [2, 6], [8, 10], [15, 18]])).toEqual([[1, 6], [8, 10], [15, 18]]));
it("touching", () => expect(mergeIntervals([[1, 4], [4, 5]])).toEqual([[1, 5]]));
it("unsorted + contained", () => expect(mergeIntervals([[5, 6], [1, 10], [2, 3]])).toEqual([[1, 10]]));
it("empty", () => expect(mergeIntervals([])).toEqual([]));
it("does not mutate", () => {
  const input: [number, number][] = [[3, 4], [1, 2]];
  mergeIntervals(input);
  expect(input).toEqual([[3, 4], [1, 2]]);
});
