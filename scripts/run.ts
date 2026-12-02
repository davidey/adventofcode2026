import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { dayDir, latestExistingDay, parseDay } from "./shared.ts";

// Usage: npm run day [day] [--example] [--part 1|2]
const args = process.argv.slice(2);
const useExample = args.includes("--example") || args.includes("-e");
const partIdx = args.findIndex((a) => a === "--part" || a === "-p");
const onlyPart = partIdx >= 0 ? Number(args[partIdx + 1]) : undefined;
const positional = args.filter((a, i) => !a.startsWith("-") && !(partIdx >= 0 && i === partIdx + 1));

const day = parseDay(positional[0], latestExistingDay());
const dir = dayDir(day);
const file = join(dir, useExample ? "example.txt" : "input.txt");

if (!existsSync(join(dir, "index.ts"))) {
  console.error(`Day ${day} doesn't exist yet — run \`npm run new ${day}\` first.`);
  process.exit(1);
}
const input = existsSync(file) ? readFileSync(file, "utf8") : "";
if (!input.trim()) console.warn(`⚠️  ${file} is empty.`);

const mod = await import(pathToFileURL(join(dir, "index.ts")).href + `?t=${Date.now()}`);

console.log(`\n🎄 Day ${day}${useExample ? " (example)" : ""}`);
for (const part of [1, 2] as const) {
  if (onlyPart && onlyPart !== part) continue;
  const fn = mod[`part${part}`] as ((s: string) => unknown) | undefined;
  if (!fn) continue;
  const start = performance.now();
  const result = await fn(input);
  const ms = (performance.now() - start).toFixed(2);
  console.log(`  Part ${part}: ${result}   (${ms} ms)`);
}
