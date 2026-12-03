import { lines } from "../../utils/index.ts";

type Coordinate = {
  x: number,
  y: number
}

const TREE = '#'
const SOIL = '.'

type Cell = typeof TREE | typeof SOIL
class Grid {
  readonly rows: Cell[][]
  readonly width: number
  readonly height: number

  constructor(input: string) {
    this.rows = lines(input).map(line => line.split('') as Cell[])
    this.width = this.rows[0].length
    this.height = this.rows.length
  }

  getCell(coordinate: Coordinate) {
    return this.rows[coordinate.x][coordinate.y]
  }

  isTree(coordinate: Coordinate): boolean {
    return this.getCell(coordinate) === TREE 
  }

  isWithinBondaries(coordinate: Coordinate) {
    return ((coordinate.x <= this.height - 1) && (coordinate.y <= this.width - 1))
  }

  // corner1 is always top left
  // corner2 is on the right of corner1, at the same or lower height
  isSquare(corner1: Coordinate, corner2: Coordinate): boolean {
    const delta = {x: corner2.x - corner1.x, y: corner2.y - corner1.y}
    const corner3 = {x: corner1.x + delta.y, y: corner1.y - delta.x}
    const corner4 = {x: corner2.x + delta.y, y: corner2.y - delta.x}

    if (!this.isWithinBondaries(corner3) || !this.isWithinBondaries(corner4)) {
      return false
    }

    const result = (this.isTree(corner3) && this.isTree(corner4))

    return result
  }
}

export function solve(input: string, orthogonal: boolean): number {
  const grid = new Grid(input)

  const foundTrees: Coordinate[] = []
  let totalSquares = 0

  grid.rows.forEach((row, x) => {
    row.forEach((cell, y) => {
      if (cell === TREE) {
        const newTree: Coordinate = {x, y}
        const squares = foundTrees.filter(tree => tree.y < newTree.y)
          .map(tree => grid.isSquare(tree, newTree))
          .filter(value => value === true)
          .length

        totalSquares += squares

        foundTrees.push(newTree)
      }
    })

    if (orthogonal) {
      // Reset the array
      foundTrees.length = 0
    }
  })

  return totalSquares
}

export function part1(input: string): number {
  return solve(input, true)
}

export function part2(input: string): number {
  return solve(input, false)
}
