import { expect, it } from "vitest";
import { promisePool } from "./promisePool";

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

it("respects the concurrency limit and keeps order", async () => {
  let active = 0;
  let maxActive = 0;
  const tasks = Array.from({ length: 10 }, (_, i) => async () => {
    active++;
    maxActive = Math.max(maxActive, active);
    await sleep(10 + ((i * 7) % 5));
    active--;
    return i;
  });
  const out = await promisePool(tasks, 3);
  expect(out).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  expect(maxActive).toBe(3);
});

it("limit larger than task count", async () => {
  expect(await promisePool([async () => 1, async () => 2], 10)).toEqual([1, 2]);
});

it("empty", async () => expect(await promisePool([], 3)).toEqual([]));

it("rejects on first failure and stops starting new tasks", async () => {
  let started = 0;
  const tasks = Array.from({ length: 10 }, (_, i) => async () => {
    started++;
    await sleep(5);
    if (i === 1) throw new Error("boom");
    return i;
  });
  await expect(promisePool(tasks, 2)).rejects.toThrow("boom");
  await sleep(50);
  expect(started).toBeLessThan(10);
});
