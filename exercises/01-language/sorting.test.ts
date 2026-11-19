import { describe, expect, it } from "vitest";
import { sortNumbers, sortPeople } from "./sorting";

describe("sortNumbers", () => {
  it("sorts numerically, not lexicographically", () => {
    expect(sortNumbers([10, 9, 1, 100])).toEqual([1, 9, 10, 100]);
  });
  it("handles negatives and duplicates", () => {
    expect(sortNumbers([3, -1, 3, -10, 0])).toEqual([-10, -1, 0, 3, 3]);
  });
  it("does not mutate input", () => {
    const input = [3, 1, 2];
    sortNumbers(input);
    expect(input).toEqual([3, 1, 2]);
  });
});

describe("sortPeople", () => {
  it("age desc then name asc", () => {
    const out = sortPeople([
      { name: "bob", age: 30 },
      { name: "al", age: 40 },
      { name: "cy", age: 30 },
      { name: "ann", age: 30 },
    ]);
    expect(out.map((p) => p.name)).toEqual(["al", "ann", "bob", "cy"]);
  });
  it("does not mutate input", () => {
    const input = [
      { name: "b", age: 1 },
      { name: "a", age: 2 },
    ];
    sortPeople(input);
    expect(input[0]!.name).toBe("b");
  });
});
