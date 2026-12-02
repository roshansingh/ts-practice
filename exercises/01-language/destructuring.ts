/**
 * Destructuring / spread drills. Use destructuring syntax in your solutions
 * wherever it fits — the goal is to make `{ a, b: { c = 1 }, ...rest }` and
 * `[x, ...tail]` automatic.
 */

/**
 * Options with defaults, via destructuring defaults IN THE PARAMETER LIST.
 * Defaults apply only to `undefined` — so retries: 0 must stay 0.
 * Defaults: retries 3, timeoutMs 1000, verbose false. Calling with no args works.
 */
export interface Options {
  retries: number;
  timeoutMs: number;
  verbose: boolean;
}
export function configure({ retries = 3, timeoutMs = 1000, verbose = false }: Partial<Options> = {}): Options {
  return { retries, timeoutMs, verbose };
}

/**
 * Nested destructuring with optional parents:
 *   formatUser({ name: "Ana", address: { city: "Paris" } }) -> "Ana (Paris)"
 *   missing address OR missing city -> "Ana (unknown)"
 */
export interface UserLite {
  name: string;
  address?: { city?: string };
}
export function formatUser({ name, address: { city = "unknown" } = {} }: UserLite): string {
  return `${name} (${city})`
}

/** Array rest: first element (undefined if empty) and the remaining elements. */
export function firstAndRest<T>(arr: readonly T[]): { first: T | undefined; rest: T[] } {
  const [first, ...rest] = arr;
  return {first, rest}
}

/**
 * Split "key=value" on the FIRST "=" only: "a=b=c" -> ["a", "b=c"].
 * Throw if there is no "=". Hint: `const [k, ...rest] = s.split("=")`.
 */
export function parseKeyValue(s: string): [string, string] {
  const [k = '', ...rest] = s.split("=");
  if (rest.length === 0) {
    throw new Error("no = found")
  }
  return [k, rest.join('=')];
}

/**
 * Rename + rest: return a copy of `user` where `id` is renamed to `userId`
 * and everything else is kept as-is. Use `{ id: userId, ...rest }`.
 */
export function renameId<T extends { id: number }>(user: T): Omit<T, "id"> & { userId: number } {
  const {id: userId, ...rest} = user;
  return {userId, ...rest};
}

/** Swap two array positions in a NEW array using destructuring assignment [a[i], a[j]] = [a[j], a[i]]. */
export function swapAt<T>(arr: readonly T[], i: number, j: number): T[] {
  const out = [...arr];                       // new mutable copy; arr is never touched
  [out[i], out[j]] = [out[j]!, out[i]!];      // swap via destructuring assignment
  return out;
}

/**
 * Immutable updates with spread. NEVER mutate the input. Untouched branches
 * must keep reference equality (result.prefs === user.prefs) — that's what
 * makes React/Redux-style change detection cheap.
 */
export interface User {
  name: string;
  age: number;
  address: { city: string; zip: string };
  prefs: { theme: string };
  tags: string[];
}
export function birthday(user: User): User {
  return {...user, age: user.age+1}
}
export function moveTo(user: User, city: string): User {
  return {...user, address: {...user.address, city}};
}
export function removeTag(user: User, tag: string): User {
  return { ...user, tags: user.tags.filter((t) => t !== tag) };
}
