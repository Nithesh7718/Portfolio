# Architecture & Design Specification: Signal Trace Engineering Portfolio

## 1. System Intent & Goals
Signal Trace is a personal engineering portfolio and product showcase for **Nithesh B S** (B.Tech Information Technology, 2024–2028, CGPA 8.18). The platform positions Nithesh for web development, full-stack (Next.js, FastAPI, Node.js, React), and applied AI-integration internships and engineering collaborations.

### Primary Goals:
1. **Verifiable Proof of Work:** Every flagship project links directly to verifiable source code, live deployments, published papers (IJPREMS, IJEDR), and official Indian Patent Application references (DocSense `202641129116/IPINDIA`, EDITH `202541120436/IPINDIA`, WebEDX `202641060627/IPINDIA`).
   - *Acronym Definitions:*
     - **NPTEL:** National Programme on Technology Enhanced Learning (Ministry of Education / IIT Kharagpur, SWAYAM — Nithesh placed in Top 2% Elite in Cloud Computing).
     - **IJPREMS:** International Journal of Scientific Research in Engineering and Management (published research paper).
     - **IJEDR:** International Journal of Engineering Development and Research (published research paper).
     - **IPINDIA:** Intellectual Property India, Controller General of Patents, Designs and Trade Marks.
2. **Kinetic & Architectural Identity:** Avoid generic AI/SaaS portfolio clichés (gradient blobs, centered "Hi, I'm X" hero, percentage skill bars). Execute an experimental dark-obsidian and signal-lime telemetry aesthetic ("Signal Trace") with a reactive WebGL contour field, smooth inertia scrolling, and per-project route transitions.
3. **Interactive Demonstrations:** Offer client-side sandboxes for each flagship project so visitors can test core mechanics directly (Fact/Inferred triage in FounderSignal, corridor disruption in NER-SHIELD, debug language switching in The Terminal Paradox, and live HTML/CSS validation in WebEDX).
4. **Resilient Production Quality:** Ship static pre-rendered HTML without client-side rendering dependency for content, enforce WCAG AA accessibility, zero horizontal overflow at 360px, strict privacy protections (no exposed phone numbers, custom professional email `nitheshbs.it@gmail.com`), and rate-limited serverless contact relay.

---

## 2. Information Architecture & Content Strategy

### 2.1 Content Centralization (`src/content.ts`)
All biography text, statistics, project metadata, capabilities, credentials, and FAQ items are strictly defined in `src/content.ts`. Astro components consume typed exports and never hardcode biographical claims.

### 2.2 Core Data Schemas
```typescript
export type Metric = { value: string; label: string; context?: string };

export type Flagship = {
  slug: string;
  path: string;
  index: string;
  name: string;
  kicker: string;
  tagline: string;
  summary: string;
  role: string;
  year: string;
  stack: string[];
  problem: string;
  architecture: string;
  decisions: { title: string; detail: string }[];
  metrics?: Metric[];
  repo?: string;
  live?: string;
  accent: string;
  bg: string;
  fg: string;
  demoType: 'foundersignal' | 'ner-shield' | 'terminal-paradox' | 'webedx';
  image?: string;
  imageAlt?: string;
};

export type WorkItem = {
  index: string;
  name: string;
  blurb: string;
  stack: string[];
  kind: 'AI & Automation' | 'Full-Stack' | 'Systems & Security';
  year: string;
  href?: string;
  live?: string;
};
```

*Note on Project Links:*
- **Telegram AI Day Planner** is an n8n workflow automation; per specification it does not have a public git repository.
- **DocSense** is a proprietary assistive vision architecture filed under Indian Patent application `202641129116/IPINDIA` and does not carry a public git repository.
- **Attendance Hub**, **SaaS Dashboard**, and **Python Phishing Domain Detector** have been intentionally excluded from project listings per user direction.

### 2.3 Route Structure
- `/` — Single-scroll homepage containing:
  - 100dvh Hero with 2-line kinetic display headline, degree telemetry, and accessible CTA bar fitting above the fold.
  - Builder Profile Statement, 3 Engineering Focus Pillars (`HCI & Interactive UI`, `Applied AI & Agents`, `Information Retrieval`), and 4-cell telemetry grid (`Top 2% NPTEL`, `3 Patent Applications`, `60 Live Arena Participants`, `8.18 CGPA`).
  - Pinned horizontal flagship reel (collapses to vertical stack below 1000px).
  - Filterable complete project archive (`All`, `AI & Automation`, `Full-Stack`, `Systems & Security`), including the 14-build `Frontend Development Lab (freeCodeCamp)`.
  - Capabilities & Credentials ledger (Patents, Publications, Honors, Certifications with direct verification links).
  - Trajectory timeline (2024–2028) & direct FAQ.
  - Contact console with serverless mailer and download button for `resume.pdf`.
