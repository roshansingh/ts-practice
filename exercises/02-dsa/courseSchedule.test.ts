import { describe, expect, it } from "vitest";
import { canFinish, findOrder } from "./courseSchedule";

describe("canFinish", () => {
  it("no cycle", () => expect(canFinish(2, [[1, 0]])).toBe(true));
  it("cycle", () => expect(canFinish(2, [[1, 0], [0, 1]])).toBe(false));
  it("self loop", () => expect(canFinish(1, [[0, 0]])).toBe(false));
  it("no edges", () => expect(canFinish(3, [])).toBe(true));
});

describe("findOrder", () => {
  it("valid topological order", () => {
    const pre: [number, number][] = [[1, 0], [2, 0], [3, 1], [3, 2]];
    const order = findOrder(4, pre);
    expect(order.length).toBe(4);
    expect(new Set(order).size).toBe(4);
    for (const [c, p] of pre) expect(order.indexOf(p)).toBeLessThan(order.indexOf(c));
  });
  it("cycle -> []", () => expect(findOrder(2, [[1, 0], [0, 1]])).toEqual([]));
  it("n=1", () => expect(findOrder(1, [])).toEqual([0]));
});
