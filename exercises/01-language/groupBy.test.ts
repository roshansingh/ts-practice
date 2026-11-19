import { describe, expect, it } from "vitest";
import { groupBy } from "./groupBy";

describe("groupBy", () => {
  it("groups numbers by parity, preserving order", () => {
    const m = groupBy([1, 2, 3, 4, 5], (n) => n % 2);
    expect([...m.entries()]).toEqual([
      [1, [1, 3, 5]],
      [0, [2, 4]],
    ]);
  });

  it("works with string keys that look like integers (Map keeps insertion order)", () => {
    const m = groupBy(["b", "a", "c"], () => "10");
    expect(m.get("10")).toEqual(["b", "a", "c"]);
  });

  it("handles object keys by reference", () => {
    const k1 = { id: 1 };
    const k2 = { id: 1 };
    const m = groupBy([1, 2, 3], (n) => (n === 2 ? k2 : k1));
    expect(m.size).toBe(2);
    expect(m.get(k1)).toEqual([1, 3]);
  });

  it("empty input", () => {
    expect(groupBy([], (x) => x).size).toBe(0);
  });
});
