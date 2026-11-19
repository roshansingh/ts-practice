/**
 * Python: sorted(nums), sorted(people, key=lambda p: (-p.age, p.name))
 *
 * JS landmines:
 *   [10, 9, 1, 100].sort()  // => [1, 10, 100, 9]   (lexicographic!)
 *   arr.sort() MUTATES the array in place.
 *
 * sortNumbers: ascending numeric, must NOT mutate the input.
 * sortPeople: age descending, then name ascending (plain code-unit compare is
 *             fine). Must NOT mutate the input.
 *
 */
export interface Person {
  name: string;
  age: number;
}

export function sortNumbers(nums: readonly number[]): number[] {
  throw new Error("TODO");
}

export function sortPeople(people: readonly Person[]): Person[] {
  throw new Error("TODO");
}
