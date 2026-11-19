/**
 * LC 146 — LRU Cache.  The classic. Both ops must be O(1).
 *
 * Level 1 (accept in most interviews): use Map's insertion-order guarantee
 *   (delete + re-set to mark as recently used; map.keys().next() is the LRU).
 * Level 2 (staff-level follow-up): implement with a hash map + doubly linked
 *   list with sentinel head/tail. Be ready to do this on a whiteboard.
 *
 * get(): value or undefined; marks as most-recently-used.
 * put(): insert/update; marks as MRU; evicts LRU if over capacity.
 */
export class LRUCache<K, V> {
  constructor(private readonly capacity: number) {}

  get(key: K): V | undefined {
    throw new Error("TODO");
  }

  put(key: K, value: V): void {
    throw new Error("TODO");
  }

  get size(): number {
    throw new Error("TODO");
  }
}
