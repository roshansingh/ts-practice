import { expect, it } from "vitest";
import { LRUCache } from "./lruCache";

it("classic scenario", () => {
  const c = new LRUCache<number, number>(2);
  c.put(1, 1);
  c.put(2, 2);
  expect(c.get(1)).toBe(1);
  c.put(3, 3); // evicts 2
  expect(c.get(2)).toBeUndefined();
  c.put(4, 4); // evicts 1
  expect(c.get(1)).toBeUndefined();
  expect(c.get(3)).toBe(3);
  expect(c.get(4)).toBe(4);
  expect(c.size).toBe(2);
});
it("update refreshes recency and value", () => {
  const c = new LRUCache<string, number>(2);
  c.put("a", 1);
  c.put("b", 2);
  c.put("a", 10); // a is now MRU
  c.put("c", 3); // evicts b
  expect(c.get("b")).toBeUndefined();
  expect(c.get("a")).toBe(10);
});
it("stores falsy values", () => {
  const c = new LRUCache<string, number>(1);
  c.put("a", 0);
  expect(c.get("a")).toBe(0);
});
it("capacity 1", () => {
  const c = new LRUCache<number, number>(1);
  c.put(1, 1);
  c.put(2, 2);
  expect(c.get(1)).toBeUndefined();
  expect(c.get(2)).toBe(2);
});
