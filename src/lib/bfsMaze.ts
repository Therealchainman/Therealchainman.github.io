/**
 * Breadth-first search on a random grid maze.
 *
 * `buildMaze` generates walls from a seed, runs BFS from `start` until `goal` is
 * reached, and records the visit order plus the shortest path, so the UI can
 * replay the search one step at a time.
 */

export interface Maze {
  cols: number
  rows: number
  wall: boolean[]
  start: number
  goal: number
  /** Cells in the order BFS visited them. */
  order: number[]
  /** cell → position in `order`, or -1 if never visited. */
  visitIndex: Int32Array
  /** Shortest path from start to goal, inclusive. */
  path: number[]
  /** cell → position in `path`, or -1. */
  pathIndex: Int32Array
}

const WALL_DENSITY = 0.28

/** Small deterministic PRNG (LCG) so a seed always gives the same maze. */
function rng(seed: number): () => number {
  let s = seed >>> 0
  return () => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0
    return s / 4294967296
  }
}

function bfs(cols: number, rows: number, wall: boolean[], start: number, goal: number) {
  const n = cols * rows
  const parent = new Int32Array(n).fill(-1)
  const seen = new Uint8Array(n)
  const order = [start]
  const queue = new Int32Array(n)
  let head = 0
  let tail = 0
  queue[tail++] = start
  seen[start] = 1

  while (head < tail && !seen[goal]) {
    const u = queue[head++]
    const x = u % cols
    const y = (u - x) / cols
    const next = [
      x + 1 < cols ? u + 1 : -1,
      x > 0 ? u - 1 : -1,
      y + 1 < rows ? u + cols : -1,
      y > 0 ? u - cols : -1,
    ]
    for (const v of next) {
      if (v < 0 || wall[v] || seen[v]) continue
      seen[v] = 1
      parent[v] = u
      order.push(v)
      queue[tail++] = v
    }
  }

  if (!seen[goal]) return null
  const path: number[] = []
  for (let c = goal; c !== -1; c = parent[c]) path.push(c)
  path.reverse()
  return { order, path }
}

export function buildMaze(seed: number, cols = 28, rows = 16): Maze {
  const n = cols * rows
  const start = Math.floor(rows / 2) * cols + 1
  const goal = (Math.floor(rows / 2) - 1) * cols + (cols - 2)
  const random = rng(seed)

  // Retry until the goal is reachable; with 28% walls this takes one or two tries.
  for (;;) {
    const wall = Array.from({ length: n }, () => random() < WALL_DENSITY)
    wall[start] = false
    wall[goal] = false
    const result = bfs(cols, rows, wall, start, goal)
    if (!result) continue

    const visitIndex = new Int32Array(n).fill(-1)
    result.order.forEach((cell, i) => (visitIndex[cell] = i))
    const pathIndex = new Int32Array(n).fill(-1)
    result.path.forEach((cell, i) => (pathIndex[cell] = i))

    return { cols, rows, wall, start, goal, ...result, visitIndex, pathIndex }
  }
}

export type CellState = 'empty' | 'wall' | 'endpoint' | 'visited' | 'frontier' | 'path'

/** How many cells BFS reveals per animation tick. */
export const CELLS_PER_TICK = 3
/** Recently visited cells drawn as the bright "frontier". */
const FRONTIER_WIDTH = 18

/** Total ticks to animate the search and then trace the path. */
export function totalTicks(maze: Maze): number {
  return Math.ceil(maze.order.length / CELLS_PER_TICK) + maze.path.length
}

/** What to draw for every cell after `tick` animation steps. */
export function snapshot(maze: Maze, tick: number) {
  const visited = Math.min(maze.order.length, tick * CELLS_PER_TICK)
  const searchTicks = Math.ceil(maze.order.length / CELLS_PER_TICK)
  const pathShown = Math.max(0, tick - searchTicks)

  const cells: CellState[] = new Array(maze.wall.length)
  for (let i = 0; i < cells.length; i++) {
    if (maze.wall[i]) cells[i] = 'wall'
    else if (i === maze.start || i === maze.goal) cells[i] = 'endpoint'
    else if (maze.pathIndex[i] !== -1 && maze.pathIndex[i] < pathShown) cells[i] = 'path'
    else if (maze.visitIndex[i] !== -1 && maze.visitIndex[i] < visited)
      cells[i] = maze.visitIndex[i] >= visited - FRONTIER_WIDTH ? 'frontier' : 'visited'
    else cells[i] = 'empty'
  }

  return {
    cells,
    visited,
    /** Edges in the path traced so far, or null before tracing starts. */
    pathLength: pathShown > 0 ? Math.min(pathShown, maze.path.length) - 1 : null,
  }
}
