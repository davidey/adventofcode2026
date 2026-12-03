type Waypoint = "r" | "o" | "y" | "g" | "b" | "v";
type WaypointRecord = Record<Waypoint, number>
type WaypointDistances = Record<Waypoint, WaypointRecord>;

const WAYPOINT_SEQUENCE = "roygbv";

const waypoints = WAYPOINT_SEQUENCE.split('') as Waypoint[]
const totalWaypoints = waypoints.length
const waypointIds = {r: 0, o: 1, y: 2, g: 3, b: 4, v: 5}


// Distances from a waypoint to another, in a format like
// {
//   r: {r: 6, o: 1, y: 2, g: 3, b: 4, v: 5},
//   o: {r: 5, o: 6, y: 1, g: 2, b: 3, v: 4},
//   ...
// }
const waypointDistances = {} as WaypointDistances

waypoints.forEach(startWaypoint => {
  waypointDistances[startWaypoint] = waypoints.reduce((acc, endWaypoint) => {
    const distance = (totalWaypoints - ((waypointIds[startWaypoint] - waypointIds[endWaypoint]))) % totalWaypoints
                    || totalWaypoints

    return {
      ...acc,
      [endWaypoint]: distance
    }
  }, {} as WaypointRecord)
})

function getDistance(start: Waypoint, end: Waypoint): number {
  return waypointDistances[start][end];
}

export function part1(program: string): number {
  let totalDistance = 0
  let currentWaypoint: Waypoint = 'r'

  for (let i = 0; i < program.length; i++) {
    const nextWaypoint = program[i] as Waypoint
    const nextDistance = getDistance(currentWaypoint, nextWaypoint)

    totalDistance += nextDistance
    currentWaypoint = nextWaypoint
  }

  return totalDistance
}

export function part2(program: string): number {
  const waypointCounts = {r: 0, v: 0, b: 0, g: 0, y: 0, o: 0}
  // Waypoints ordered by max distance from the previous one, eg. rvbgyo
  const waypointsByDistance = [...waypoints.slice(1), waypoints[0]].reverse()
  const startingWaypoint = 'r' as Waypoint

  // Count each waypoint occurence in the program
  for (let i = 0; i < program.length; i++) {
    const waypoint = program[i] as Waypoint
    waypointCounts[waypoint] += 1
  }

  const result = waypointsByDistance
    .map( (waypoint): [Waypoint, number] => [waypoint, waypointCounts[waypoint]])
    .reduce((acc, [waypoint, count]) => {
      // Skip if there were no occurrencies of this waypoint
      if (count === 0) {
        return acc
      }

      const distance = getDistance(acc.prevWaypoint, waypoint) + ((count) - 1) * 6

      return {
        totalDistance: acc.totalDistance + distance,
        prevWaypoint: waypoint
      }
    }, {totalDistance: 0, prevWaypoint: startingWaypoint})
    .totalDistance

  return result
}
