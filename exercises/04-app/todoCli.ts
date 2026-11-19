/**
 * A testable CLI core. Real-world CLIs are hard to test because they touch
 * process.argv, stdout and the filesystem. Staff-level answer: make the core a
 * PURE-ish function over (argv, store) and keep I/O in a thin shell
 * (see src/cli/main.ts, which wires this to a JSON file).
 *
 * Commands (argv does NOT include "node" / script path):
 *   add <title...>   -> "Added #<id>: <title>"   (title = remaining args joined by " ")
 *   list [--all]     -> one line per todo: "#1 [ ] buy milk" / "#2 [x] done thing"
 *                       hides done todos unless --all. Empty => "No todos."
 *   done <id>        -> "Completed #<id>"
 *   rm <id>          -> "Removed #<id>"
 *
 * New id = (max existing id) + 1, or 1 if empty.
 * Exit codes: 0 ok; 1 runtime error (unknown id => "error: no such todo #<id>");
 *             2 usage error (no command / unknown command / missing or
 *             non-integer args) with out starting "usage:".
 * Only call store.save when state actually changed.
 */
export interface Todo {
  id: number;
  title: string;
  done: boolean;
}

export interface TodoStore {
  load(): Todo[];
  save(todos: Todo[]): void;
}

export interface CliResult {
  code: number;
  out: string;
}

export function runTodo(argv: readonly string[], store: TodoStore): CliResult {
  throw new Error("TODO");
}
