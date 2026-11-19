import { expect, it } from "vitest";
import { topKFrequent } from "./topKFrequent";

it("basic", () => expect(topKFrequent([1, 1, 1, 2, 2, 3], 2).sort()).toEqual([1, 2]));
it("single", () => expect(topKFrequent([1], 1)).toEqual([1]));
it("negatives", () => expect(topKFrequent([-1, -1, 2, 2, 2, 3], 1)).toEqual([2]));
