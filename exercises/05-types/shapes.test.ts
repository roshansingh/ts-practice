import { describe, expect, it } from "vitest";
import { area, assertNever } from "./shapes";

describe("shapes", () => {
  it("area", () => {
    expect(area({ kind: "circle", radius: 1 })).toBeCloseTo(Math.PI);
    expect(area({ kind: "square", side: 3 })).toBe(9);
    expect(area({ kind: "rect", width: 2, height: 5 })).toBe(10);
  });
  it("assertNever throws at runtime for bad data", () => {
    expect(() => area({ kind: "hex" } as never)).toThrow();
    expect(() => assertNever("x" as never)).toThrow();
  });
});
