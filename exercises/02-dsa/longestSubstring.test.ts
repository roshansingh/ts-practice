import { expect, it } from "vitest";
import { lengthOfLongestSubstring as f } from "./longestSubstring";

it("examples", () => {
  expect(f("abcabcbb")).toBe(3);
  expect(f("bbbbb")).toBe(1);
  expect(f("pwwkew")).toBe(3);
  expect(f("")).toBe(0);
  expect(f("abba")).toBe(2);
  expect(f(" ")).toBe(1);
});
