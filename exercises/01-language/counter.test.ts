import { describe, expect, it } from "vitest";
import { counter, mostCommon } from "./counter";

describe("counter", () => {
  it("counts chars of a string (strings are iterable)", () => {
    expect([...counter("banana")]).toEqual([
      ["b", 1],
      ["a", 3],
      ["n", 2],
    ]);
  });
  it("accepts generators", () => {
    function* g() {
      yield 1;
      yield 1;
      yield 2;
    }
    expect(counter(g()).get(1)).toBe(2);
  });
});

describe("mostCommon", () => {
  it("orders by count desc, ties by first seen", () => {
    expect(mostCommon("abbccd")).toEqual([
      ["b", 2],
      ["c", 2],
      ["a", 1],
      ["d", 1],
    ]);
  });
  it("limits to n", () => {
    expect(mostCommon("abbccd", 1)).toEqual([["b", 2]]);
  });
  it("n = 0 returns empty", () => {
    expect(mostCommon("abc", 0)).toEqual([]);
  });
  it("negative n returns empty", () => {
    expect(mostCommon("abc", -1)).toEqual([]);
  });
});
