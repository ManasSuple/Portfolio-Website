# Manas Suple — Portfolio Website

A minimal, editorial single-page developer portfolio built with **Next.js 15 (App Router + Turbopack)**, **React 19**, **Tailwind CSS v4**, and **Lucide React**. Designed around a warm dot-grid canvas (`#F5F5F3`), crisp typography (`Plus Jakarta Sans` + `JetBrains Mono`), and tactile interactive sections.

---

## Sections & Interactive Features

- **Floating Navbar (`Navbar.jsx`)** — Centered dark glass pill navigation on desktop with a responsive dropdown menu on mobile viewports.
- **00 · Hero & About (`Hero.jsx`)** — Availability badge, location, editorial headline, bio, one-click email clipboard copy, GitHub link, and PDF resume viewer.
- **01 · Tools & Execution Trace (`TechStackTrace.jsx`)** — Interactive CLI-inspired stack inspector across Backend & AI, Frontend & Design, Databases & Storage, and Cloud & Workflow, complete with collapsible steps and trace replay.
- **02 · Roles & Experience (`ExperienceCarousel.jsx`)** — Horizontal snap-scrolling file-folder carousel (`DossierCarousel.jsx`) with scroll progress bar and arrow controls.
- **03 · Education (`EducationCarousel.jsx`)** — Academic dossier carousel sharing the same file-folder layout for degrees, coursework, and milestones.
- **04 · Featured Projects (`FeaturedProjects.jsx`)** — Textured project sleeves that expand into a detailed preview and system architecture breakdown drawer.
- **05 · Certifications & Highlights (`BeyondCodeDeck.jsx`)** — Contrasting dark stage with an interactive 3D stacked card deck that supports click-to-cycle and fan-out grid views.
- **Footer (`Footer.jsx`)** — Closing quote, live Mumbai (`Asia/Kolkata`) IST clock, social links, clipboard email copy, back-to-top anchor, and oversized kinetic wordmark.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js `15.5.9` (App Router, Turbopack) |
| UI Library | React `19.1.1` / React DOM `19.1.1` |
| Styling | Tailwind CSS `4.3.3` (`@tailwindcss/postcss`), PostCSS, Autoprefixer |
| Icons | `lucide-react` |
| Fonts | `Plus Jakarta Sans` & `JetBrains Mono` via `next/font/google` |

---

## Project Structure

```text
Portfolio-Website-main/
├── README.md
└── my-app/
    ├── package.json
    ├── next.config.js
    ├── postcss.config.js
    ├── public/
    │   ├── MANAS-RESUME-UPDATED.pdf
    │   ├── portfolio.svg
    │   └── images/
    │       ├── articles/          # Certificate & credential images
    │       ├── profile/
    │       └── projects/          # Project preview screenshots
    └── src/
        ├── app/
        │   ├── globals.css        # Tailwind v4 theme tokens & utilities
        │   ├── layout.js          # Root layout, fonts & metadata
        │   └── page.js            # Main portfolio page composition
        ├── components/
        │   ├── Navbar.jsx
        │   ├── Hero.jsx
        │   ├── TechStackTrace.jsx
        │   ├── DossierCarousel.jsx
        │   ├── ExperienceCarousel.jsx
        │   ├── EducationCarousel.jsx
        │   ├── FeaturedProjects.jsx
        │   ├── BeyondCodeDeck.jsx
        │   └── Footer.jsx
        └── data/
            └── portfolio.js       # Single source of truth for all content
```

---

## Getting Started

### Prerequisites

- **Node.js** `v20+` (tested on `v22.11.0`)
- **npm**

### Local Development

```bash
git clone <your-repo-url>
cd my-app
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts (run inside `my-app/`)

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server with Turbopack |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Serves the production build |
| `npm run lint` | Runs Next.js ESLint checks |

---

## Customizing Content

All portfolio copy, links, tech stack layers, experience entries, education history, projects, and certificate cards are managed in one file:

- [`my-app/src/data/portfolio.js`](my-app/src/data/portfolio.js)

Static images and the resume PDF live in:

- [`my-app/public/images/`](my-app/public/images/)
- [`my-app/public/MANAS-RESUME-UPDATED.pdf`](my-app/public/MANAS-RESUME-UPDATED.pdf)

---

## Deployment

The Next.js application lives in the `my-app/` subdirectory:

1. Push changes to your GitHub repository.
2. Import the repository in **Vercel** (or your hosting provider of choice) and set the **Root Directory** to `my-app`.
3. Deploy using the default Next.js build settings (`npm run build`).
