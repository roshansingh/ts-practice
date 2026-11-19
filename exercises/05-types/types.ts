/**
 * Type-level exercises. Replace each `never` so that `npm run typecheck:types`
 * passes (it compiles types.check.ts, which asserts your answers).
 * Don't use the built-in versions (Pick, Awaited, ...) — that's the point.
 */

/** Like built-in Pick. */
export type MyPick<T, K extends keyof T> = never;

/** Recursively mark every property readonly. Leave functions and primitives alone. */
export type DeepReadonly<T> = never;

/** Element type of an array/tuple type. ElementOf<string[]> = string */
export type ElementOf<T extends readonly unknown[]> = never;

/** Like built-in Awaited — unwrap nested promises. MyAwaited<Promise<Promise<number>>> = number */
export type MyAwaited<T> = never;

/** Last element of a tuple. Last<[1, 2, 3]> = 3 */
export type Last<T extends unknown[]> = never;

/** 'foo_bar_baz' -> 'fooBarBaz' (template literal types: infer, Lowercase, Capitalize) */
export type CamelCase<S extends string> = never;

/** Keys of T whose value type extends V. KeysOfType<{a: string; b: number; c: string}, string> = 'a' | 'c' */
export type KeysOfType<T, V> = never;