- `/work/[slug]` — Dedicated case studies for `foundersignal`, `ner-shield`, `the-terminal-paradox`, and `webedx`:
  - Per-project CSS variable theme overrides (`--page-bg`, `--page-fg`, `--page-accent`).
  - Interface telemetry frame with browser chrome and visual mockup/screenshot (`preview.svg`).
  - `[01]` Problem statement, architectural pipeline, and key engineering decisions.
  - `[02]` Interactive case study sandbox.
  - `[03]` Next-trace handoff card with route curtain animation.
- `/404` — Branded error route ("Signal lost in transit") maintaining identical styling and navigation back to index.

---

## 3. Visual Identity, Typography & Motion Invariants

### 3.1 Design System Tokens (`src/styles/global.css`)
- **Base Palette:**
  - `--bg: #08090c` (Obsidian)
  - `--bg-2: #0f1218` (Elevation)
  - `--fg: #f2f1ec` (High-contrast Off-White)
  - `--fg-2: #c9c7be` (Secondary text)
  - `--muted: #9398a4` (Hairlines & metadata)
  - `--line: rgba(242, 241, 236, 0.14)` (Structural rules)
  - `--accent: #d8ff4d` (Signal Lime)
- **Project Accent Overrides:**
  - FounderSignal: `#d8ff4d`
  - NER-SHIELD: `#38f2b8` (Mint Cyan)
  - The Terminal Paradox: `#ff5e3a` (Flame Coral)
  - WebEDX: `#59b2ff` (Cobalt Azure)
- **Typography:**
  - Display: `Syne` (Weights: 700, 800; Letter-spacing: `-0.035em` to `-0.04em`)
  - Accent / Italic Voice: `Instrument Serif` (Italic, 400)
  - Body Text: `Plus Jakarta Sans` (Leading: 1.6; max-width: 58ch)
  - Monospace & Metadata: `JetBrains Mono` (`font-variant-numeric: tabular-nums`)

### 3.2 Motion System & Performance
1. **Inertia Smooth Scroll (`src/lib/smooth.ts`):** Implemented via `Lenis` with `lerp: 0.085`, synchronized with `gsap.ticker`. Contains scroll prevention for code editors and snippets via `data-lenis-prevent`.
2. **WebGL Background Field (`src/lib/field.ts`):** Fullscreen orthographic quad rendered with Three.js (`powerPreference: 'low-power'`). Executes an FBM noise contour shader responsive to cursor coordinate lerping and scroll velocity. Features automatic idle throttling after 15s of user inactivity, WebGL context loss recovery, and pauses when tab is hidden. Falls back to static single-frame rendering if `prefers-reduced-motion` is active.
3. **Motion Gating (`prefers-reduced-motion`):**
   - Word masks remain at full opacity `1.0`.
   - Horizontal pinning is disabled in favor of natural vertical document flow.
   - Reticle cursor is disabled on coarse pointer or reduced motion.
4. **Cross-Document Transitions:** Uses Astro's `<ClientRouter />` with `transition:persist` on `.signal-field` and `.route-curtain` to avoid tween clipping during page swaps.

---

## 4. Interactive Simulation Sandboxes (`src/components/InteractiveDemo.astro`, `src/lib/demos.ts`)

Each flagship project features an isolated client-side sandbox replicating the core engineering mechanic:
1. **FounderSignal (Evidence Inspector):**
   - 3 sample excerpts with speaker metadata and audio timestamps.
   - Evaluates commitment string against epistemic states (`FACT`, `INFERRED`, `UNKNOWN`).
   - Human-in-the-loop review button toggles approval state and preserves review state across excerpt tabs with audit trail logging (`#FS-0X-VERIFIED`).
   - Arrow-key pill navigation and `aria-live="polite"` status announcements.
2. **NER-SHIELD (Corridor Router):**
   - Interactive disruption toggles for `NH-27`, `NH-10`, and `NH-2`.
   - Real-time recalculation of alternate mountain bypass paths and dispatch alerts.
   - `aria-live="polite"` route status announcements.
