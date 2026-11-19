import { describe, expect, it } from "vitest";
import { KVStore } from "./kvStore";

describe("KVStore", () => {
  it("basic ops", () => {
    const s = new KVStore();
    expect(s.get("a")).toBeUndefined();
    s.set("a", "1");
    expect(s.get("a")).toBe("1");
    s.delete("a");
    expect(s.get("a")).toBeUndefined();
    s.delete("missing"); // no throw
  });

  it("count", () => {
    const s = new KVStore();
    s.set("a", "x");
    s.set("b", "x");
    s.set("c", "y");
    expect(s.count("x")).toBe(2);
    s.set("a", "y");
    expect(s.count("x")).toBe(1);
    expect(s.count("y")).toBe(2);
    s.delete("c");
    expect(s.count("y")).toBe(1);
  });

  it("rollback restores sets, overwrites and deletes", () => {
    const s = new KVStore();
    s.set("a", "1");
    s.begin();
    s.set("a", "2");
    s.set("b", "3");
    s.delete("a");
    expect(s.get("a")).toBeUndefined();
    s.rollback();
    expect(s.get("a")).toBe("1");
    expect(s.get("b")).toBeUndefined();
    expect(s.count("1")).toBe(1);
  });

  it("nested transactions", () => {
    const s = new KVStore();
    s.set("a", "1");
    s.begin();
    s.set("a", "2");
    s.begin();
    s.set("a", "3");
    expect(s.get("a")).toBe("3");
    s.rollback();
    expect(s.get("a")).toBe("2");
    s.rollback();
    expect(s.get("a")).toBe("1");
  });

  it("commit makes everything permanent", () => {
    const s = new KVStore();
    s.begin();
    s.set("a", "1");
    s.begin();
    s.set("b", "2");
    s.commit();
    expect(() => s.rollback()).toThrow("NO TRANSACTION");
    expect(s.get("a")).toBe("1");
    expect(s.get("b")).toBe("2");
  });

  it("errors with no transaction", () => {
    const s = new KVStore();
    expect(() => s.commit()).toThrow("NO TRANSACTION");
    expect(() => s.rollback()).toThrow("NO TRANSACTION");
  });

  it("setting the same key twice in one txn still rolls back to original", () => {
    const s = new KVStore();
    s.set("a", "orig");
    s.begin();
    s.set("a", "1");
    s.set("a", "2");
    s.rollback();
    expect(s.get("a")).toBe("orig");
  });
});
