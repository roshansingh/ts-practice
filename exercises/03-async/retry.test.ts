import { expect, it, vi } from "vitest";
import { retry } from "./retry";

it("returns on first success without sleeping", async () => {
  const sleep = vi.fn(async () => {});
  expect(await retry(async () => "ok", { retries: 3, baseMs: 100, sleep })).toBe("ok");
  expect(sleep).not.toHaveBeenCalled();
});

it("backs off exponentially then succeeds", async () => {
  const delays: number[] = [];
  const sleep = async (ms: number) => void delays.push(ms);
  const fn = vi.fn(async (attempt: number) => {
    if (attempt < 3) throw new Error(`fail ${attempt}`);
    return attempt;
  });
  expect(await retry(fn, { retries: 5, baseMs: 100, sleep })).toBe(3);
  expect(delays).toEqual([100, 200, 400]);
  expect(fn).toHaveBeenCalledTimes(4);
});

it("throws the last error after exhausting retries", async () => {
  const fn = vi.fn(async (attempt: number) => {
    throw new Error(`fail ${attempt}`);
  });
  await expect(retry(fn, { retries: 2, baseMs: 1, sleep: async () => {} })).rejects.toThrow("fail 2");
  expect(fn).toHaveBeenCalledTimes(3);
});

it("custom factor", async () => {
  const delays: number[] = [];
  await retry(
    async (a) => {
      if (a < 2) throw new Error("x");
      return 1;
    },
    { retries: 3, baseMs: 10, factor: 3, sleep: async (ms) => void delays.push(ms) },
  );
  expect(delays).toEqual([10, 30]);
});
