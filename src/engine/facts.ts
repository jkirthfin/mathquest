export const TABLES = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;
export const MAX_MULTIPLIER = 12;

export interface Fact {
  a: number;
  b: number;
}

/** 6x7 and 7x6 are the same fact: one key for both. */
export function factKey(a: number, b: number): string {
  return `${Math.min(a, b)}x${Math.max(a, b)}`;
}

export function factsForTable(n: number): Fact[] {
  return Array.from({ length: MAX_MULTIPLIER }, (_, i) => ({ a: n, b: i + 1 }));
}

/** Suggested teaching order: easy wins first, hardest last. */
export const TEACHING_ORDER = [10, 2, 5, 11, 9, 4, 3, 6, 12, 8, 7];
