# Portfolio Site Plan

Live at https://therealchainman.github.io (Vite + React + TypeScript on GitHub Pages).

## 1. What the site should say

One idea, repeated in every section:

> **A software engineer who loves solving problems, is fascinated by everything
> computing, and never stops learning.**

Each section is evidence for that idea:

| Claim | Evidence |
|---|---|
| Solves hard problems | Importal matching engine (MILP + LLM agent); GM map-matching rewrite (90% faster) |
| Fascinated by computing | Range of work: distributed Spark, optimization solvers, LLM agents, Chrome extensions, local AI |
| Keeps learning | 4,000+ algorithm write-ups since 2021, LeetCode 2300, a personal learning system built from four repos |

## 2. Site structure

**Two pages** (decided: direction C, "algorithm hero"):

- **`/` home:** a scrolling page with sections: hero with a live BFS maze, experience,
  *highlighted* projects (handpicked), competitive programming, about.
- **`/projects`:** every project, grouped by year, filterable by kind
  (featured / work / personal / learning / school).

Both read from one `projects.ts`. Each entry has `featured: boolean`. Home shows
the featured ones; `/projects` shows all. Adding a project = adding an entry.

Routing: React Router (`BrowserRouter`), with `index.html` copied to `404.html` at
build time so a refresh on `/projects` works on GitHub Pages. Later, per-project pages
(`/projects/<slug>`) can be added the same way.

```
┌──────────────────────────────────────────────┐
│ ~/todd-chaney$   ./work ./projects ./about │  top nav
├──────────────────────────────────────────────┤
│ 1. Hero                                      │
│ 2. Experience                                │
│ 3. Highlighted projects  → /projects         │
│ 4. Competitive Programming                   │
│ 5. About                                     │
│ 6. Contact / footer                          │
└──────────────────────────────────────────────┘
```

### 1. Hero
- Name, plus a one-line title: *Software Engineer · Founding Engineer at Importal*.
- Two or three sentences in your own words: likes solving problems, fascinated by
  computing, enjoys learning.
- Buttons: GitHub, LinkedIn, clist.by. No public email.
- Optional: a small live touch, such as a typed line or a tiny algorithm animation,
  to show the interest in computing without saying it.

### 2. Experience
A timeline with **3–4 highlight bullets per role**, not the full résumé.

**Founding Engineer, Importal** (Oct 2024 – present)
- Built a US/Canada engine that matches customs declarations to commercial invoices
  line by line, using a SCIP-based MILP solver plus an LLM agent for ambiguous cases.
  It is the basis for automated duty and classification audits.
- Built production LangGraph workflows for document parsing (Textract OCR + LLMs) and
  audit automation, with parallel execution, branch-level reruns and distributed workers.
- Built distributed pipelines across Python workers and TypeScript services
  (MongoDB, BullMQ, Redis, Bedrock/Azure/OpenAI), with dedup, coalescing and
  stale-rebuild safeguards.
- Built high-density React/MUI/TanStack Table review interfaces for brokers.
- Tags: Python · TypeScript · React · LangGraph · SCIP/MILP · MongoDB · Redis · AWS

**ADAS Mapping Software Engineer, General Motors** (Jul 2020 – Aug 2024)
- Rewrote the core map-matching algorithm in Scala: **90% faster**.
- Migrated **2 TB** of telemetry from on-prem to cloud in **under 3 hours**.
- Improved distributed Spark write performance by **up to 95%** (Spark Operator on
  K8s, S3 Magic Committer, partitioning).
- Tags: Spark · Scala · Kubernetes · Delta Lake · Databricks · Azure Synapse · SQL

**Education:** B.A. Physics and Applied Mathematics, UC Berkeley, 2020.

### 3. Projects
Cards in a grid. Each card has a title, a one-sentence problem→solution description,
tech tags, links (repo/demo), and optionally an image or GIF.

Featured:

1. **The learning system**, a flagship personal project that bundles four repos into
   one story about how you learn:
   - `archive-cp`: 4,000+ problem write-ups with C++ solutions (983 commits since 2021)
   - `reference-cp`: canonical algorithm / data-structure reference
   - `brain-cp`: personal, AI-agent-friendly knowledge base of insights
   - `recall`: Q&A flashcards with an agent-friendly CLI and a study web app
   - `scripts-cp`: visualizations and animations that build intuition
2. **CSES Problem Selector**: React + TypeScript Chrome extension that tracks solved
   CSES problems and picks random unsolved ones.
