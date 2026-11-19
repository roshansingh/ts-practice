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

const USAGE = "usage: todo <add <title...> | list [--all] | done <id> | rm <id>>";
const usage = (): CliResult => ({ code: 2, out: USAGE });

function parseId(s: string | undefined): number | null {
  return s !== undefined && /^\d+$/.test(s) ? Number(s) : null;
}

export function runTodo(argv: readonly string[], store: TodoStore): CliResult {
  const [cmd, ...rest] = argv;
  const todos = store.load();
  switch (cmd) {
    case "add": {
      if (rest.length === 0) return usage();
      const title = rest.join(" ");
      const id = todos.reduce((m, t) => Math.max(m, t.id), 0) + 1;
      store.save([...todos, { id, title, done: false }]);
      return { code: 0, out: `Added #${id}: ${title}` };
    }
    case "list": {
      const shown = rest.includes("--all") ? todos : todos.filter((t) => !t.done);
      if (shown.length === 0) return { code: 0, out: "No todos." };
      return { code: 0, out: shown.map((t) => `#${t.id} [${t.done ? "x" : " "}] ${t.title}`).join("\n") };
    }
    case "done":
    case "rm": {
      const id = parseId(rest[0]);
      if (id === null || rest.length !== 1) return usage();
      if (!todos.some((t) => t.id === id)) return { code: 1, out: `error: no such todo #${id}` };
      store.save(cmd === "done" ? todos.map((t) => (t.id === id ? { ...t, done: true } : t)) : todos.filter((t) => t.id !== id));
      return { code: 0, out: `${cmd === "done" ? "Completed" : "Removed"} #${id}` };
    }
    default:
      return usage();
  }
}
