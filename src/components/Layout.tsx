import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { profile } from '../content/profile'
import styles from './Layout.module.css'

/** Home-page sections are `/#id` links; `page: true` items are separate routes. */
const navItems = [
  { label: './work', to: '/#work' },
  { label: './projects', to: '/projects', page: true },
  { label: './competitive', to: '/#cp' },
  { label: './about', to: '/#about' },
]

/** Scrolls to `#id` after navigation (e.g. /projects → /#about), or to the top on a new page. */
function useScrollToHash() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
}

export function Layout() {
  useScrollToHash()

  return (
    <div className="container">
      <header className={styles.header}>
        <Link to="/" className={styles.logo}>
          ~/todd-chaney<span className={styles.prompt}>$</span>
        </Link>
        <nav aria-label="Main" className={styles.nav}>
          {navItems.map((item) =>
            item.page ? (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
              >
                {item.label}
              </NavLink>
            ) : (
              <Link key={item.to} to={item.to} className={styles.navLink}>
                {item.label}
              </Link>
            ),
          )}
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <span>built with React + TypeScript · deployed by GitHub Actions</span>
        <span className={styles.footerLinks}>
          {profile.links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </span>
      </footer>
    </div>
  )
}