3. **Local Scribe**: Django web app that records or uploads audio/video and
   transcribes it locally with Whisper. No API keys.
4. **This site**: React + TypeScript, deployed by GitHub Actions.

Projects are a **curated "highlighted" list**: only work where you were a significant
contributor. Adding one means adding an entry to `projects.ts`.

The Importal matching engine is described **at a high level only** (decided): the
problem, the approach (constraint solver + LLM agent) and the outcome. No code and no
proprietary details.

### 4. Competitive Programming
This section separates the site from typical portfolios.

- **Rating cards** (from clist.by, Dec 2026):

  | Platform | Rating | Contests |
  |---|---|---|
  | LeetCode | **2300** | 196 |
  | CodeChef | 2001 | 8 |
  | Codeforces | 1741 | 52 |
  | AtCoder | 1274 | 48 |

- **Headline stats:** 4,000+ problems written up · solving since 2021 · platforms
  covered (LeetCode, Codeforces, AtCoder, CSES, Advent of Code, Hacker Cup, ICPC/USACO
  sets, …).
- Links: clist.by profile, `archive-cp` on GitHub.
- Later: a **featured solutions** strip with 3–5 favourite problems, each with a short
  explanation of the key insight. This shows how you think, not just a number.

**Keeping ratings fresh:** start with a hand-edited `ratings.ts` file. Later, add a
scheduled GitHub Action (weekly) that pulls ratings from the Codeforces, AtCoder and
LeetCode public endpoints (or the clist API with a key stored as a repo secret),
writes JSON and redeploys. No backend needed.

### 5. About
A warmer, personal section:

- In your own time you read a lot. Favourite series: **Harry Potter** (the favourite
  of all), *Red Rising*, *The Three-Body Problem*, *The First Law*, *The Lord of the
  Rings*.
- You enjoy a good board game.
- Display idea: a small bookshelf of book spines or covers, with Harry Potter
  visually featured.

### 6. Contact / footer
- GitHub, LinkedIn, clist.by. **Email is not shown publicly** (decided).

## 3. How it's built

**Content lives in typed data files, separate from components**, so updating the site
means editing data, not JSX:

```
src/
  content/
    profile.ts        name, tagline, links
    experience.ts     roles + bullets + tags
    projects.ts       project cards
    ratings.ts        CP ratings and stats
    about.ts          books, interests
  components/
    Nav.tsx  Hero.tsx  Experience.tsx  ProjectCard.tsx
    Projects.tsx  CompetitiveProgramming.tsx  About.tsx  Footer.tsx
  types.ts            Project, Role, Rating interfaces
public/
  images/             project screenshots / GIFs
```

**Styling:** plain CSS with custom properties (design tokens), or CSS Modules. No UI
framework needed for a site this size, and it keeps the bundle small.

**Visual direction (decided): computers.** Terminals, monospace type, and algorithms
visibly running (BFS, Dijkstra, sieve, quicksort, Game of Life). Five mockup
directions are on the design canvas:
https://claude.ai/artifact/4r9iwM3Q8cYfF7Wj8C2hqt

**Quality bar:**
- Responsive (mobile first; recruiters often open LinkedIn links on phones)
- Accessible (semantic HTML, focus states, alt text, good contrast)
- `<meta>` description + Open Graph image, so the LinkedIn link preview looks good
- Lighthouse 95+ across the board

## 4. Build order

| Phase | Deliverable |
|---|---|
| 1 | Content data files + types; Hero, Experience, Footer. Shippable. |
| 2 | Projects grid with the five cards above |
| 3 | Competitive Programming section (static ratings) |
| 4 | About section with the bookshelf |
| 5 | Polish: nav, dark/light toggle, OG image, mobile pass |
| Later | Automated ratings refresh; featured solutions; project deep-dive pages; custom domain |

Each phase is one push, so the live site improves step by step.

## 5. Decisions so far

- Email is not public.
- Importal engine: high-level description only.
- Local document parsing agent: not included (not finished).
- Résumé: used as the content source; no PDF hosted on the site.
- Projects: curated highlights on home, full list on `/projects`, one `featured` flag.
- Layout: direction C.

## 6. Open questions

1. **LinkedIn URL:** the old site used `linkedin.com/in/todd-chaney`. Is that still right?
2. **Photo:** include a headshot, or keep it text-only?
3. **Ratings:** show current ratings, max ratings, or both?
4. **Board games:** any favourites to name?
