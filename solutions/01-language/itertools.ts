export function zip<A, B>(a: readonly A[], b: readonly B[]): [A, B][] {
  const n = Math.min(a.length, b.length);
  const out: [A, B][] = [];
  for (let i = 0; i < n; i++) out.push([a[i]!, b[i]!]);
  return out;
}

export function* enumerate<T>(items: Iterable<T>, start = 0): Generator<[number, T]> {
  let i = start;
  for (const x of items) yield [i++, x];
}

export function range(stop: number): Generator<number>;
export function range(start: number, stop: number, step?: number): Generator<number>;
export function* range(a: number, b?: number, step = 1): Generator<number> {
  if (step === 0) throw new Error("step must not be 0");
  const [start, stop] = b === undefined ? [0, a] : [a, b];
  if (step > 0) for (let i = start; i < stop; i += step) yield i;
  else for (let i = start; i > stop; i += step) yield i;
}

export function chunk<T>(arr: readonly T[], size: number): T[][] {
  if (size < 1) throw new Error("size must be >= 1");
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

export function pairwise<T>(arr: readonly T[]): [T, T][] {
  const out: [T, T][] = [];
  for (let i = 0; i + 1 < arr.length; i++) out.push([arr[i]!, arr[i + 1]!]);
  return out;
}
