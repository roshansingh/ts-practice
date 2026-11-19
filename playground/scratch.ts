// Free-form scratch file: `npm run play -- playground/scratch.ts`
// Use it to poke at TS/JS semantics you're unsure about before the interview.
// npx tsx playground/scratch.ts
// console.log([10, 9, 1, 100].sort());                // lexicographic!
// console.log(-7 % 3, ((-7 % 3) + 3) % 3);            // JS remainder keeps sign; Python's doesn't
// console.log(Math.floor(-7 / 2), Math.trunc(-7 / 2)); // Python // == Math.floor
// console.log(0.1 + 0.2, Number.MAX_SAFE_INTEGER, 2 ** 53 + 1, 2n ** 64n);
// console.log(new Set([1, 2]) === new Set([1, 2]), JSON.stringify([...new Set([[1], [1]])]));
// console.log([..."héllo😀"].length, "héllo😀".length);   // code points vs UTF-16 units
// const grid = Array(3).fill(Array(3).fill(0)); grid[0]![0] = 1;
// console.log(JSON.stringify(grid));                  // aliasing trap: every row is the same array


// let x = {a: 1, b: 2};
// console.log(Object.entries(x), Object.values(x), Object.keys(x))

// let x = [11,11111,30000,4]
// let y = {a:10, b:20}
// console.log({...y, b:10, c:30})

// let mp:Map<string, number> = new Map<string, number>();
// console.log(mp)
// mp.set("1", 1)
// console.log(mp, mp.get("1"), mp.get("2"), mp.has("2"), "1" in mp, "2" in mp)

// let s: Set<number> = new Set<number>([1,23])
// console.log(s, s.has(2))

// for (const y of s) {
//     console.log(y)
// } 

let x = Array.from({length:2}).map((x) => Array(4).fill(5))
console.log(x)