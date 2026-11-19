import { describe, expect, it } from "vitest";
import {
  birthday,
  configure,
  firstAndRest,
  formatUser,
  moveTo,
  parseKeyValue,
  removeTag,
  renameId,
  swapAt,
  type User,
} from "./destructuring";

describe("configure", () => {
  it("defaults", () => expect(configure()).toEqual({ retries: 3, timeoutMs: 1000, verbose: false }));
  it("keeps falsy overrides (0 / false)", () =>
    expect(configure({ retries: 0, verbose: false, timeoutMs: 5 })).toEqual({ retries: 0, timeoutMs: 5, verbose: false }));
  it("partial", () => expect(configure({ verbose: true })).toEqual({ retries: 3, timeoutMs: 1000, verbose: true }));
});

describe("formatUser", () => {
  it("full", () => expect(formatUser({ name: "Ana", address: { city: "Paris" } })).toBe("Ana (Paris)"));
  it("no address", () => expect(formatUser({ name: "Ana" })).toBe("Ana (unknown)"));
  it("no city", () => expect(formatUser({ name: "Ana", address: {} })).toBe("Ana (unknown)"));
});

describe("firstAndRest", () => {
  it("normal", () => expect(firstAndRest([1, 2, 3])).toEqual({ first: 1, rest: [2, 3] }));
  it("single", () => expect(firstAndRest([1])).toEqual({ first: 1, rest: [] }));
  it("empty", () => expect(firstAndRest([])).toEqual({ first: undefined, rest: [] }));
});

describe("parseKeyValue", () => {
  it("simple", () => expect(parseKeyValue("a=b")).toEqual(["a", "b"]));
  it("only first =", () => expect(parseKeyValue("a=b=c")).toEqual(["a", "b=c"]));
  it("empty value", () => expect(parseKeyValue("a=")).toEqual(["a", ""]));
  it("throws without =", () => expect(() => parseKeyValue("abc")).toThrow());
});

describe("renameId", () => {
  it("renames and keeps the rest", () =>
    expect(renameId({ id: 7, name: "x", n: 1 })).toEqual({ userId: 7, name: "x", n: 1 }));
  it("does not leave id behind", () => expect("id" in renameId({ id: 1 })).toBe(false));
});

describe("swapAt", () => {
  it("swaps in a copy", () => {
    const a = [1, 2, 3];
    expect(swapAt(a, 0, 2)).toEqual([3, 2, 1]);
    expect(a).toEqual([1, 2, 3]);
  });
});

describe("immutable updates", () => {
  const base = (): User => ({
    name: "Ana",
    age: 30,
    address: { city: "Paris", zip: "75001" },
    prefs: { theme: "dark" },
    tags: ["a", "b"],
  });

  it("birthday", () => {
    const u = base();
    const r = birthday(u);
    expect(r.age).toBe(31);
    expect(u.age).toBe(30);
    expect(r.address).toBe(u.address);
    expect(r.prefs).toBe(u.prefs);
    expect(r.tags).toBe(u.tags);
  });

  it("moveTo changes only city and only the address branch", () => {
    const u = base();
    const r = moveTo(u, "Rome");
    expect(r.address).toEqual({ city: "Rome", zip: "75001" });
    expect(u.address.city).toBe("Paris");
    expect(r.address).not.toBe(u.address);
    expect(r.prefs).toBe(u.prefs);
  });

  it("removeTag", () => {
    const u = base();
    const r = removeTag(u, "a");
    expect(r.tags).toEqual(["b"]);
    expect(u.tags).toEqual(["a", "b"]);
    expect(r.address).toBe(u.address);
  });
});
