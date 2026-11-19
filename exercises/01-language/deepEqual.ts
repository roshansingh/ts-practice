/**
 * Python: `a == b` does deep structural equality for you. JS `===` does not.
 *
 * Implement deepEqual(a, b) supporting:
 *   - primitives (NaN equals NaN here; use Object.is semantics but +0 equals -0 is NOT required)
 *   - arrays (order matters)
 *   - plain objects (key order does NOT matter; own enumerable keys only)
 *   - Date (by time value)
 *   - Map and Set (Set: same size and every element of a is `has` in b —
 *     primitives only is fine; Map: same keys, deepEqual values)
 *   - different "kinds" are never equal (e.g. [] vs {}, null vs undefined)
 *
 * Focus: `unknown` narrowing, typeof / Array.isArray / instanceof, Object.keys.
 */
export function deepEqual(a: unknown, b: unknown): boolean {
  throw new Error("TODO");
}
