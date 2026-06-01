# Rahul Sahu — Portfolio

A personal portfolio website for **Rahul Sahu** (Data Analyst · Data Engineer), built with Next.js 16, React 19, Tailwind CSS v4, and Framer Motion.

Live sections: Hero, About, Experience, Projects, Skills, Credentials & Education, Contact.

---

## Tech stack

| Layer            | Choice                                   |
| ---------------- | ---------------------------------------- |
| Framework        | Next.js 16 (App Router, Turbopack)       |
| UI               | React 19 + TypeScript                    |
| Styling          | Tailwind CSS v4 (`@import "tailwindcss"`) |
| Animation        | Framer Motion                            |
| Icons            | lucide-react + inline brand SVGs         |
| Fonts            | Geist Sans + Geist Mono (via `next/font`) |

---

## Prerequisites

- **Node.js** 18.17+ (Node 20 LTS recommended)
- **npm** 9+ (comes with Node)
- A modern browser (Chrome / Edge / Firefox)

Check versions:

```powershell
node -v
npm -v
```

---

## Run locally

From the repo root:

```powershell
cd portfolio
npm install
npm run dev
```

The dev server prints:

```
▲ Next.js 16.2.7 (Turbopack)
- Local:   http://localhost:3000
- Network: http://<your-ip>:3000
```

Open <http://localhost:3000> in your browser. Edits to files under `app/` and `components/` hot-reload automatically.

### Available scripts

| Command          | What it does                                |
| ---------------- | ------------------------------------------- |
| `npm run dev`    | Start dev server (Turbopack) on port 3000   |
| `npm run build`  | Production build into `.next/`              |
| `npm run start`  | Serve the production build on port 3000     |
| `npm run lint`   | Run ESLint                                  |

### Use a different port

```powershell
npm run dev -- -p 4000
```

---

## Project structure

```
portfolio/
├─ app/
│  ├─ layout.tsx        # Root layout, fonts, global SEO metadata
│  ├─ page.tsx          # Composes all sections + animated background
│  └─ globals.css       # Tailwind v4 import, theme tokens, custom utilities
├─ components/
│  ├─ Navbar.tsx        # Sticky scroll-aware nav
│  ├─ Hero.tsx          # Headline, CTAs, social links
│  ├─ About.tsx         # Bio + stats grid
│  ├─ Experience.tsx    # Alternating timeline
│  ├─ Projects.tsx      # Featured projects with hover halo
│  ├─ Skills.tsx        # Categorised skill chips
│  ├─ Certifications.tsx# Microsoft certs + education
│  ├─ Contact.tsx       # Bento grid with email / phone / socials
│  └─ BrandIcons.tsx    # Inline GitHub / LinkedIn / LeetCode SVGs
├─ lib/
│  └─ data.ts           # Single source of truth for all resume content
└─ public/
   └─ Rahul_Sahu_DA_DE.pdf  # Resume PDF served at /Rahul_Sahu_DA_DE.pdf
```

---

## Updating content

All resume content lives in [`lib/data.ts`](lib/data.ts):

- `profile` — name, title, location, email, phone, social links, summary
- `stats` — the 4 quick-stat tiles in the About section
- `experience` — job entries (use `**bold**` inside bullets to highlight metrics)
- `projects` — featured project cards
- `skills` — categorised skill list (icons mapped in [`components/Skills.tsx`](components/Skills.tsx))
- `certifications` — title, code, issuer, date, credential URL
- `education` — degree, institution, dates, CGPA, coursework
- `nav` — anchor links shown in the navbar

To replace the resume PDF, drop a new file at `public/Rahul_Sahu_DA_DE.pdf` (same filename — keeps the existing download link working). Or update the path in `profile.resume`.

---

## Production build

```powershell
npm run build
npm run start
```

Then visit <http://localhost:3000>.

---

## Deploy to Vercel

The fastest path:

1. Push the `portfolio/` folder to a GitHub repo.
2. Go to <https://vercel.com/new>, import the repo, accept the defaults.
3. Vercel detects Next.js automatically — no config needed.

Or via CLI:

```powershell
npm i -g vercel
cd portfolio
vercel        # first deploy (preview)
vercel --prod # production deploy
```

---

## Troubleshooting

- **Port 3000 already in use** — stop the other process or run `npm run dev -- -p 4000`.
- **Module not found after editing imports** — stop the dev server (Ctrl+C) and run `npm install`, then `npm run dev`.
- **Lucide `Github` / `Linkedin` import errors** — those brand icons were removed in `lucide-react@1.x`. This project uses inline SVGs in [`components/BrandIcons.tsx`](components/BrandIcons.tsx) instead.
- **Stale styles** — delete the `.next/` folder and restart `npm run dev`.

---

## License

Personal portfolio. All resume content © Rahul Sahu.
