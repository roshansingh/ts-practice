# TypeScript Interview Ramp-Up (Python → TS, Staff-level)

You already have the hard part: algorithms, design judgment, 10+ years of taste.
What you lack is **TS fluency under time pressure**: knowing the standard-library
gaps, the JS semantic landmines, and idiomatic typing without stopping to think.
This repo is a drill-based playground to close exactly that gap.

## How this repo works

```
exercises/   <- YOU edit these (stubs that throw "TODO") — each has a *.test.ts
solutions/   <- reference answers. Peek only after a timed attempt.
src/lib/     <- Heap and Deque (Python's heapq / deque are not in JS)
src/cli/     <- thin I/O shell around your todoCli
playground/  <- scratch.ts for poking at semantics:  npm run play -- playground/scratch.ts
```

| Command | What it does |
|---|---|
| `npm test` | all tests (everything fails until you implement it) |
| `npx vitest exercises/02-dsa/lruCache` | one exercise, watch mode |
| `npm run typecheck` | `tsc --noEmit` — treat type errors as failures, tests don't check types |
| `npm run typecheck:types` | checks the type-level exercises (track 05) |
| `npm run todo -- add buy milk` | run your CLI for real once `todoCli.ts` works |

**Rules of engagement:** set a timer (below), no autocomplete-AI, no peeking at
`solutions/`, say your approach out loud first. When done, diff against the
solution and note one idiom you didn't use. Keep a `notes.md` of "things I had to look up" — that list *is* your study plan.

---

## 1. Python → TypeScript cheat sheet

