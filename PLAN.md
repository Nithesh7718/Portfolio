# Signal Trace v2 — Editorial Paper Refactor Plan

## Direction & Change List
Refactor the existing Next.js "Signal Trace" portfolio from a dark-only layout into a warm editorial paper-first site inspired structurally by problem-first engineering portfolios, while preserving the scroll-drawn SVG trace spine and pulsing nodes.

1. **Dual Theme (Warm Paper Default + Dark Toggle)**
   - Default to `#EEEAE2` paper background, `#111216` ink, and vivid signal orange (`#FF4D1C` / `#C7330A` for AA small text), dropping lime.
   - Keep `#08090c` dark mode as a persisted toggle respecting `prefers-color-scheme` on first visit, initialized before hydration via an inline `<head>` script with zero FOUC.
   - Re-tune SVG trace spine, noise grain overlay, and soft glows per theme via CSS variables.

2. **Hero Rebuild**
   - Viewport-spanning fluid `"Nithesh B S"` wordmark with masked per-letter reveal and subtle scan/glitch pass on accent letters.
   - Subline `"Full-stack & AI systems builder. B.Tech IT, 2028."` + status pill `"Open to internships (remote / on-site)"`.
   - Monospace terminal `whoami` card typing in once (clickable to `/whoami.json`), plus masked cutout portrait (`/portrait-cutout.webp`) surrounded by pointer-reactive floating tech tags (`Next.js`, `FastAPI`, `Gemini`, `PostgreSQL`, `n8n`, `RAG`) and a hover-pausable hero marquee ticker.
   - Keep R3F signal field subtle on desktop and hidden on mobile/low-power/reduced-motion.

3. **Problem-First Flagship Storytelling & Top-Level Routes**
   - Update Flagship scenes (`FounderSignal`, `NER-SHIELD`, `The Terminal Paradox`, `WebEDX`) to display `Before`, `What I built`, and **three big stat counters** (annotated with verification TODOs; never `"patented"`).
   - Add dedicated top-level routes (`/foundersignal`, `/ner-shield`, `/terminal-paradox`, `/webedx`) with `Before / What I built`, 3-stat row, animated SVG architecture diagram (+ placeholder slot), stack chips, `"What I'd do next"`, prev/next links, and View Transitions morphing. Redirect `/work/[slug]` to the new canonical routes and update `sitemap.ts`.
   - Expose all 4 routes under a `"Flagships"` group in `Navbar` alongside a live nav scroll-progress indicator.

4. **Skills, Selected Work Index, Credentials, FAQ & Contact**
   - **Skills**: Replace grid/marquee with grouped editorial lists (`Frontend`, `Backend & Data`, `AI & Automation`, `Foundations`) led by a personal engineering sentence.
   - **Selected Work Index**: Add dynamic count badges on filter chips and convert grid cards into editorial index rows with a cursor-following floating preview image on desktop.
   - **Credentials**: Lead with 3 compact headline cards (`3 patent applications filed`, `2 publications`, `NPTEL Top 2%`) before the timeline and collapsed certifications.
   - **Quick Answers & Contact**: Add a 4-item `"Quick answers"` section mirrored as `FAQPage` JSON-LD; add optional `"Company or team"` field and `"Goes straight to my inbox."` note to the contact form while keeping Resend + `mailto:` fallback.

5. **Motion Polish**
   - Use `(01) Label` monospace numbering on section headers, replace fade-only reveals with masked/clip-path reveals, and preserve full `prefers-reduced-motion` support.
