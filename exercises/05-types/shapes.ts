/**
 * Discriminated unions + exhaustiveness checking — the TS idiom that replaces
 * Python's isinstance chains / match statement.
 *
 * 1. Implement area() with a `switch (shape.kind)`.
 * 2. Add the `default` branch using assertNever so that ADDING a new variant
 *    to Shape makes this file fail to compile (try it: add a "triangle").
 *    assertNever must throw at runtime too.
 *
 * Circle area = PI r^2; square = side^2; rect = w*h.
 */
export type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number }
  | { kind: "rect"; width: number; height: number };

export function assertNever(x: never): never {
  throw new Error("TODO");
}

export function area(shape: Shape): number {
  throw new Error("TODO");
}
