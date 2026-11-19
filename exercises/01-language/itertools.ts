/**
 * Python: zip, enumerate, range, itertools.pairwise, chunking.
 *
 * - zip(a, b): pairs up to the SHORTER length.
 * - enumerate(iterable, start = 0): lazy generator of [index, item].
 * - range(...): like Python. range(stop) | range(start, stop, step = 1).
 *               Lazy generator. step may be negative. step 0 => throw.
 * - chunk(arr, size): split into arrays of `size` (last may be shorter).
 *               size < 1 => throw.
 * - pairwise(arr): [1,2,3] => [[1,2],[2,3]]
 *
 * Focus: generators (function*), Iterable<T>, tuple types ([A, B]) vs arrays,
 * overload signatures for range.
 */
export function zip<A, B>(a: readonly A[], b: readonly B[]): [A, B][] {
  throw new Error("TODO");
}

export function* enumerate<T>(items: Iterable<T>, start = 0): Generator<[number, T]> {
  throw new Error("TODO");
}

export function range(stop: number): Generator<number>;
export function range(start: number, stop: number, step?: number): Generator<number>;
export function* range(a: number, b?: number, step = 1): Generator<number> {
  throw new Error("TODO");
}

export function chunk<T>(arr: readonly T[], size: number): T[][] {
  throw new Error("TODO");
}

export function pairwise<T>(arr: readonly T[]): [T, T][] {
  throw new Error("TODO");
}
