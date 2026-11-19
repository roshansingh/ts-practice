import { describe, expect, it } from "vitest";
import {
  filterObject,
  flatten,
  invert,
  invertMulti,
  mapToObject,
  mapValues,
  objectToMap,
  sumValues,
  topEntries,
  unflatten,
} from "./objectIteration";

describe("mapValues / filterObject", () => {
  it("mapValues passes key too", () =>
    expect(mapValues({ a: 1, b: 2 }, (v, k) => `${k}${v * 2}`)).toEqual({ a: "a2", b: "b4" }));
  it("filterObject", () => expect(filterObject({ a: 1, b: 2, c: 3 }, (v) => v % 2 === 1)).toEqual({ a: 1, c: 3 }));
  it("filterObject by key", () => expect(filterObject({ a: 1, b: 2 }, (_, k) => k === "b")).toEqual({ b: 2 }));
  it("empty", () => expect(mapValues({}, (v) => v)).toEqual({}));
});

describe("invert", () => {
  it("basic", () => expect(invert({ a: "x", b: "y" })).toEqual({ x: "a", y: "b" }));
  it("last wins", () => expect(invert({ a: "x", b: "x" })).toEqual({ x: "b" }));
  it("invertMulti", () =>
    expect(invertMulti({ a: "x", b: "x", c: "y" })).toEqual({ x: ["a", "b"], y: ["c"] }));
});

describe("sumValues / topEntries", () => {
  it("sum", () => {
    expect(sumValues({ a: 1, b: 2, c: 3 })).toBe(6);
    expect(sumValues({})).toBe(0);
  });
  it("topEntries sorts by value desc then key asc", () =>
    expect(topEntries({ b: 2, a: 2, c: 5, d: 1 }, 3)).toEqual([["c", 5], ["a", 2], ["b", 2]]));
  it("n larger than size / zero", () => {
    expect(topEntries({ a: 1 }, 5)).toEqual([["a", 1]]);
    expect(topEntries({ a: 1 }, 0)).toEqual([]);
  });
});

describe("flatten / unflatten", () => {
  it("flattens nested objects", () =>
    expect(flatten({ a: { b: 1, c: { d: 2 } }, e: 3 })).toEqual({ "a.b": 1, "a.c.d": 2, e: 3 }));
  it("arrays, null, dates are leaves", () => {
    const d = new Date(0);
    expect(flatten({ a: [1, 2], b: null, c: d })).toEqual({ a: [1, 2], b: null, c: d });
  });
  it("empty nested object produces nothing", () => expect(flatten({ a: {}, b: 1 })).toEqual({ b: 1 }));
  it("unflatten", () =>
    expect(unflatten({ "a.b": 1, "a.c.d": 2, e: 3 })).toEqual({ a: { b: 1, c: { d: 2 } }, e: 3 }));
  it("round trips", () => {
    const o = { x: { y: { z: 1 }, w: "s" }, q: [1] };
    expect(unflatten(flatten(o))).toEqual(o);
  });
});

describe("Map <-> object", () => {
  it("mapToObject", () => expect(mapToObject(new Map([["a", 1], ["b", 2]]))).toEqual({ a: 1, b: 2 }));
  it("objectToMap preserves order", () => expect([...objectToMap({ b: 1, a: 2 })]).toEqual([["b", 1], ["a", 2]]));
});
