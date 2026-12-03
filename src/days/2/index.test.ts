import { describe, expect, it } from "vitest";
import { part1, part2 } from "./index.ts";

describe("day 02", () => {
  it("part 1 — example", () => {
    expect(part1('')).toBe(0);
    expect(part1('r')).toBe(6);
    expect(part1('or')).toBe(6);
    expect(part1('vg')).toBe(9);
    expect(part1('vgg')).toBe(15);
    expect(part1('vggr')).toBe(18);
  });

  it("part 2 — example", () => {
    expect(part2('vrvbvg')).toBe(33);
    expect(part2('groovyyoyo')).toBe(55);
    expect(part2('roygbvroygbvroygbv')).toBe(103);
  });
});
