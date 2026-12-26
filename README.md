# therealchainman.github.io

Personal portfolio: https://therealchainman.github.io

React + TypeScript + Vite, deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Develop

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run lint
```

## Editing content

All text lives in `src/content/`, so updating the site rarely means touching components.

| File | What it holds |
|---|---|
| `profile.ts` | Name, headline, bio, links, photo path |
| `experience.ts` | Roles, bullets, stats, education |
| `projects.ts` | Every project. `featured: true` shows it on the home page; all of them appear on `/projects`. An optional `diagram` gives the first featured project the wide spotlight card. |
| `competitive.ts` | Current contest ratings and the solved-problems summary |
| `about.ts` | About text and the bookshelf |

**Images:** the avatar is `public/images/avatar.webp` (384×384). The link-preview image is
`public/og-image.jpg`; the favicons are `public/favicon-16.png` / `favicon-32.png`, plus
`apple-touch-icon.png`. Replace them with files of the same size to change them.

## Routing on GitHub Pages

Pages are `/` and `/projects` (React Router). GitHub Pages has no server-side routing, so
`npm run build` copies `index.html` to `404.html`; a refresh on `/projects` loads the app,
which then renders the right page.