| Python | TypeScript | Notes |
|---|---|---|
| `list` | `T[]` / `readonly T[]` | prefer `readonly` params |
| `dict` | `Map<K,V>` (or `Record<string,V>` for fixed string keys) | Map for arbitrary/dynamic keys, order = insertion |
| `set` | `Set<T>` | no `\|`/`&` operators; `new Set([...a].filter(x => b.has(x)))` (ES2025 adds `.intersection()` etc. — check your judge's Node version) |
| `tuple` | `[A, B]` (typed tuple) / `as const` | |
| `defaultdict(list)` | `m.get(k) ?? m.set(k, []).get(k)!` or a get-or-create helper | |
| `Counter` | `Map<T, number>` + `(m.get(x) ?? 0) + 1` | see `01-language/counter` |
| `heapq` | write a `Heap` class (see `src/lib/heap.ts`) | **you will be asked to write it** |
| `deque` | `Deque` (src/lib) — never `shift()` in a hot loop | `shift()` is O(n) |
| `sorted(x, key=f)` | `[...x].sort((a, b) => f(a) - f(b))` | `.sort()` mutates & is lexicographic by default; `.toSorted()` is non-mutating (Node ≥ 20) |
| `bisect` | write it (lower_bound) | 6 lines; memorise |
| `a // b` | `Math.floor(a / b)` | `Math.trunc` for toward-zero |
| `a % b` (non-negative) | `((a % b) + b) % b` | JS `%` keeps dividend's sign |
| `a ** b` | `a ** b` | |
| big ints | `BigInt`: `2n ** 64n` | can't mix with `number` |
| `float('inf')` | `Infinity` | `-Infinity`, `Number.isFinite` |
| `enumerate(x)` | `x.entries()` / `for (const [i, v] of x.entries())` | |
| `zip(a, b)` | `a.map((x, i) => [x, b[i]])` | write a helper |
| `range(n)` | `Array.from({ length: n }, (_, i) => i)` or `for (let i…)` | |
| `[0] * n` | `new Array(n).fill(0)` | |
| `[[0]*m for _ in range(n)]` | `Array.from({ length: n }, () => new Array(m).fill(0))` | `Array(n).fill(Array(m).fill(0))` **aliases rows** |
| `x if c else y` | `c ? x : y` | |
| `a or b` (default) | `a ?? b` (null/undefined only), `a \|\| b` (any falsy) | prefer `??` |
| `x in d` | `m.has(x)` / `x in obj` (own+inherited!) / `Object.hasOwn(obj, x)` | |
| `del d[k]` | `m.delete(k)` | |
| `any(…)`/`all(…)` | `arr.some(…)` / `arr.every(…)` | |
| `sum(x)` | `x.reduce((a, b) => a + b, 0)` | always pass the initial value |
| `max(x)` | `Math.max(...x)` | **spread blows the stack ≳ 100k elements** — use `reduce` or a loop |
| `"".join(x)` | `x.join("")` | |
| `s[::-1]` | `[...s].reverse().join("")` | |
| `ord(c)` / `chr(n)` | `c.charCodeAt(0)` / `String.fromCharCode(n)` | |
| `with open()` | `node:fs` `readFileSync` / `readline` for stdin | |
| `@dataclass` | `interface` / `type` (+ `readonly`) | structural typing, no runtime cost |
| `Optional[T]` | `T \| undefined` (or `T \| null`) | pick one convention |
| `Protocol` | `interface` | structural, nearly identical idea |
| `TypedDict` | `interface` / `type` | |
| `Union[A, B]` | `A \| B` + discriminant `kind` | see `05-types/shapes` |
| `isinstance` | `typeof` / `instanceof` / `in` / discriminant narrowing | |
| `try/except E as e` | `catch (e: unknown)` → narrow with `e instanceof Error` | |
| `generator` | `function*` + `Generator<T>` / `AsyncGenerator<T>` | |
| `asyncio.gather` | `Promise.all` (fail-fast) / `Promise.allSettled` | |
| `asyncio.Semaphore` | write a pool / use `p-limit` | see `03-async/promisePool` |
| `asyncio.wait_for` | `Promise.race` + timer (clear it!) / `AbortSignal.timeout()` | |
| `unittest.mock` | `vi.fn()`, `vi.useFakeTimers()` | |

## 2. Landmines (burn these in)

1. **`arr.sort()` is lexicographic and mutating.** Always pass a comparator; copy first (or `toSorted`).
2. **`===` on objects/arrays/Maps is identity.** `new Set([[1],[1]]).size === 2`. Map/Set keys use SameValueZero: use a string key (`${x},${y}`) for coordinates.
3. **No operator overloading, no `__eq__`/`__hash__`.** Composite keys → serialize to string.
4. **`for…in` iterates keys (strings!), `for…of` iterates values.** Arrays: use `of`.
5. **`array.length` / index access isn't bounds-checked.** `a[99]` is `undefined`, not an error. Enable `noUncheckedIndexedAccess` (this repo does) and expect `!` / `?? fallback`.
6. **Numbers are doubles.** Safe ints to 2^53−1; bitwise ops truncate to **32-bit**. `1 << 31` is negative. Use `BigInt` or `Math.floor` division for big values.
7. **`%` and `/`:** `-7 % 3 === -1`; `7 / 2 === 3.5` (no int division).
8. **Truthiness differs:** `[]` and `{}` are truthy, `0`/`""`/`NaN` falsy. `if (map.get(k))` is a bug when the value can be `0`.
9. **`Array.prototype.includes` / `indexOf` are O(n).** Use a `Set` for membership.
10. **Spread and recursion limits.** `Math.max(...big)`, `push(...big)`, and ~10k-deep recursion can throw `RangeError`. Use loops/explicit stacks for large inputs.
11. **`async` functions always return Promises; `forEach(async…)` doesn't await.** `await` in a `for…of` is sequential; `Promise.all(arr.map(…))` is parallel and unbounded.
12. **Unhandled rejections crash modern Node.** Always attach handlers / await.
13. **Strings are UTF-16.** `"😀".length === 2`; `[..."😀"].length === 1`. Index by code unit, iterate by code point.
14. **`Object.keys` order:** integer-like keys come first, ascending, regardless of insertion. That's why `Map` ≠ `{}`.
15. **`this` binding** in callbacks: use arrow functions or `.bind`; in classes, methods passed as callbacks lose `this`.
16. **`var`/hoisting**: never use `var`. `let` in `for` loops is per-iteration (closures are safe).
17. **Equality of `NaN`:** `NaN !== NaN`; use `Number.isNaN` / `Object.is`.
18. **Shallow copy default:** `{...obj}`, `[...arr]`, `slice()` are shallow. `structuredClone` for deep (no functions).

## 3. Interview toolkit — memorise these snippets

```ts
// stdin (LeetCode-style online judges / HackerRank)
import { readFileSync } from "node:fs";
const lines = readFileSync(0, "utf8").trim().split("\n");

// 2D grid + directions
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]] as const;
const grid = Array.from({ length: R }, () => new Array<number>(C).fill(0));
const key = (r: number, c: number) => r * C + c;          // cheap composite key

// get-or-create
const bucket = m.get(k) ?? (m.set(k, []), m.get(k)!);

// lower_bound (first index with a[i] >= x)
function lowerBound(a: readonly number[], x: number): number {
  let lo = 0, hi = a.length;
  while (lo < hi) { const mid = (lo + hi) >>> 1; if (a[mid]! < x) lo = mid + 1; else hi = mid; }
  return lo;
}

// union-find (path compression + union by size)
class DSU {
  p: number[]; sz: number[];
  constructor(n: number) { this.p = Array.from({ length: n }, (_, i) => i); this.sz = new Array(n).fill(1); }
  find(x: number): number { while (this.p[x] !== x) { this.p[x] = this.p[this.p[x]!]!; x = this.p[x]!; } return x; }
  union(a: number, b: number): boolean {
    let ra = this.find(a), rb = this.find(b); if (ra === rb) return false;
    if (this.sz[ra]! < this.sz[rb]!) [ra, rb] = [rb, ra];
    this.p[rb] = ra; this.sz[ra]! += this.sz[rb]!; return true;
  }
}

// timing / benchmarking
console.time("x"); /* … */ console.timeEnd("x");
```

**TS idioms staff interviewers look for**
- Model the domain with types first: `type`/`interface`, discriminated unions, `readonly`, branded IDs (`type UserId = string & { __brand: "UserId" }`).
- No `any`. Use `unknown` + narrowing at boundaries; generics with constraints (`<T extends { id: string }>`).
- Make illegal states unrepresentable (`{ status: "ok"; data: T } | { status: "err"; error: E }`).
- Exhaustive `switch` + `assertNever`.
- Utility types you should reach for without thinking: `Partial, Required, Readonly, Pick, Omit, Record, ReturnType, Parameters, Awaited, NonNullable, Extract, Exclude`; and `satisfies`, `as const`, `keyof typeof`.
- Inject time/IO (clock, store, `sleep`) so code is testable — every exercise in 03/04 does this on purpose.

## 4. Staff-level: what changes vs. a senior loop

The "app building" / "practical coding" round is graded less on cleverness, more on:

1. **Clarify & scope** (2–3 min): inputs, scale, error semantics, what's out of scope. State assumptions in comments.
2. **Types/API first** (3–5 min): sketch the public interface and data model before bodies.
3. **Working vertical slice early**, then extend. Run it. Keep it green.
4. **Testability**: pure core, thin I/O shell, injected dependencies.
5. **Errors as part of the design**: typed errors/Result, no swallowed exceptions, validate at boundaries.
6. **Complexity + tradeoffs out loud**: memory growth, concurrency, what breaks at 100×.
7. **Extension points**: "how would you add TTL / persistence / multi-process?" — have an answer and a seam in the code.
8. **Communication**: narrate tradeoffs, ask for feedback, accept hints gracefully.

**Checklist to run in the last 5 minutes:** edge cases (empty, one element, duplicates, negatives), mutation of inputs, off-by-one, `undefined` from Map lookups, unhandled promise paths, complexity statement.

## 5. Four-week plan (≈ 6–8 h/week; scale up if the interview is soon)

Timer targets are for a *clean* solve in TS, with tests green.

### Week 1 — Fluency: stop translating from Python
Goal: syntax and stdlib reflexes. Everything in `exercises/01-language` (≈ 20 min each), then `02-dsa` easy ones.

| Day | Do | Target |
|---|---|---|
| 1 | Read §1–2 above; run `playground/scratch.ts`; add 10 of your own "wait, what does JS do here?" probes | 1 h |
| 2 | `groupBy`, `counter`, `sorting`, `itertools`, then `destructuring` + `objectIteration` (15 min each) | 20 min each |
| 3 | `deepEqual`, `memoize` + `twoSum`, `validParens`, `groupAnagrams` | 20 / 20 / 10 / 10 / 15 |
| 4 | Re-implement `src/lib/heap.ts` **from memory** (delete it into a scratch file, then diff) | 15 min |
| 5 | LeetCode (in TS, not Python): 121, 125, 217, 238, 242, 704 | 15 min each |
| Wknd | Review `notes.md`; redo anything >2× target | |

### Week 2 — Core DSA patterns in TS
`02-dsa`: `topKFrequent`, `mergeIntervals`, `longestSubstring`, `searchRotated`, `numIslands`, `courseSchedule`, `coinChange`, `networkDelay`, `maxSlidingWindow`, `lruCache`.
Target 25–30 min each (mediums). Also write `lruCache` a second time **with a hand-built doubly linked list**.

Extra LeetCode by pattern (do 2–3 per pattern, TS only):
- Two pointers / sliding window: 15, 11, 76, 424, 567
- Binary search: 33, 153, 875, 4 (hard)
- Stack / monotonic: 155, 739, 84
- Heap: 215, 295, 347, 621, 973, 23
- Graph / BFS / DFS: 133, 417, 994, 127, 207, 261, 323
- DP: 70, 198, 139, 300, 322, 416, 1143, 72
- Trees: 102, 105, 98, 124, 236, 297
- Backtracking: 39, 46, 78, 79
- Union-find / intervals / greedy: 547, 435, 253, 55, 45

### Week 3 — Async + app-building
`03-async` (all four, 20–25 min each), then `04-app`:
- `kvStore` (30 min), `rateLimiter` (25), `typedEmitter` (25), `todoCli` (35)
- After each: **extend it** without breaking tests (add TTL to KVStore; token bucket variant of the limiter; `off()` all listeners; `todo edit <id> <title>`; persistence layer behind an interface).
- Then run the real CLI: `npm run todo -- add …`.

Open-ended app prompts to build from scratch (45–60 min each, tests first):
1. In-memory file system (mkdir/ls/cat/addContent) — LC 588
2. Spreadsheet with formula cells + dependency recalculation (cycle detection!)
3. Job scheduler with priorities, retries, and a concurrency limit
4. Pub/sub with topics, wildcard subscriptions and backpressure
5. Time-based KV store + TTL cache — LC 981
6. Bank/ledger with transactions, idempotency keys, audit log
7. Text editor with undo/redo (command pattern)
8. Web crawler with bounded concurrency + visited set + politeness delay
9. Dependency resolver / build system (topological sort + parallel levels)
10. Markdown → HTML subset parser; or a tiny expression evaluator (tokenizer → parser → AST → eval)
11. Typed HTTP client wrapper with retries, timeouts, and cancellation (`AbortController`)
12. Autocomplete with a Trie + ranking

### Week 4 — Types, polish, mock interviews
- `05-types` (type challenges: 20–30 min total for the set), `shapes`.
- More type practice: <https://github.com/type-challenges/type-challenges> — do all *easy* + 10 *medium*.
- Two full **mock interviews per week**: 45 min, one DSA + one app-build prompt from the list, narrated aloud (record yourself or use a friend/pramp-style site). Review the recording for silent stretches and missed clarifying questions.
- Re-do your 5 slowest problems from earlier weeks cold.

## 6. Exercise index

| Track | File | Skill |
|---|---|---|
| 01 | groupBy · counter · sorting · itertools · deepEqual · memoize · **destructuring** · **objectIteration** | Map/Set/generators/unknown-narrowing/generic tuples; destructuring, spread, immutable updates, `Object.entries` pipelines |
| 02 | twoSum · validParens · groupAnagrams · topKFrequent · mergeIntervals · longestSubstring · searchRotated · numIslands · courseSchedule · coinChange · networkDelay · maxSlidingWindow · lruCache | classic patterns; Heap/Deque usage |
| 03 | promisePool · retry · debounce · withTimeout | concurrency, timers, injected time, cleanup |
| 04 | kvStore · rateLimiter · typedEmitter · todoCli | design-for-testability, API design, typed events, CLI architecture |
| 05 | types.ts (7 type-level puzzles) · shapes | conditional/mapped/template-literal types, exhaustiveness |

## 7. Self-assessment rubric (be honest)

You're interview-ready in TS when you can, without looking anything up:
- [ ] Write a heap, a deque-based BFS, binary search, union-find in < 5 min each.
- [ ] Explain why `["10","9","1"].sort()` surprises people and how `Map` key identity bites with arrays.
- [ ] Type a generic function with a constraint, a conditional type, and a discriminated union from scratch.
- [ ] Bound concurrency with a pool and explain failure/cancellation semantics.
- [ ] Take a vague prompt to a tested, extensible app in 45 minutes while narrating tradeoffs.
- [ ] Solve a LeetCode medium in TS in ≤ 25 min with no syntax lookups.

## 8. Resources

- *Effective TypeScript* (Dan Vanderkam) — read items on `unknown`, narrowing, type design.
- TypeScript Handbook → Narrowing, Generics, Conditional Types, Template Literal Types.
- type-challenges (above), NeetCode 150 for problem ordering, Exercism's TypeScript track for extra drills.
- MDN for `Array`, `Map`, `Set`, `Intl`, `AbortController` — know what's built in (`toSorted` Node 20+, `Object.groupBy` Node 21+, `structuredClone` Node 17+, `.at()` Node 16.6+ — check your interview platform's version).
