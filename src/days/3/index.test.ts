import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { part1, part2 } from "./index.ts";

const rawExamples = readFileSync(join(import.meta.dirname, "example.txt"), "utf8");

const examples = rawExamples.split('\n\n')
  .map(group => group.split(':'))
  .map(group => group[1].split(',').map(rawExample => [parseInt(group[0].trim()), rawExample.trim() as string])).flat()


describe("day 03", () => {
  it("part 1 — example", () => {
    examples.forEach(([expectedCount, example]) => expect(part1(example as string)).toBe(expectedCount))
  });

  it.skip("part 2 — example", () => {
    expect(part2(rawExamples)).toBe(0);
  });
});
