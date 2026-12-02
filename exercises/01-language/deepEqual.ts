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
  for (const curType of ["string", "boolean", "undefined"]) {
    if (typeof a === curType && typeof b === curType) {
      return a === b
    }
  }

  if (typeof a === "number" && typeof b === "number") {
    if (Number.isNaN(a) && Number.isNaN(b)) {
      return true;
    }
    return a === b;
  }
  
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length === b.length) {
      for (let i=0; i <a.length; i++) {
        if (!deepEqual(a[i], b[i])) {
          return false;
        }
      }
      return true;
    }
    return false;
  }

  if (typeof a === "object" && typeof b === "object") {
    
    if (a === null || b === null) {
      return a === b;            // null only equals null
    }

    if (a.constructor !== b.constructor) {
      return false;
    }

    if (Array.isArray(a) || Array.isArray(b)) {
      return false; // should have been caught already
    }

    if (a instanceof Date && b instanceof Date) {
      return a.getTime() === b.getTime()
    }

    if (a instanceof Map && b instanceof Map) {
      if (a.size !== b.size) {
        return false
      }

      for (const [key, value] of a) {                       // Map
        if (!b.has(key) || !deepEqual(value, b.get(key))) {
          return false;
        }
      }
      return true;
    }

    if (a instanceof Set && b instanceof Set) {
      if (a.size !== b.size) {
        return false
      }

      for (const key of a) {
        if (!b.has(key)) {
          return false;
        }
      }
    }

    const objA = a as Record<string, unknown>;
    const objB = b as Record<string, unknown>;
    const keysA = Object.keys(objA);
    if (keysA.length !== Object.keys(objB).length) {
      return false;
    }
    for (const key of keysA) {
      if (!Object.hasOwn(objB, key) || !deepEqual(objA[key], objB[key])) {
        return false;
      }
    }
    return true;
  }
  
  return false;
}
