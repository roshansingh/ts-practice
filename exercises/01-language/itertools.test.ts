import { describe, expect, it } from "vitest";
import { chunk, enumerate, pairwise, range, zip } from "./itertools";

describe("zip", () => {
  it("stops at shorter", () => {
    expect(zip([1, 2, 3], ["a", "b"])).toEqual([
      [1, "a"],
      [2, "b"],
    ]);
  });
});

describe("enumerate", () => {
  it("yields [i, item]", () => {
    expect([...enumerate("ab")]).toEqual([
      [0, "a"],
      [1, "b"],
    ]);
  });
  it("supports start", () => {
    expect([...enumerate(["x"], 5)]).toEqual([[5, "x"]]);
  });
  it("is lazy (works on infinite input)", () => {
    function* nat() {
      let i = 0;
      while (true) yield i++;
    }
    const it = enumerate(nat());
    expect(it.next().value).toEqual([0, 0]);
    expect(it.next().value).toEqual([1, 1]);
  });
});

describe("range", () => {
  it("stop only", () => expect([...range(3)]).toEqual([0, 1, 2]));
  it("start/stop", () => expect([...range(2, 5)]).toEqual([2, 3, 4]));
  it("step", () => expect([...range(0, 10, 3)]).toEqual([0, 3, 6, 9]));
  it("negative step", () => expect([...range(5, 0, -2)]).toEqual([5, 3, 1]));
  it("empty", () => expect([...range(5, 0)]).toEqual([]));
  it("step 0 throws", () => expect(() => [...range(0, 5, 0)]).toThrow());
});

describe("chunk", () => {
  it("splits", () => expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]));
  it("empty", () => expect(chunk([], 3)).toEqual([]));
  it("bad size throws", () => expect(() => chunk([1], 0)).toThrow());
});

describe("pairwise", () => {
  it("pairs", () =>
    expect(pairwise([1, 2, 3])).toEqual([
      [1, 2],
      [2, 3],
    ]));
  it("short input", () => expect(pairwise([1])).toEqual([]));
});
