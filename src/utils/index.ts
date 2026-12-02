/** Split input into trimmed, non-empty lines. */
export const lines = (input: string): string[] =>
  input.trimEnd().split(/\r?\n/);

/** Split input into blank-line-separated blocks. */
export const blocks = (input: string): string[] =>
  input.trimEnd().split(/\r?\n\r?\n/);

/** Extract every integer (including negatives) from a string. */
export const ints = (s: string): number[] =>
  (s.match(/-?\d+/g) ?? []).map(Number);

/** Parse input into a 2D grid of characters. */
export const grid = (input: string): string[][] =>
  lines(input).map((l) => [...l]);

export const sum = (xs: number[]): number => xs.reduce((a, b) => a + b, 0);
export const product = (xs: number[]): number => xs.reduce((a, b) => a * b, 1);

/** 4-way and 8-way neighbour offsets as [dRow, dCol]. */
export const DIRS4 = [[-1, 0], [0, 1], [1, 0], [0, -1]] as const;
export const DIRS8 = [
  [-1, -1], [-1, 0], [-1, 1], [0, -1],
  [0, 1], [1, -1], [1, 0], [1, 1],
] as const;

export const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
export const lcm = (a: number, b: number): number => (a / gcd(a, b)) * b;
