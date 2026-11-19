export interface Options {
  retries: number;
  timeoutMs: number;
  verbose: boolean;
}
export function configure({ retries = 3, timeoutMs = 1000, verbose = false }: Partial<Options> = {}): Options {
  return { retries, timeoutMs, verbose };
}

export interface UserLite {
  name: string;
  address?: { city?: string };
}
export function formatUser({ name, address: { city = "unknown" } = {} }: UserLite): string {
  return `${name} (${city})`;
}

export function firstAndRest<T>(arr: readonly T[]): { first: T | undefined; rest: T[] } {
  const [first, ...rest] = arr;
  return { first, rest };
}

export function parseKeyValue(s: string): [string, string] {
  const [k, ...rest] = s.split("=");
  if (rest.length === 0) throw new Error(`expected key=value, got ${JSON.stringify(s)}`);
  return [k!, rest.join("=")];
}

export function renameId<T extends { id: number }>(user: T): Omit<T, "id"> & { userId: number } {
  const { id: userId, ...rest } = user;
  return { userId, ...rest };
}

export function swapAt<T>(arr: readonly T[], i: number, j: number): T[] {
  const a = [...arr];
  [a[i], a[j]] = [a[j]!, a[i]!];
  return a;
}

export interface User {
  name: string;
  age: number;
  address: { city: string; zip: string };
  prefs: { theme: string };
  tags: string[];
}
export function birthday(user: User): User {
  return { ...user, age: user.age + 1 };
}
export function moveTo(user: User, city: string): User {
  return { ...user, address: { ...user.address, city } };
}
export function removeTag(user: User, tag: string): User {
  return { ...user, tags: user.tags.filter((t) => t !== tag) };
}
