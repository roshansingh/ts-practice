import { expect, it } from "vitest";
import { groupAnagrams } from "./groupAnagrams";

const norm = (g: string[][]) => g.map((x) => [...x].sort()).sort((a, b) => a[0]!.localeCompare(b[0]!));

it("groups", () => {
  expect(norm(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))).toEqual(
    norm([["bat"], ["nat", "tan"], ["ate", "eat", "tea"]]),
  );
});
it("empty string and singletons", () => {
  expect(norm(groupAnagrams([""]))).toEqual([[""]]);
  expect(norm(groupAnagrams(["a"]))).toEqual([["a"]]);
});
it("empty", () => expect(groupAnagrams([])).toEqual([]));