3. **The Terminal Paradox (3-Round Arena):**
   - Interactive door selection locking sibling doors in Round 1.
   - "Unlock / Switch Door" reset control to allow evaluating different paradox scenarios.
   - Language selector (Python, Java, C, C++, JavaScript) updating debugging code snippet and Judge0 test status.
4. **WebEDX (Code Challenge Validator):**
   - Split editor accepting live HTML/CSS markup with 120ms input debounce.
   - Sandboxed `<iframe>` (`sandbox=""`) executing real-time preview with strict inline Content-Security-Policy (`default-src 'none'; style-src 'unsafe-inline'`).
   - Automated DOM parser validating presence of `<h1>`, `<p>`, and semantic `<button type="button">` with safe DOM node creation.

---

## 5. Serverless Contact Relay & Security (`api/contact.ts`)

### 5.1 Submission Pipeline & Hardening
- **Method & Preflight:** `POST` only (returns `405 Method Not Allowed` with `Allow: POST, OPTIONS`). Handles `OPTIONS` preflight with `204 No Content`.
- **Caching:** `Cache-Control: no-store` prevents intermediate edge caching.
- **Honeypot Protection:** An invisible, unlabelled `website` field dropped silently with `200 OK` if populated by scrapers.
- **Validation Before Rate Limiting:** Form schemas (name >= 2 chars, strict regex email without comma/quote/bracket injections, message >= 10 chars) are checked **before** rate limit increments, preventing user typos from causing lockouts.
- **Rate Limiting & Memory Safety:** IP tracking with automatic expired entry eviction on every write and bounded maximum size cap (1,000 IPs) to prevent memory leaks in warm serverless containers. Resolves `x-vercel-forwarded-for` and `x-real-ip` before falling back to `x-forwarded-for`.
- **Nodemailer Resilience:** Configures explicit connection timeouts (`5000ms`), greeting timeouts (`5000ms`), socket timeouts (`10000ms`), enforces `requireTLS: true` on STARTTLS ports, isolates `SMTP_FROM`, and executes `transporter.close()` in a `finally` block.
- **Structured Error Schema:** Uniform error responses `{ ok: false, code: string, error: string }` (`METHOD_NOT_ALLOWED`, `VALIDATION_ERROR`, `RATE_LIMITED`, `MAILER_UNCONFIGURED`, `DELIVERY_FAILED`).

---

## 6. Accessibility & High-Contrast Support

1. **Semantic Hierarchy:** One `h1` per page, sequential `h2`-`h4` headers, and native landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`, `<aside>`).
2. **Focus Management & Roving Navigation:** Visible `:focus-visible` outline in accent color with `outline-offset: 3px`. Skip link anchored to `#main-content`. Mobile drawer locks background with `inert` and handles `Escape` key dismiss. Pill button groups support ArrowLeft/ArrowRight/Home/End keyboard navigation.
3. **Forced Colors Mode:** Dedicated `@media (forced-colors: active)` ruleset ensuring buttons, borders, chips, and active tabs retain visible system borders (`CanvasText`) and high-contrast indicators (`Highlight`).
4. **Structured Data:** Full `schema.org/Person`, `schema.org/SoftwareApplication`, and `schema.org/FAQPage` JSON-LD blocks emitted in `<head>`.
5. **Static Assurance & Layout Stability:** Zero reliance on client JavaScript to read primary headlines, project summaries, credentials, or contact details. All preview images declare explicit `width="1200"` and `height="675"` to eliminate Cumulative Layout Shift (CLS).

---

## 7. Automated Verification Suite (`scripts/verify_portfolio.mjs`)

The project includes a Node-native automated verification script executing via `npm test`:
- **Route Integrity:** Asserts `dist/index.html`, `dist/404.html`, and all flagship case study routes exist.
- **Asset Integrity:** Asserts `resume.pdf` (8.18 CGPA), preview SVGs, and `sitemap-index.xml` exist in `dist/`.
- **Privacy & Content Scan:** Scans all generated HTML, JS, CSS, SVG, and XML files to enforce:
  - Sole active email `nitheshbs.it@gmail.com` (zero alternate Gmail addresses)
  - Zero exposed phone numbers
  - No unverified IP grant wording or removed project cards (`Attendance Hub`, `SaaS Dashboard`, `Python Phishing Domain Detector`)
- **Metadata Verification:** Confirms valid `<title>`, canonical `<link rel="canonical">`, and author identity.
- **CLS Image Dimensions:** Asserts explicit `width="1200"` and `height="675"` attributes in generated markup.
