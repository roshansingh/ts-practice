// Self-referential constraint so that `interface`s (which lack index signatures) are accepted.
export type EventMap<E> = { [K in keyof E]: unknown[] };
type Handler<A extends unknown[]> = (...args: A) => void;

export class TypedEmitter<E extends EventMap<E>> {
  private handlers = new Map<keyof E, Handler<never>[]>();

  on<K extends keyof E>(event: K, handler: (...args: E[K]) => void): () => void {
    const list = this.handlers.get(event) ?? [];
    list.push(handler as Handler<never>);
    this.handlers.set(event, list);
    return () => {
      const cur = this.handlers.get(event);
      if (!cur) return;
      const i = cur.indexOf(handler as Handler<never>);
      if (i >= 0) this.handlers.set(event, [...cur.slice(0, i), ...cur.slice(i + 1)]);
    };
  }

  once<K extends keyof E>(event: K, handler: (...args: E[K]) => void): () => void {
    const off = this.on(event, (...args) => {
      off();
      handler(...args);
    });
    return off;
  }

  emit<K extends keyof E>(event: K, ...args: E[K]): boolean {
    const list = this.handlers.get(event);
    if (!list || list.length === 0) return false;
    for (const h of [...list]) (h as Handler<E[K]>)(...args);
    return true;
  }
}
