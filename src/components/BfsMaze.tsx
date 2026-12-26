import { useEffect, useState } from 'react'
import { buildMaze, snapshot, totalTicks, type Maze } from '../lib/bfsMaze'
import { usePrefersReducedMotion } from '../lib/usePrefersReducedMotion'
import styles from './BfsMaze.module.css'

const TICK_MS = 45
/** Ticks to hold the finished path before moving on to the next maze. */
const HOLD_TICKS = 25

/** buildMaze is deterministic per seed; cache the latest one so each tick doesn't rebuild it. */
let cached: { seed: number; maze: Maze } | null = null
function mazeFor(seed: number): Maze {
  if (cached?.seed !== seed) cached = { seed, maze: buildMaze(seed) }
  return cached.maze
}

interface Run {
  seed: number
  tick: number
}

/** One animation step: advance the search, or start a new maze once the last one has been shown. */
function advance(run: Run): Run {
  return run.tick > totalTicks(mazeFor(run.seed)) + HOLD_TICKS
    ? { seed: run.seed + 1, tick: 0 }
    : { seed: run.seed, tick: run.tick + 1 }
}

/** Animated breadth-first search on a random maze. */
export function BfsMaze() {
  const reducedMotion = usePrefersReducedMotion()
  const [run, setRun] = useState<Run>({ seed: 7, tick: 0 })
  const [playing, setPlaying] = useState(true)
  const animating = playing && !reducedMotion

  useEffect(() => {
    if (!animating) return
    const id = setInterval(() => setRun(advance), TICK_MS)
    return () => clearInterval(id)
  }, [animating])

  const maze = mazeFor(run.seed)
  const end = totalTicks(maze)
  const { cells, visited, pathLength } = snapshot(maze, reducedMotion ? end : Math.min(run.tick, end))

  const newMaze = () => {
    setRun((r) => ({ seed: r.seed + 1, tick: 0 }))
    setPlaying(true)
  }

  return (
    <figure className={styles.panel}>
      <div className={styles.toolbar}>
        <span className={styles.file}>bfs.ts</span>
        <span className={styles.caption}>
          shortest path · {maze.cols}×{maze.rows} grid
        </span>
        <span className={styles.spacer} />
        {!reducedMotion && (
          <button type="button" className={styles.button} onClick={() => setPlaying((p) => !p)}>
            {playing ? 'pause' : 'play'}
          </button>
        )}
        <button type="button" className={styles.button} onClick={newMaze}>
          new maze
        </button>
      </div>
      <div
        className={styles.grid}
        style={{ gridTemplateColumns: `repeat(${maze.cols}, minmax(0, 1fr))` }}
        role="img"
        aria-label="Breadth-first search exploring a maze, then tracing the shortest path"
      >
        {cells.map((state, i) => (
          <div key={i} className={`${styles.cell} ${styles[state]}`} />
        ))}
      </div>
      <figcaption className={styles.stats}>
        <span>
          visited <strong className={styles.visitedCount}>{visited}</strong>
        </span>
        <span>
          path <strong className={styles.pathCount}>{pathLength ?? '—'}</strong>
        </span>
        <span>O(V + E)</span>
      </figcaption>
    </figure>
  )
}
