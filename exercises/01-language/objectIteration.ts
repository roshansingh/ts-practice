/**
 * Object iteration drills. Reach for Object.entries / keys / values /
 * fromEntries — avoid `for...in` (string keys, inherited props, TS7053).
 * Pair with the Python you know:  {k: f(v) for k, v in d.items()}  ->
 *   Object.fromEntries(Object.entries(d).map(([k, v]) => [k, f(v)]))
 */

/** {a: 1, b: 2} -> {a: 2, b: 4} with fn(value, key). */
export function mapValues<T, U>(obj: Record<string, T>, fn: (value: T, key: string) => U): Record<string, U> {
  return Object.fromEntries(Object.entries(obj).map(([key, val]) => [key, fn(val, key)]));
}

/** Keep only entries where pred(value, key) is true. */
export function filterObject<T>(obj: Record<string, T>, pred: (value: T, key: string) => boolean): Record<string, T> {
  const res: Record<string, T> = {};
  for (const [key, val] of Object.entries(obj)) {
    if (pred(val, key)) {
      res[key] = val;
    }
  }
  return res;
}

/** {a: "x", b: "y"} -> {x: "a", y: "b"}. On duplicate values the LAST key wins. */
export function invert(obj: Record<string, string>): Record<string, string> {
  const res: Record<string, string> = {};
  for (const [key, val] of Object.entries(obj)) {  
    res[val] = key;
  }
  return res;
}

/** Like invert but keep every key: {a: "x", b: "x", c: "y"} -> {x: ["a", "b"], y: ["c"]} (keys in input order). */
export function invertMulti(obj: Record<string, string>): Record<string, string[]> {
  const res: Record<string, string[]> = {};
  for (const [key, val] of Object.entries(obj)) {  
    if (!res[val]) {
      res[val] = []
    }
    res[val].push(key);
  }
  return res;
}

/** Sum of all values. Empty => 0. */
export function sumValues(obj: Record<string, number>): number {
  let sum = 0;
  for (const val of Object.values(obj)) {
    sum += val;
  }
  return sum;
}

/** Top n [key, value] pairs by value descending; ties broken by key ascending. */
export function topEntries(obj: Record<string, number>, n: number): [string, number][] {
  return Object.entries(obj)
    .sort(([ka, va], [kb, vb]) => vb - va || (ka < kb ? -1 : ka > kb ? 1 : 0))
    .slice(0, Math.max(0, n));
}

/**
 * Flatten nested PLAIN objects into dotted keys:
 *   {a: {b: 1, c: {d: 2}}, e: 3} -> {"a.b": 1, "a.c.d": 2, e: 3}
 * Arrays, null, Dates etc. are leaves (not recursed into). Empty nested objects
 * produce no keys. Recursion + Object.entries + typeof/Array.isArray narrowing.
 */
function isPlainObject(v: unknown): v is Record<string, unknown> {
  if (typeof v !== "object" || v === null) {
    return false;
  }
  const proto = Object.getPrototypeOf(v);
  return proto === Object.prototype || proto === null;
}

export function flatten(obj: Record<string, unknown>, prefix = ""): Record<string, unknown> {
  const res: Record<string, unknown> = {};
  for (const [key, val] of Object.entries(obj)) {
    const path = prefix === "" ? key : `${prefix}.${key}`;
    if (isPlainObject(val)) {
      Object.assign(res, flatten(val, path));   // recurse, then merge the results in
    } else {
      res[path] = val;                           // leaf: store it under the full path
    }
  }
  return res;
}

/** Inverse of flatten: {"a.b": 1, "a.c": 2} -> {a: {b: 1, c: 2}}. Hint: walk the split path, creating objects. */
export function unflatten(flat: Record<string, unknown>): Record<string, unknown> {
  throw new Error("TODO");
}

/** Convert between Map and plain object (string keys). Map iteration order is preserved. */
export function mapToObject<V>(m: ReadonlyMap<string, V>): Record<string, V> {
  throw new Error("TODO");
}
export function objectToMap<V>(obj: Record<string, V>): Map<string, V> {
  throw new Error("TODO");
}
