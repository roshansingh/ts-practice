export type MyPick<T, K extends keyof T> = { [P in K]: T[P] };
export type DeepReadonly<T> = T extends (...args: never[]) => unknown
  ? T
  : T extends object
    ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
    : T;
export type ElementOf<T extends readonly unknown[]> = T[number];
export type MyAwaited<T> = T extends PromiseLike<infer U> ? MyAwaited<U> : T;
export type Last<T extends unknown[]> = T extends [...unknown[], infer L] ? L : never;
export type CamelCase<S extends string> = S extends `${infer H}_${infer R}`
  ? `${Lowercase<H>}${Capitalize<CamelCase<R>>}`
  : Lowercase<S>;
export type KeysOfType<T, V> = { [K in keyof T]: T[K] extends V ? K : never }[keyof T];
