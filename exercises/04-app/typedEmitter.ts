/**
 * Strongly typed event emitter (Node's EventEmitter is stringly-typed).
 *
 *   interface Events { data: [chunk: string, seq: number]; done: [] }
 *   const e = new TypedEmitter<Events>();
 *   e.on("data", (chunk, seq) => ...);   // chunk: string, seq: number
 *   e.emit("data", "x", 1);              // OK
 *   e.emit("data", 1);                   // COMPILE ERROR (see test file)
 *
 * on():   returns an unsubscribe function.
 * once(): handler auto-removes after first call; also returns unsubscribe.
 * emit(): calls handlers in registration order; returns true if there were any.
 *         A handler that unsubscribes itself during emit must not break
 *         iteration of the other handlers.
 */
// Self-referential constraint so that `interface`s (which lack index signatures) are accepted.
export type EventMap<E> = { [K in keyof E]: unknown[] };

export class TypedEmitter<E extends EventMap<E>> {
  on<K extends keyof E>(event: K, handler: (...args: E[K]) => void): () => void {
    throw new Error("TODO");
  }

  once<K extends keyof E>(event: K, handler: (...args: E[K]) => void): () => void {
    throw new Error("TODO");
  }

  emit<K extends keyof E>(event: K, ...args: E[K]): boolean {
    throw new Error("TODO");
  }
}
