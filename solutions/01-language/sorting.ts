export interface Person {
  name: string;
  age: number;
}

export function sortNumbers(nums: readonly number[]): number[] {
  return [...nums].sort((a, b) => a - b);
}

export function sortPeople(people: readonly Person[]): Person[] {
  return [...people].sort((a, b) => b.age - a.age || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
}
