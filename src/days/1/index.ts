import { lines } from "../../utils/index.ts";

function getMultipliedIds(data: string[], start: number, end?: number) {
  const counts: Map<string, number> = new Map();

  data.forEach((id) => {
    counts.set(id, (counts.get(id) || 0) + 1)
  });

  const result =  [...counts.entries()]
    .sort( ([,a], [,b]) => b - a)
    .slice(start, end)
    .map(([a,]) => parseInt(a)) 
    .reduce((prev, curr) => prev * curr, 1)

  return result
}

export function part1(input: string): number {
  const data = lines(input);

  const result = getMultipliedIds(data, 0, 3)

  return result;

}

export function part2(input: string): number | string {
  const data = lines(input);
  
  const result = getMultipliedIds(data, -3)

  return result;
}
