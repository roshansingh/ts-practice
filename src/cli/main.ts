/**
 * Thin I/O shell around the pure CLI core in exercises/04-app/todoCli.ts.
 *   npm run todo -- add buy milk
 *   npm run todo -- list --all
 * Stores state in ./.todo.json
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { runTodo, type Todo, type TodoStore } from "../../exercises/04-app/todoCli";

const FILE = ".todo.json";

const fileStore: TodoStore = {
  load: () => (existsSync(FILE) ? (JSON.parse(readFileSync(FILE, "utf8")) as Todo[]) : []),
  save: (todos) => writeFileSync(FILE, JSON.stringify(todos, null, 2)),
};

const { code, out } = runTodo(process.argv.slice(2), fileStore);
(code === 0 ? console.log : console.error)(out);
process.exitCode = code;
