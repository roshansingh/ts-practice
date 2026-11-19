export function groupAnagrams(strs: readonly string[]): string[][] {
  const m = new Map<string, string[]>();
  for (const s of strs) {
    const k = [...s].sort().join("");
    const b = m.get(k);
    if (b) b.push(s);
    else m.set(k, [s]);
  }
  return [...m.values()];
}
