import { useState } from 'react'
import { projects } from '../content/projects'
import type { Project, ProjectKind } from '../types'
import styles from './Projects.module.css'

type Filter = 'all' | 'featured' | ProjectKind

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'all' },
  { id: 'featured', label: '★ featured' },
  { id: 'work', label: 'work' },
  { id: 'personal', label: 'personal' },
  { id: 'learning', label: 'learning' },
  { id: 'school', label: 'school' },
]

function matches(p: Project, f: Filter) {
  if (f === 'all') return true
  if (f === 'featured') return !!p.featured
  return p.kind === f
}

/** Groups projects by year, newest first, keeping list order within a year. */
function groupByYear(list: Project[]) {
  const groups = new Map<number, Project[]>()
  for (const p of [...list].sort((a, b) => b.year - a.year)) {
    groups.set(p.year, [...(groups.get(p.year) ?? []), p])
  }
  return [...groups.entries()]
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>('all')
  const groups = groupByYear(projects.filter((p) => matches(p, filter)))

  return (
    <>
      <section className={styles.intro}>
        <p className={`mono ${styles.command}`}>$ ls -la ~/projects | sort -r --by year</p>
        <h1 className={styles.title}>Projects</h1>
        <p className={styles.lead}>
          Everything I've built, tinkered with, or learned from: work, side projects and coursework.{' '}
          <span className={styles.star}>★</span> marks the ones highlighted on the home page.
        </p>
      </section>

      <div className={styles.filters} role="group" aria-label="Filter projects">
        <span className={styles.flag}>--filter</span>
        {filters.map((f) => {
          const active = f.id === filter
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              className={`${styles.chip} ${active ? styles.chipActive : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label} <span className={styles.count}>{projects.filter((p) => matches(p, f.id)).length}</span>
            </button>
          )
        })}
      </div>

      <div className={styles.list} aria-live="polite">
        {groups.map(([year, items]) => (
          <section key={year} className={styles.year}>
            <h2 className={styles.yearLabel}>{year}</h2>
            {items.map((p) => (
              <article key={p.name} className={styles.row}>
                <div className={styles.period}>{p.period}</div>
                <div className={styles.nameCol}>
                  <h3 className={styles.name}>
                    {p.featured && (
                      <span className={styles.star}>
                        ★ <span className="visually-hidden">featured: </span>
                      </span>
                    )}
                    {p.name}
                  </h3>
                  <div className={styles.kind}>
                    {p.kind}
                    {p.org && ` · ${p.org}`}
                  </div>
                </div>
                <p className={styles.summary}>{p.summary}</p>
                <ul className={`tags ${styles.tags}`} aria-label="Technologies">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className={styles.link}>
                  {p.href ? (
                    <a href={p.href} aria-label={`${p.name} repository`}>
                      repo →
                    </a>
                  ) : (
                    <span className={styles.private}>private</span>
                  )}
                </div>
              </article>
            ))}
          </section>
        ))}
      </div>
    </>
  )
}
