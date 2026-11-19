import { expect, it } from "vitest";
import { validParens } from "./validParens";

it.each([
  ["", true],
  ["()", true],
  ["()[]{}", true],
  ["{[()]}", true],
  ["(]", false],
  ["([)]", false],
  ["(", false],
  [")", false],
  ["((()", false],
])("%j -> %s", (s, want) => expect(validParens(s)).toBe(want));
