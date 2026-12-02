import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { YEAR, dayDir, loadEnv, pad, parseDay, todayPuzzleDay } from "./shared.ts";

loadEnv();
const day = parseDay(process.argv[2], todayPuzzleDay());
const dir = dayDir(day);

const solutionTemplate = `import { lines } from "../../utils/index.ts";

export function part1(input: string): number | string {
  const data = lines(input);
  return data.length;
}

export function part2(input: string): number | string {
  const data = lines(input);
  return 0;
}
`;

const testTemplate = `import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { part1, part2 } from "./index.ts";

const example = readFileSync(join(import.meta.dirname, "example.txt"), "utf8");

describe("day ${pad(day)}", () => {
  it("part 1 — example", () => {
    expect(part1(example)).toBe(0); // TODO: expected answer from the puzzle text
  });

  it.skip("part 2 — example", () => {
    expect(part2(example)).toBe(0);
  });
});
`;

function writeIfMissing(file: string, content: string) {
  if (existsSync(file)) {
    console.log(`  skip   ${file} (already exists)`);
    return;
  }
  writeFileSync(file, content);
  console.log(`  create ${file}`);
}

async function fetchInput(): Promise<string | undefined> {
  const session = process.env.AOC_SESSION;
  if (!session) {
    console.log("  (no AOC_SESSION in .env — paste your input into input.txt manually)");
    return undefined;
  }
  const res = await fetch(`https://adventofcode.com/${YEAR}/day/${day}/input`, {
    headers: {
      Cookie: `session=${session}`,
      "User-Agent": "github.com/davide adventofcode2026 local template",
    },
  });
  if (!res.ok) {
    console.log(`  could not download input (HTTP ${res.status}) — is the puzzle unlocked and the cookie valid?`);
    return undefined;
  }
  return await res.text();
}

console.log(`Setting up day ${day} in ${dir}`);
mkdirSync(dir, { recursive: true });
writeIfMissing(join(dir, "index.ts"), solutionTemplate);
writeIfMissing(join(dir, "index.test.ts"), testTemplate);
writeIfMissing(join(dir, "example.txt"), "");

const inputFile = join(dir, "input.txt");
if (!existsSync(inputFile)) {
  const input = await fetchInput();
  writeFileSync(inputFile, input ?? "");
  console.log(`  create ${inputFile}${input ? " (downloaded)" : " (empty)"}`);
}

console.log(`\nPuzzle: https://adventofcode.com/${YEAR}/day/${day}`);
console.log(`Run:    npm run day ${day}`);
