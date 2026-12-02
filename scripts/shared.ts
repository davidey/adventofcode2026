import { existsSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const YEAR = 2026;
export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
export const DAYS_DIR = join(ROOT, "src", "days");

export const pad = (day: number) => String(day).padStart(2, "0");
export const dayDir = (day: number) => join(DAYS_DIR, String(day));

export function loadEnv() {
  const envFile = join(ROOT, ".env");
  if (existsSync(envFile)) process.loadEnvFile(envFile);
}

/** Today's puzzle day — puzzles unlock at midnight US Eastern (14:00 JST). */
export function todayPuzzleDay(): number | undefined {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(new Date());
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  return get("year") === YEAR && get("month") === 12 ? get("day") : undefined;
}

export function latestExistingDay(): number | undefined {
  if (!existsSync(DAYS_DIR)) return undefined;
  const days = readdirSync(DAYS_DIR)
    .map((d) => /^(\d+)$/.exec(d)?.[1])
    .filter(Boolean)
    .map(Number);
  return days.length ? Math.max(...days) : undefined;
}

export function parseDay(arg: string | undefined, fallback: number | undefined): number {
  const day = arg !== undefined ? Number(arg) : fallback;
  if (!day || !Number.isInteger(day) || day < 1 || day > 25) {
    console.error("Please pass a valid day number, e.g. `npm run new 3`.");
    process.exit(1);
  }
  return day;
}
