import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { part1, part2 } from "./index.ts";
import { Result } from "postcss";


function getExamples (fileName: string) {
  const rawExamples = readFileSync(join(import.meta.dirname, fileName), "utf8");

  const result = rawExamples.split('\n\n')
    .map(group => group.split(':'))
    .map(group => group[1].split(',').map(rawExample => [parseInt(group[0].trim()), rawExample.trim() as string])).flat()

  return result
}

const examples1 = getExamples('examples1.txt')
const examples2 = getExamples('examples2.txt')

describe("day 03", () => {
  it("part 1 — example", () => {
    examples1.forEach(([expectedCount, example]) => {expect(part1(example as string)).toBe(expectedCount)})
  });

  it("part 2 — example", () => {

    examples2.forEach(([expectedCount, example]) => expect(part2(example as string)).toBe(expectedCount))
  });
});
