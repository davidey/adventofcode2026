# Advent of Code 2026 — TypeScript

One folder per day under `src/days/N/`, run with [tsx](https://tsx.is), tested with [Vitest](https://vitest.dev).

## Setup (once)

```bash
npm install
cp .env.example .env   # optional: add your AoC session cookie for auto-downloading inputs
```

## Daily workflow

```bash
npm run new            # scaffold today's day (or: npm run new 5)
```

This creates:

```
src/days/5/
  index.ts        ← write part1() and part2() here
  index.test.ts   ← put the example answers from the puzzle here
  example.txt     ← paste the puzzle's example input
  input.txt       ← your input (auto-downloaded if AOC_SESSION is set; git-ignored)
```

Then:

```bash
npm run day -- --example   # run latest day against example.txt
npm run day                # run latest day against input.txt
npm run day 5 -- --part 2  # a specific day / part
npm run watch 5            # re-run on every save
npm test                   # run all example tests
npm run test:watch         # tests in watch mode
```

Puzzles unlock at midnight US Eastern — 14:00 in Tokyo.

## Helpers

`src/utils/index.ts` has small parsing helpers (`lines`, `blocks`, `ints`, `grid`, `sum`, `DIRS4`, `DIRS8`, `gcd`, `lcm`). Add your own as patterns repeat.

## Session cookie

Log in at adventofcode.com → DevTools → Application → Cookies → copy the `session` value into `.env`. It's git-ignored; don't commit it. Per AoC's rules, `input.txt` files are git-ignored too.
