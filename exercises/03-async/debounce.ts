/**
 * Debounce: delay calling fn until `ms` have passed with no new calls.
 * The latest arguments win. Returns a function with `.cancel()` that drops a
 * pending call.
 *
 * Focus: closures, `ReturnType<typeof setTimeout>` (Node vs DOM typing),
 * generic argument tuples.
 */
export interface Debounced<A extends unknown[]> {
  (...args: A): void;
  cancel(): void;
}

export function debounce<A extends unknown[]>(fn: (...args: A) => void, ms: number): Debounced<A> {
  throw new Error("TODO");
}
