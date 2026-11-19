import type { CamelCase, DeepReadonly, ElementOf, KeysOfType, Last, MyAwaited, MyPick } from "./types";

type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends <T>() => T extends Y ? 1 : 2 ? true : false;
type Expect<T extends true> = T;

interface Todo {
  title: string;
  done: boolean;
  tags: string[];
}

export type Checks = [
  Expect<Equal<MyPick<Todo, "title">, { title: string }>>,
  Expect<Equal<MyPick<Todo, "title" | "done">, { title: string; done: boolean }>>,

  Expect<Equal<DeepReadonly<{ a: { b: string } }>, { readonly a: { readonly b: string } }>>,
  Expect<Equal<DeepReadonly<{ f: () => void; n: number }>, { readonly f: () => void; readonly n: number }>>,

  Expect<Equal<ElementOf<string[]>, string>>,
  Expect<Equal<ElementOf<[1, "a"]>, 1 | "a">>,

  Expect<Equal<MyAwaited<Promise<number>>, number>>,
  Expect<Equal<MyAwaited<Promise<Promise<string>>>, string>>,
  Expect<Equal<MyAwaited<boolean>, boolean>>,

  Expect<Equal<Last<[1, 2, 3]>, 3>>,
  Expect<Equal<Last<[]>, never>>,

  Expect<Equal<CamelCase<"foo_bar_baz">, "fooBarBaz">>,
  Expect<Equal<CamelCase<"foo">, "foo">>,

  Expect<Equal<KeysOfType<{ a: string; b: number; c: string }, string>, "a" | "c">>,
  Expect<Equal<KeysOfType<Todo, boolean>, "done">>,
];
