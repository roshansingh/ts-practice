import { describe, expect, it, vi } from "vitest";
import { runTodo, type Todo, type TodoStore } from "./todoCli";

function memStore(initial: Todo[] = []) {
  let data = structuredClone(initial);
  const save = vi.fn((t: Todo[]) => void (data = structuredClone(t)));
  const store: TodoStore = { load: () => structuredClone(data), save };
  return { store, save, get data() { return data; } };
}

describe("todo cli", () => {
  it("add joins title words and assigns ids", () => {
    const m = memStore();
    expect(runTodo(["add", "buy", "milk"], m.store)).toEqual({ code: 0, out: "Added #1: buy milk" });
    expect(runTodo(["add", "walk dog"], m.store)).toEqual({ code: 0, out: "Added #2: walk dog" });
    expect(m.data).toEqual([
      { id: 1, title: "buy milk", done: false },
      { id: 2, title: "walk dog", done: false },
    ]);
  });

  it("id is max+1, not length+1", () => {
    const m = memStore([{ id: 7, title: "x", done: false }]);
    expect(runTodo(["add", "y"], m.store).out).toBe("Added #8: y");
  });

  it("list hides done unless --all", () => {
    const m = memStore([
      { id: 1, title: "a", done: false },
      { id: 2, title: "b", done: true },
    ]);
    expect(runTodo(["list"], m.store)).toEqual({ code: 0, out: "#1 [ ] a" });
    expect(runTodo(["list", "--all"], m.store)).toEqual({ code: 0, out: "#1 [ ] a\n#2 [x] b" });
  });

  it("empty list", () => {
    expect(runTodo(["list"], memStore().store)).toEqual({ code: 0, out: "No todos." });
  });

  it("done and rm", () => {
    const m = memStore([{ id: 1, title: "a", done: false }]);
    expect(runTodo(["done", "1"], m.store)).toEqual({ code: 0, out: "Completed #1" });
    expect(m.data[0]!.done).toBe(true);
    expect(runTodo(["rm", "1"], m.store)).toEqual({ code: 0, out: "Removed #1" });
    expect(m.data).toEqual([]);
  });

  it("unknown id is a runtime error and does not save", () => {
    const m = memStore();
    expect(runTodo(["done", "9"], m.store)).toEqual({ code: 1, out: "error: no such todo #9" });
    expect(runTodo(["rm", "9"], m.store)).toEqual({ code: 1, out: "error: no such todo #9" });
    expect(m.save).not.toHaveBeenCalled();
  });

  it("usage errors", () => {
    const m = memStore();
    for (const argv of [[], ["frobnicate"], ["add"], ["done"], ["done", "abc"], ["rm", "1.5"]]) {
      const r = runTodo(argv, m.store);
      expect(r.code, JSON.stringify(argv)).toBe(2);
      expect(r.out.startsWith("usage:")).toBe(true);
    }
    expect(m.save).not.toHaveBeenCalled();
  });

  it("list does not save", () => {
    const m = memStore([{ id: 1, title: "a", done: false }]);
    runTodo(["list"], m.store);
    expect(m.save).not.toHaveBeenCalled();
  });
});
