import { lines } from "../../utils/index.ts";

type Coordinate = {
  x: number,
  y: number
}

const TREE = '#'
const SOIL = '.'

type Cell = typeof TREE | typeof SOIL

type Grid = Cell[][]

function getGridCell(grid: Grid, coordinate: Coordinate): Cell {
  return grid[coordinate.x][coordinate.y]
}

function isTree(grid: Grid, coordinate: Coordinate): boolean {
  return getGridCell(grid, coordinate) === TREE
}

function isSquare(grid: Grid, topLeft: Coordinate, topRight: Coordinate): boolean {
  const sideLength = topRight.y - topLeft.y
  const bottomX = topLeft.x + sideLength

  // Guard
  // Check if the square fits inside the grid
  if ((grid.length - 1) < bottomX) return false

  const bottomLeft = {x: bottomX, y:topLeft.y}
  const bottomRight = {x: bottomX, y:topRight.y}

  const result =  (isTree(grid, bottomLeft) && isTree(grid, bottomRight))


  return result
}


export function part1(input: string): number | string {
  const grid: Grid = lines(input).map(line => line.split('') as Cell[])
  let totalSquares = 0

  grid.forEach((row, x) => {
    const foundTrees: Coordinate[] = []

    row.forEach((cell, y) => {
      if (cell === TREE) {
        const newTree: Coordinate = {x, y}
        const squares = foundTrees.map(tree => isSquare(grid, tree, newTree))
          .filter(value => value === true)
          .length

        totalSquares += squares

        foundTrees.push(newTree)
      }
    })
  })

  return totalSquares
}

export function part2(input: string): number | string {
  const data = lines(input);
  return 0;
}
