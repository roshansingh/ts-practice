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
  const res: [A, B][] = [];
  const n = Math.min(a.length, b.length);
  return Array.from({ length: n }, (_, i): [A, B] => [a[i]!, b[i]!]);
}

export function* enumerate<T>(items: Iterable<T>, start = 0): Generator<[number, T]> {
  let i = start;
  for (const item of items) {
    yield [i, item];
    i++;
  }
}

export function range(stop: number): Generator<number>;
export function range(start: number, stop: number, step?: number): Generator<number>;
export function* range(a: number, b?: number, step = 1): Generator<number> {
  if (step === 0) {
    throw Error("step 0 is not allowed");
  }

  let stop = a;
  let start = 0;
  if (b !== undefined) {
    start = a;
    stop = b;
  }
  
  if (step > 0) {
    while (start < stop) {
      yield start;
      start += step;
    }
  } else {
    while (start > stop) {
      yield start;
      start += step;
    }
  }
}

export function chunk<T>(arr: readonly T[], size: number): T[][] {
  if (size < 1) {
    throw new Error("size < 1 not allowed");
  }

  let res: T[][] = [];
  
  let start = 0;
  while (start < arr.length) {
    res.push(arr.slice(start, start+size));
    start += size;
  }

  return res;
}

export function pairwise<T>(arr: readonly T[]): [T, T][] {

  const res: [T, T][] = [];
  for (let i=1; i<arr.length; i++) {
    res.push([arr[i-1]!, arr[i]!])
  }
  return res;
}
