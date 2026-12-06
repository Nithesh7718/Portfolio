# Nithesh B S — Signal Trace Portfolio

An editorial, motion-driven portfolio built with **Next.js (App Router)**, **TypeScript (strict)**, **Tailwind CSS**, **Framer Motion**, **GSAP + ScrollTrigger**, **Lenis**, and **React Three Fiber + drei**. Features a warm paper (`#EEEAE2`) default palette with a zero-flash persisted dark mode toggle (`#08090c`).

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Create production build
- `npm run start` — Serve production build locally
- `npm run typecheck` — Run `tsc --noEmit` in strict mode

## Routes

- `/` — Main Signal Trace landing page
- `/foundersignal`, `/ner-shield`, `/terminal-paradox`, `/webedx` — Dedicated flagship case study pages
- `/work/[slug]` — Permanent redirects to the canonical top-level project routes
- `/whoami.json` — Static JSON profile payload linked from the hero terminal card
- `/api/contact` — Validated POST contact relay (Resend with automatic `mailto:` fallback)

## Environment Variables

Configure these in `.env.local` (locally) and in Vercel Project Settings (production):

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical production URL without trailing slash, used for canonical metadata, OpenGraph, `sitemap.xml`, `robots.txt`, and JSON-LD. |
| `RESEND_API_KEY` | Optional | Resend API key used by `POST /api/contact`. When unset, the endpoint validates input and returns a pre-filled `mailto:` fallback URL. |
| `RESEND_FROM` | Optional | Verified sender address in Resend (defaults to `Portfolio Signal <onboarding@resend.dev>`). |
| `CONTACT_TO` | Optional | Destination inbox (defaults to `nitheshbs.it@gmail.com`). |

## Swapping In Real Project Media & Assets

- **Portrait Cutout**: Replace `public/portrait-cutout.webp` with a transparent-background PNG/WebP cutout of your portrait.
- **Flagship Previews & Diagrams**:
  - Preview visuals: `public/projects/<slug>/preview.svg` (or update `previewImage` in `src/data/portfolio.ts`).
  - Architecture diagrams: place final SVG/PNG diagrams at `public/projects/<slug>/architecture.svg` and wire them inside `src/components/work/CaseStudyView.tsx`.
- **Archive Previews**: Replace `public/projects/archive/*.svg` with real screenshots for the Selected Work Index hover preview.
- **Resume**: Replace `public/resume.pdf` directly in `public/`.
