import { describe, expect, it, vi } from "vitest";
import { TypedEmitter } from "./typedEmitter";

interface Events {
  data: [chunk: string, seq: number];
  done: [];
}

describe("TypedEmitter", () => {
  it("delivers typed args in order", () => {
    const e = new TypedEmitter<Events>();
    const calls: string[] = [];
    e.on("data", (chunk, seq) => calls.push(`1:${chunk}:${seq}`));
    e.on("data", (chunk) => calls.push(`2:${chunk}`));
    expect(e.emit("data", "x", 1)).toBe(true);
    expect(calls).toEqual(["1:x:1", "2:x"]);
  });

  it("emit with no listeners returns false", () => {
    expect(new TypedEmitter<Events>().emit("done")).toBe(false);
  });

  it("unsubscribe", () => {
    const e = new TypedEmitter<Events>();
    const fn = vi.fn();
    const off = e.on("done", fn);
    e.emit("done");
    off();
    e.emit("done");
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("once", () => {
    const e = new TypedEmitter<Events>();
    const fn = vi.fn();
    e.once("data", fn);
    e.emit("data", "a", 1);
    e.emit("data", "b", 2);
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith("a", 1);
  });

  it("self-unsubscribing handler doesn't skip siblings", () => {
    const e = new TypedEmitter<Events>();
    const second = vi.fn();
    const off = e.on("done", () => off());
    e.on("done", second);
    e.emit("done");
    expect(second).toHaveBeenCalledTimes(1);
  });

  it("is type safe (checked by `npm run typecheck`)", () => {
    const e = new TypedEmitter<Events>();
    // @ts-expect-error wrong arg types
    e.emit("data", 1, "x");
    // @ts-expect-error unknown event
    e.on("nope", () => {});
    // @ts-expect-error missing args
    e.emit("data", "only-one");
  });
});
