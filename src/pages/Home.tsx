import { Link } from 'react-router'
import { Avatar } from '../components/Avatar'
import { BfsMaze } from '../components/BfsMaze'
import { aboutLead, books } from '../content/about'
import { ratings, solvedSummary } from '../content/competitive'
import { education, experience } from '../content/experience'
import { profile } from '../content/profile'
import { projects } from '../content/projects'
import type { Project } from '../types'
import styles from './Home.module.css'

/** Rating bars are drawn relative to this. */
const RATING_SCALE = 2400

export function Home() {
  return (
    <>
      <Hero />
      <Experience />
      <HighlightedProjects />
      <Competitive />
      <About />
    </>
  )
}

function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroText}>
        <Avatar src={profile.photo} alt={profile.photoAlt} initials={profile.initials} />
        <p className={`mono ${styles.hello}`}>{'// hello, world'}</p>
        <h1 className={styles.name}>{profile.name}</h1>
        <p className={styles.headline}>{profile.headline}</p>
        <p className={styles.bio}>{profile.bio}</p>
        <div className={styles.actions}>
          {profile.links.map((l, i) => (
            <a key={l.href} href={l.href} className={i === 0 ? 'btn btn-primary' : 'btn'}>
              {i === 0 ? `${l.label} →` : l.label}
            </a>
          ))}
        </div>
      </div>
      <div className={styles.heroViz}>
        <BfsMaze />
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="work" className="section">
      <h2 className="section-label">01 / experience</h2>
      <div className={styles.roles}>
        {experience.map((role) => (
          <article key={role.company} className={styles.role}>
            <div className={`mono ${styles.period}`}>{role.period}</div>
            <div className={styles.roleBody}>
              <h3 className={styles.roleTitle}>
                {role.title} · {role.company}
              </h3>
              <p className={styles.blurb}>{role.blurb}</p>
              {role.bullets && (
                <ul className={styles.bullets}>
                  {role.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {role.stats && (
                <div className={styles.stats}>
                  {role.stats.map((s) => (
                    <div key={s.label} className={styles.stat}>
                      <div className={styles.statValue}>{s.value}</div>
                      <div className={styles.statLabel}>{s.label}</div>
                    </div>
                  ))}
                </div>
              )}
              <ul className="tags" aria-label="Technologies">
                {role.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <p className={`mono ${styles.education}`}>edu: {education}</p>
    </section>
  )
}

function kindLabel(p: Project) {
  return `${p.kind}${p.org ? ' · ' + p.org : ''}`.toUpperCase()
}

function HighlightedProjects() {
  const featured = projects.filter((p) => p.featured)
  const spotlight = featured.find((p) => p.diagram)
  const rest = featured.filter((p) => p !== spotlight)

  return (
    <section id="projects" className="section">
      <div className={styles.projectsHeader}>
        <div>
          <h2 className="section-label" style={{ marginBottom: 8 }}>
            02 / highlighted projects
          </h2>
          <p className={styles.note}>Handpicked work I've been a significant contributor to.</p>
        </div>
        <Link to="/projects" className={`mono ${styles.allLink}`}>
          view all {projects.length} projects →
        </Link>
      </div>

      <div className={styles.projectGrid}>
        {spotlight && (
          <article className={styles.spotlight}>
            <div className={styles.spotlightText}>
              <div className={`mono ${styles.kicker} ${styles.kickerFeatured}`}>FEATURED · {spotlight.org ?? spotlight.kind}</div>
              <h3 className={styles.spotlightTitle}>{spotlight.name}</h3>
              <p className={styles.muted}>{spotlight.summary}</p>
            </div>
            <pre className={styles.diagram} aria-label={`Diagram: how the ${spotlight.name} works`}>
              {spotlight.diagram}
            </pre>
          </article>
        )}
        {rest.map((p) => (
          <article key={p.name} className={styles.card}>
            <div className={`mono ${styles.kicker}`}>{kindLabel(p)}</div>
            <h3 className={styles.cardTitle}>
              {p.href ? (
                <a href={p.href} className={styles.cardLink}>
                  {p.name}
                </a>
              ) : (
                p.name
              )}
            </h3>
            <p className={styles.cardText}>{p.summary}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Competitive() {
  return (
    <section id="cp" className="section">
      <h2 className="section-label">03 / competitive programming</h2>
      <div className={styles.cp}>
        <div className={styles.cpSummary}>
          <div className={styles.bigNumber}>{solvedSummary.count}</div>
          <p className={styles.muted}>{solvedSummary.text}</p>
          <a href={solvedSummary.archive} className="mono" style={{ fontSize: 14 }}>
            browse archive-cp →
          </a>
        </div>
        <ul className={styles.ratings} aria-label="Current contest ratings">
          {ratings.map((r) => (
            <li key={r.platform}>
              <div className={styles.ratingRow}>
                <a href={r.href} className={styles.platform}>
                  {r.platform}
                </a>
                <span>
                  <strong className={styles.ratingValue}>{r.rating}</strong>
                  <span className={styles.faint}> · {r.contests} contests</span>
                </span>
              </div>
              <div className={styles.track} aria-hidden="true">
                <div className={styles.bar} style={{ width: `${Math.min(100, (r.rating / RATING_SCALE) * 100)}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function About() {
  const favorite = books.find((b) => b.favorite)
  const others = books.filter((b) => !b.favorite)

  return (
    <section id="about" className="section" style={{ paddingBottom: 64 }}>
      <h2 className="section-label">04 / about</h2>
      <div className={styles.about}>
        <div className={styles.aboutText}>
          <p className={styles.aboutLead}>{aboutLead}</p>
          <p className={styles.muted}>
            Favorite series: {favorite?.title} above all, then {others.map((b) => b.title).join(', ').replace(/, ([^,]*)$/, ' and $1')}.
          </p>
        </div>
        <div className={styles.shelf} role="img" aria-label={`Bookshelf: ${books.map((b) => b.title).join(', ')}`}>
          {books.map((b, i) => (
            <div
              key={b.title}
              className={styles.spine}
              style={{
                background: b.color,
                color: b.ink,
                height: b.favorite ? 260 : [220, 236, 208, 248][i % 4],
                width: b.favorite ? 64 : 52,
                fontWeight: b.favorite ? 700 : 400,
              }}
            >
              {b.favorite ? `★ ${b.title}` : b.title}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
