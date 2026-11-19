/**
 * App-building round classic: in-memory key-value store with NESTED transactions
 * (think Redis MULTI / the "simple database" interview question).
 *
 * set/get/delete behave normally (get of a missing key => undefined).
 * begin(): open a new (possibly nested) transaction.
 * rollback(): undo changes made since the most recent begin(); throws
 *             Error("NO TRANSACTION") if none open.
 * commit(): make ALL open transactions permanent (clears the stack); throws
 *           Error("NO TRANSACTION") if none open.
 * count(value): number of keys currently holding `value`.
 *
 * Design it so set/get are O(1) and rollback is O(changes in that txn).
 * Talk through: undo-log vs copy-on-write overlay — what are the tradeoffs?
 */
export class KVStore {
  set(key: string, value: string): void {
    throw new Error("TODO");
  }
  get(key: string): string | undefined {
    throw new Error("TODO");
  }
  delete(key: string): void {
    throw new Error("TODO");
  }
  count(value: string): number {
    throw new Error("TODO");
  }
  begin(): void {
    throw new Error("TODO");
  }
  rollback(): void {
    throw new Error("TODO");
  }
  commit(): void {
    throw new Error("TODO");
  }
}
