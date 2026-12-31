export type MetricItem = {
  id: string;
  prefix?: string;
  target: number;
  decimals?: number;
  suffix?: string;
  displayFallback: string;
  label: string;
  context: string;
};

export type PillarItem = {
  index: string;
  title: string;
  tag: string;
  summary: string;
  capabilities: string[];
};

export type DecisionNode = {
  title: string;
  detail: string;
};

export type ArchitectureStage = {
  node: string;
  role: string;
  detail: string;
};

export type FlagshipStat = {
  value: string;
  label: string;
  detail: string;
};

export type FlagshipProject = {
  slug: string;
  route: string;
  index: string;
  category: string;
  name: string;
  kicker: string;
  year: string;
  before: string;
  built: string;
  stats: [FlagshipStat, FlagshipStat, FlagshipStat];
  summary: string;
  role: string;
  stack: string[];
  problem: string;
  architecture: string;
  architectureFlow: ArchitectureStage[];
  decisions: DecisionNode[];
  whatIdDoNext: string[];
  outcome: string;
  repo?: string;
  live?: string;
  accent: string;
  previewImage: string;
  previewAlt: string;
  visualType: "foundersignal" | "ner-shield" | "terminal-paradox" | "webedx";
};

export type ArchiveCategory =
  | "All"
  | "AI & Automation"
  | "Full-Stack"
  | "Systems & Security";

export type ArchiveBuild = {
  index: string;
  name: string;
  category: Exclude<ArchiveCategory, "All">;
  year: string;
  blurb: string;
  proof: string;
  stack: string[];
  previewImage: string;
  previewAlt: string;
  repo?: string;
  live?: string;
};

export type StackGroup = {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
};

export type CredentialHeadline = {
  value: string;
  label: string;
  detail: string;
};

export type CredentialEntry = {
  kind: "Patent Application" | "Publication" | "Honor";
  title: string;
  issuer: string;
  date: string;
  reference?: string;
  detail: string;
};

export type CertificationEntry = {
  title: string;
  issuer: string;
  date: string;
  url?: string;
};

export type QuickAnswerItem = {
  question: string;
  answer: string;
};

export const PROFILE = {
  name: "Nithesh B S",
  mark: "NBS",
  role: "B.Tech IT Student · Software & AI Engineering",
  subline: "I build practical software and AI-powered systems. B.Tech IT, 2028.",
  statusChip: "Open to internships (remote / on-site)",
  eyebrow:
    "Interested in software engineering, applied AI & forward deployed engineering internships",
  infoStrip: [
    "B.Tech IT '28",
    "SIET Coimbatore",
    "Pollachi, Tamil Nadu, India",
  ],
  portrait: "/portrait-cutout.webp",
  portraitFallback: "/portrait.jpg",
  portraitAlt: "Masked monochrome glitch-trace portrait of Nithesh B S",
  resumeUrl: "/resume.pdf",
  email: "nitheshbs.it@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/Nithesh7718", handle: "@Nithesh7718" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nithesh-b-s", handle: "in/nithesh-b-s" },
    { label: "LeetCode", href: "https://leetcode.com/u/Nithesh7718", handle: "u/Nithesh7718" },
    {
      label: "HackerRank",
      href: "https://www.hackerrank.com/profile/bsnithesh7718",
      handle: "bsnithesh7718",
    },
  ],
  aboutStatement:
    "I like taking a real problem, understanding the workflow behind it, and building software that makes the work simpler and more reliable.",
  skillsLead:
    "A practical toolkit for building useful interfaces, dependable backends, and AI-assisted workflows.",
  education: {
    degree: "B.Tech Information Technology",
    institution: "Sri Shakthi Institute of Engineering and Technology",
    location: "Coimbatore, Tamil Nadu",
    span: "2024 — 2028",
    cgpa: "8.25",
    semesters: "Current CGPA listed in my LinkedIn education profile",
  },
} as const;

export const HERO_WHOAMI = {
  built: "FounderSignal, evidence graph + approval gate",
  shipped: "60-player live coding arena",
  filed: "3 patent applications",
  studying: "B.Tech Information Technology, 2024–2028",
  looking_for: "software engineering, AI engineering & FDE internships",
} as const;

export const HERO_FLOATING_TAGS = [
  "Next.js",
  "FastAPI",
  "Gemini",
  "PostgreSQL",
  "n8n",
  "RAG",
] as const;

export const HERO_TICKER_ITEMS = [
  "Next.js App Router",
  "TypeScript",
  "FastAPI",
  "PostgreSQL + PostGIS",
  "Google Gemini",
  "Evidence Graphs",
  "Human-in-the-Loop Gates",
  "n8n Workflows",
  "Cloud Firestore",
  "RAG Architecture",
] as const;

export const METRICS: MetricItem[] = [
  {
    id: "nptel",
    prefix: "Top ",
    target: 2,
    suffix: "%",
    displayFallback: "Top 2%",
    label: "NPTEL Cloud Computing",
    context: "Elite + Gold · IIT Kharagpur",
  },
  {
    id: "patents",
    target: 3,
    displayFallback: "3",
    label: "Patent applications listed",
    context: "DocSense co-author · EDITH and WebEDX filing records",
  },
  {
    id: "participants",
    target: 60,
    displayFallback: "60",
    label: "Live arena participants",
    context: "The Terminal Paradox · 13 Mar 2026",
  },
  {
    id: "cgpa",
    target: 8.25,
    decimals: 2,
    displayFallback: "8.25",
    label: "B.Tech IT CGPA",
    context: "As listed in current LinkedIn education profile",
  },
];

export const PILLARS: PillarItem[] = [
  {
    index: "01",
    title: "HCI & Interactive UI",
    tag: "INTERFACE TRACE",
    summary:
      "Conversational interfaces, sandboxed code editors, and accessible design systems built for clarity under pressure.",
    capabilities: [
      "Split-pane live preview editors & execution feedback",
      "WCAG 2.2 AA focus geometry & keyboard-first workflows",
      "Responsive telemetry & map choreography from 360px up",
    ],
  },
  {
    index: "02",
    title: "Applied AI & Agents",
    tag: "APPROVAL GATES",
    summary:
      "Gemini pipelines, n8n workflows, voice routing, and human-in-the-loop review gates that keep models accountable.",
    capabilities: [
      "Speech-to-text extraction with confidence & state triage",
      "Deterministic deduplication across calendar & webhook flows",
      "Explicit human sign-off before high-impact actions commit",
    ],
  },
  {
    index: "03",
    title: "Information Retrieval",
    tag: "SOURCE BINDING",
    summary:
      "RAG architectures, PostgreSQL + PostGIS schemas, and source-traceable extraction grounded in verifiable records.",
    capabilities: [
      "Foreign-key evidence graphs linking claims to transcripts",
      "Spatial corridor risk modeling with PostGIS & Leaflet",
      "Vector passage retrieval backed by cited document spans",
    ],
  },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    slug: "foundersignal",
    route: "/foundersignal",
    index: "01",
    category: "Applied AI · Evidence Graph",
    name: "FounderSignal",
    kicker: "AI Operating Companion · Gnani AI Challenge",
    year: "2026",
    before: "Business decisions get lost inside call recordings.",
    built:
      "Conversations become source-linked commitments, locked only after a human approves them.",
    stats: [
      // TODO: verify stat with Nithesh before launch
      { value: "3", label: "Pipeline stages", detail: "transcribe, extract, evidence graph" },
      // TODO: verify stat with Nithesh before launch
      { value: "1", label: "Mandatory approval gate", detail: "explicit founder sign-off" },
      // TODO: verify stat with Nithesh before launch
      { value: "0", label: "Unreviewed actions", detail: "nothing auto-commits" },
    ],
    summary:
      "Built for Gnani AI's Great Indian AI Internship Challenge. Connects audio transcription, structured LLM extraction, and a source-linked Evidence Graph with a mandatory founder approval gate.",
    role: "End-to-End Architecture, FastAPI Pipeline & Next.js Frontend",
    stack: [
      "Next.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
    ],
    problem:
      "Founders lose high-stakes commitments across voice calls and chats, while black-box AI summaries hallucinate owners, due dates, or sign-offs without traceable proof.",
    architecture:
      "Incoming audio routes through Gnani Prisma STT into a provider-agnostic Gemini extraction pipeline persisted in PostgreSQL via SQLAlchemy/Alembic. Every extracted commitment stores foreign-key links to exact speaker turns and enters a human-approval gate before committing.",
    architectureFlow: [
      {
        node: "01 / AUDIO INGEST",
        role: "Gnani Prisma STT",
        detail: "Diarized transcript segments with speaker IDs and millisecond offsets.",
      },
      {
        node: "02 / EXTRACTION",
        role: "FastAPI + Gemini",
        detail: "Classifies statements into Fact, Inferred, or Unknown states.",
      },
      {
        node: "03 / EVIDENCE GRAPH",
        role: "PostgreSQL + SQLAlchemy",
        detail: "Links every action node back to verbatim source spans.",
      },
      {
        node: "04 / APPROVAL GATE",
        role: "Human-in-the-Loop",
        detail: "Queues sensitive commitments for explicit founder confirmation.",
      },
    ],
    decisions: [
      {
        title: "Fact vs. Inferred vs. Unknown triage",
        detail:
          "Separated verified commitments, confidence-scored inferences, and unresolved ambiguities so teams never mistake model guesses for decisions.",
      },
      {
        title: "Mandatory human approval gate",
        detail:
          "Financial, hiring, and external deliverables remain staged in a review queue until explicitly approved.",
      },
      {
        title: "Evidence-first relational schema",
        detail:
          "Every commitment row binds to raw transcript segment IDs, enabling instant auditability in the UI.",
      },
    ],
    whatIdDoNext: [
      "Add real-time WebSocket audio streaming so commitments populate live during calls instead of post-upload.",
      "Introduce Slack and Linear webhook adapters triggered exclusively after the human approval gate clears.",
      "Build cross-meeting contradiction alerts when a new decision overrides an earlier signed-off commitment.",
    ],
    outcome:
      "Delivered a multi-tenant RBAC prototype with verifiable speaker-to-commitment lineage for Gnani AI's Great Indian AI Internship Challenge.",
    repo: "https://github.com/Nithesh7718/foundersignal",
    live: "https://foundersignal-iota.vercel.app/",
    accent: "#FF4D1C",
    previewImage: "/projects/foundersignal/preview.svg",
    previewAlt:
      "FounderSignal evidence graph and transcript commitment verification interface",
    visualType: "foundersignal",
  },
  {
    slug: "ner-shield",
    route: "/ner-shield",
    index: "02",
    category: "Spatial Systems · GIS Routing",
    name: "NER-SHIELD",
    kicker: "Disruption Intelligence · SIH 2026 Top Performer",
    year: "2026",
    before: "Supply chains in Northeast India break with no clear alternate route.",
    built: "A live GIS view of disruptions, fleets and rerouted corridors.",
    stats: [
      // TODO: verify stat with Nithesh before launch
      { value: "8", label: "States covered", detail: "Northeast India corridors" },
      // TODO: verify stat with Nithesh before launch
      { value: "16h", label: "Hackathon build", detail: "internal SIH sprint" },
      // TODO: verify stat with Nithesh before launch
      { value: "Top", label: "Performer", detail: "internal SIH 2026 at SIET" },
    ],
    summary:
      "Built in a 16-hour internal SIH 2026 sprint at SIET (Top Performer). Models terrain disruptions, fleet positions, and resilient alternate corridors across Northeast India's 8 states.",
    role: "Full-Stack & GIS Routing Interface Contributor",
    stack: ["React", "TypeScript", "FastAPI", "Python", "PostGIS", "Leaflet"],
    problem:
      "Landslides, road closures, and fragmented state telemetry delay critical medical and relief supplies across Northeast India's mountain corridors.",
    architecture:
      "Spatial corridor graphs stored in PostGIS feed a FastAPI risk-scoring service that computes disruption penalties and streams rerouted geometry to an interactive React + Leaflet command view.",
    architectureFlow: [
      {
        node: "01 / TELEMETRY",
        role: "Disruption & Fleet Feed",
        detail: "Ingests blocked passes, weather alerts, and convoy coordinates.",
      },
      {
        node: "02 / SPATIAL ENGINE",
        role: "PostGIS + FastAPI",
        detail: "Evaluates corridor risk weights across all 8 Northeast states.",
      },
      {
        node: "03 / REROUTING",
        role: "Alternate Corridor Graph",
        detail: "Scores viable detours by elevation, distance, and clearance.",
      },
      {
        node: "04 / DISPATCH UI",
        role: "React + Leaflet",
        detail: "Renders live corridor status and emergency detour overlays.",
      },
    ],
    decisions: [
      {
        title: "8-state corridor topology first",
        detail:
          "Stripped generic map chrome to highlight choke points, Assam-Meghalaya-Arunachal links, and relief hubs.",
      },
      {
        title: "16-hour sprint scope discipline",
        detail:
          "Focused on live reroute legibility and rapid incident toggling so judging scenarios ran end-to-end without mocks breaking.",
      },
    ],
    whatIdDoNext: [
      "Connect live IMD rainfall feeds and highway authority RSS alerts into automated edge weight decay.",
      "Support offline-cached vector corridor tiles for dispatchers operating in low-connectivity border districts.",
      "Add multi-convoy capacity balancing so detours do not overload single-lane mountain passes.",
    ],
    outcome:
      "Recognized as Top Performer in the 16-hour internal Smart India Hackathon 2026 selection sprint at SIET.",
    repo: "https://github.com/Team-Qua-n-tum/NER-SHIELD",
    live: "https://ner-shield.vercel.app/",
    accent: "#0D8A6A",
    previewImage: "/projects/ner-shield/preview.svg",
    previewAlt:
      "NER-SHIELD Northeast India 8-state disruption map and alternate corridor router",
    visualType: "ner-shield",
  },
  {
    slug: "terminal-paradox",
    route: "/terminal-paradox",
    index: "03",
    category: "Realtime Multiplayer · Security",
    name: "The Terminal Paradox",
    kicker: "Live 3-Round Coding Arena · 60 Participants",
    year: "2026",
    before: "Live coding contests leak answers and drift out of sync.",
    built:
      "A three-round arena with real-time sync and no answers on the client.",
    stats: [
      // TODO: verify stat with Nithesh before launch
      { value: "60", label: "Live participants", detail: "13 March 2026 event" },
      // TODO: verify stat with Nithesh before launch
      { value: "3", label: "Locked rounds", detail: "Quiz, Debug, Conquest" },
      // TODO: verify stat with Nithesh before launch
      { value: "0", label: "Client answer leaks", detail: "server-only evaluation" },
    ],
    summary:
      "Engineered and coordinated for the IT Department cultural event on 13 March 2026. Supported 60 live participants through three progressive locked rounds with zero client-side answer exposure.",
    role: "Event Coordinator & Full-Stack Architect",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind",
      "Supabase",
      "Cloud Firestore",
      "Judge0 API",
    ],
    problem:
      "Campus coding competitions routinely suffer from answer keys leaking in browser DevTools, desynchronized round timers, and manual spreadsheet scoring.",
    architecture:
      "Next.js App Router API routes verify answers and execute Judge0 sandboxed submissions server-side against hidden test cases, while Cloud Firestore broadcasts real-time door unlocks and live leaderboard telemetry to the admin console.",
    architectureFlow: [
      {
        node: "01 / ROUND GATE",
        role: "Quiz Challenge",
        detail: "Server-verified timed MCQs unlocking 1 of 3 progression doors.",
      },
      {
        node: "02 / DEBUG ARENA",
        role: "Multi-Lang Patching",
        detail: "Hidden test cases executed via Judge0 without payload leaks.",
      },
      {
        node: "03 / CONQUEST",
        role: "Algorithmic Finals",
        detail: "Timed competitive coding with automated verdict scoring.",
      },
      {
        node: "04 / ADMIN RADAR",
        role: "Firestore + Supabase",
        detail: "Live telemetry across 60 concurrent participant sessions.",
      },
    ],
    decisions: [
      {
        title: "Zero client-side answer leaks",
        detail:
          "Evaluation logic, solution keys, and hidden test fixtures never leave the server boundary.",
      },
      {
        title: "Live coordinator command view",
        detail:
          "Real-time Firestore listeners displayed round unlock rates, door choices, and submission latencies across 60 players.",
      },
    ],
    whatIdDoNext: [
      "Add self-hosted Judge0 worker autoscaling so burst finals submissions stay under 800ms.",
      "Include post-event replay timelines letting participants inspect time-per-door and test diagnostics.",
      "Introduce team-based relay brackets alongside solo knockout rounds.",
    ],
    outcome:
      "Ran smoothly for 60 concurrent live participants on 13 March 2026 with zero reported answer leaks or score disputes.",
    repo: "https://github.com/Nithesh7718/THE-TERMINAL-PARADOX",
    live: "https://the-terminal-paradox.vercel.app/",
    accent: "#D9380C",
    previewImage: "/projects/the-terminal-paradox/preview.svg",
    previewAlt:
      "The Terminal Paradox 3-round live coding competition arena and admin sync console",
    visualType: "terminal-paradox",
  },
  {
    slug: "webedx",
    route: "/webedx",
    index: "04",
    category: "EdTech · Sandboxed LMS",
    name: "WebEDX",
    kicker: "Modular Coding LMS · Published & Patent Application Filed",
    year: "2025",
    before: "Learning web dev means juggling tutorials and no real feedback.",
    built: "A coding LMS with live preview and automated test validation.",
    stats: [
      // TODO: verify stat with Nithesh before launch
      { value: "1", label: "Publication", detail: "IJPREMS Vol. 5 Issue 11" },
      // TODO: verify stat with Nithesh before launch
      { value: "1", label: "Patent application", detail: "IPINDIA 202641060627" },
      // TODO: verify stat with Nithesh before launch
      { value: "2", label: "RBAC roles", detail: "student / admin" },
    ],
    summary:
      "Full-stack coding LMS combining freeCodeCamp-style split-pane web challenges, automated DOM & Piston API test validation, student/admin RBAC, and cohort leaderboards. Published in IJPREMS; Indian patent application 202641060627 filed.",
    role: "Full-Stack Developer & Co-Author",
    stack: [
      "React 18",
      "Vite",
      "Tailwind",
      "Node.js",
      "Express",
      "MongoDB",
      "Piston API",
    ],
    problem:
      "Introductory web cohorts bounce between static slides, local editors, and manual grading without instant test feedback inside one structured curriculum.",
    architecture:
      "A React 18 + Vite split-pane workspace renders HTML/CSS/JS output in a sandboxed iframe and runs assertion suites, backed by Express + MongoDB for course modules, RBAC, and Piston API execution.",
    architectureFlow: [
      {
        node: "01 / WORKBENCH",
        role: "React 18 Split Editor",
        detail: "Live HTML/CSS/JS authoring paired with isolated iframe preview.",
      },
      {
        node: "02 / VALIDATOR",
        role: "Assertion + Piston API",
        detail: "Runs automated challenge checks and sandboxed JS execution.",
      },
      {
        node: "03 / LMS CORE",
        role: "Express + MongoDB",
        detail: "Tracks module progress, student/admin RBAC, and rankings.",
      },
      {
        node: "04 / RESEARCH & IP",
        role: "IJPREMS + IPINDIA",
        detail: "Published Nov 2025; patent application 202641060627 filed.",
      },
    ],
    decisions: [
      {
        title: "Sandboxed execution via Piston API",
        detail:
          "Kept untrusted learner code isolated outside the Express API process while preserving snappy validation feedback.",
      },
      {
        title: "Formalized research & IP filing",
        detail:
          "Documented the modular challenge schema and automated validation workflow in IJPREMS (vol. 5, issue 11) and Indian patent application 202641060627.",
      },
    ],
    whatIdDoNext: [
      "Run accessibility and Lighthouse contrast checks directly inside the student HTML/CSS test suite.",
      "Add instructor cohort analytics highlighting which CSS Grid or JS assertion steps stall learners most.",
      "Export completed challenge snapshots as shareable static portfolios.",
    ],
    outcome:
      "Published in IJPREMS (11 Nov 2025) and filed under Indian patent application 202641060627/IPINDIA (2 Dec 2025).",
    repo: "https://github.com/EE-IT-B-batch1/WebEDX",
    live: "https://web-edx.vercel.app/",
    accent: "#1D5BD6",
    previewImage: "/projects/webedx/preview.svg",
    previewAlt:
      "WebEDX modular coding LMS split-pane HTML CSS JS editor and automated test runner",
    visualType: "webedx",
  },
];

export const LEGACY_SLUG_REDIRECTS: Record<string, string> = {
  foundersignal: "/foundersignal",
  "ner-shield": "/ner-shield",
  "the-terminal-paradox": "/terminal-paradox",
  "terminal-paradox": "/terminal-paradox",
  webedx: "/webedx",
};

export const ARCHIVE_CATEGORIES: ArchiveCategory[] = [
  "All",
  "AI & Automation",
  "Full-Stack",
  "Systems & Security",
];

export const MORE_BUILDS: ArchiveBuild[] = [
  {
    index: "05",
    name: "Dellivery NDR Rescue",
    category: "AI & Automation",
    year: "2026",
    blurb:
      "Multilingual delivery recovery agent for English, Hindi, Hinglish and Tamil, with customer confirmation, idempotent TMS write-backs and an operations takeover console.",
    proof: "300-conversation evaluation · 100% outcome accuracy reported in project benchmark",
    stack: ["Node.js", "JavaScript", "REST APIs", "Agent workflows", "Testing"],
    previewImage: "/projects/archive/dellivery-ndr-rescue.svg",
    previewAlt: "Dellivery NDR Rescue multilingual delivery recovery agent and operations console",
    repo: "https://github.com/Nithesh7718/dellivery-ndr-rescue",
  },
  {
    index: "06",
    name: "HackerRank Orchestrate — Campaign Budget Agent",
    category: "AI & Automation",
    year: "2026",
    blurb:
      "Python decision agent that allocates campaign budgets using evidence retrieval, typed validation, deterministic checks and a separate evaluation pipeline.",
    proof: "HackerRank Orchestrate · Rank #273 / 4,459 participants",
    stack: ["Python", "LLM Agents", "Evidence Retrieval", "Validation", "Evaluation"],
    previewImage: "/projects/archive/campaign-budget-agent.svg",
    previewAlt: "Campaign Budget Agent decision pipeline and evidence validation preview",
    repo: "https://github.com/Nithesh7718/campaign-budget-agent",
  },
  {
    index: "06",
    name: "Telegram AI Day Planner (EDITH Calendar Automation)",
    category: "AI & Automation",
    year: "2026",
    blurb:
      "n8n + Gemini + Google Calendar over Docker & Cloudflare Tunnel; tested run checked existing events, excluded 5 duplicates, scheduled 1 new event.",
    proof: "Verified run: 5 duplicates excluded · 1 scheduled",
    stack: ["n8n", "Google Gemini", "Google Calendar API", "Telegram", "Docker", "Cloudflare Tunnel"],
    previewImage: "/projects/archive/telegram-planner.svg",
    previewAlt: "Telegram AI Day Planner deduplication and Google Calendar workflow preview",
  },
  {
    index: "07",
    name: "EDITH Multimodal Voice Assistant (EDITH-J)",
    category: "AI & Automation",
    year: "2026",
    blurb:
      "Java 25, Javalin, React, SQLite, Vosk; voice/text notes, reminders, intent routing, REST endpoints. IJEDR vol. 14 publication; patent application 202541120436.",
    proof: "IJEDR Vol. 14 · Patent App 202541120436",
    stack: ["Java 25", "Javalin", "React", "SQLite", "Vosk"],
    previewImage: "/projects/archive/edith-j.svg",
    previewAlt: "EDITH multimodal voice assistant and REST intent router preview",
    repo: "https://github.com/EE-IT-B-batch1/EDITH-J",
  },
  {
    index: "08",
    name: "Frontend Development Lab (freeCodeCamp)",
    category: "Full-Stack",
    year: "2024",
    blurb:
      "14 builds covering semantic HTML5, CSS Grid, Flexbox, animations, and accessibility with responsive viewport testing.",
    proof: "14 web standards builds",
    stack: ["HTML5", "CSS3", "CSS Grid", "Flexbox", "Accessibility"],
    previewImage: "/projects/archive/fcc-lab.svg",
    previewAlt: "Frontend Development Lab 14 responsive web standards builds preview",
    live: "https://nithesh7718.github.io/freeCodeCamp/",
    repo: "https://github.com/Nithesh7718/freeCodeCamp",
  },
  {
    index: "09",
    name: "AyurNutriCare Prototype",
    category: "Full-Stack",
    year: "2025",
    blurb:
      "React, Vite, Tailwind prototype featuring patient/doctor dashboards, consultations, and personalized diet tracking.",
    proof: "Live prototype deployed",
    stack: ["React", "Vite", "Tailwind CSS"],
    previewImage: "/projects/archive/ayurnutricare.svg",
    previewAlt: "AyurNutriCare patient and doctor diet dashboard preview",
    live: "https://ayur-nutri-care-phi.vercel.app/",
    repo: "https://github.com/Team-Qua-n-tum/AyurNutriCare",
  },
  {
    index: "10",
    name: "Virtual Industry Simulations",
    category: "Systems & Security",
    year: "2026",
    blurb:
      "Skyscanner (Dropwizard, React Backpack, Figma), Datacom (cloud deploy, GitHub Actions), Deloitte Australia (Tableau, Excel).",
    proof: "3 industry engineering tracks",
    stack: ["Dropwizard", "React Backpack", "GitHub Actions", "Tableau", "Figma"],
    previewImage: "/projects/archive/simulations.svg",
    previewAlt: "Virtual Industry Simulations Skyscanner, Datacom and Deloitte track preview",
    repo: "https://github.com/Nithesh7718/forage-midas",
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "SSR-first interfaces, motion systems & accessible DOM",
    items: ["React", "Next.js", "TypeScript", "Astro", "Tailwind", "Figma"],
  },
  {
    id: "backend",
    title: "Backend & Data",
    subtitle: "Typed REST services, spatial SQL & realtime state",
    items: [
      "Node/Express",
      "Python/FastAPI",
      "PostgreSQL+PostGIS",
      "SQLAlchemy/Alembic",
      "MongoDB",
      "SQLite",
      "Supabase",
      "Firestore",
    ],
  },
  {
    id: "ai",
    title: "AI & Automation",
    subtitle: "Evidence-linked extraction & deterministic workflows",
    items: ["Gemini", "n8n", "Vosk", "RAG", "prompt-driven automation"],
  },
  {
    id: "foundations",
    title: "Foundations",
    subtitle: "Core CS, containers, tunnels & CI/CD",
    items: [
      "Java",
      "C",
      "Docker",
      "GitHub Actions",
      "Vercel",
      "Cloudflare Tunnel",
      "DSA",
    ],
  },
];

export const CREDENTIALS_HEADLINES: CredentialHeadline[] = [
  {
    value: "3",
    label: "Patent applications listed",
    detail: "DocSense (co-author) · EDITH & WebEDX (see filing records)",
  },
  {
    value: "2",
    label: "Publications",
    detail: "IJEDR Vol. 14 & IJPREMS Vol. 5",
  },
  {
    value: "Top 2%",
    label: "NPTEL Cloud Computing",
    detail: "Elite + Gold · IIT Kharagpur",
  },
];

export const CREDENTIALS_TIMELINE: CredentialEntry[] = [
  {
    kind: "Patent Application",
    title: "DocSense — AI-Powered Document Intelligence Using RAG (Patent Application)",
    issuer: "Indian Patent Office (IPINDIA) · Application Filed",
    date: "29 Oct 2026",
    reference: "202641129116/IPINDIA",
    detail: "Listed as a co-author on the patent application. I did not develop or contribute to the DocSense project itself.",
  },
  {
    kind: "Honor",
    title: "NPTEL Cloud Computing — Elite + Gold (93%, Top 2% of 46,098)",
    issuer: "IIT Kharagpur / NPTEL",
    date: "Nov 2026",
    reference: "NOC-4WR8-8KYC-9G3KD",
    detail: "Ranked in top 2% nationwide among 46,098 certified candidates.",
  },
  {
    kind: "Honor",
    title: "SIH 2026 Internal Selection — Top Performer (16-Hour Build)",
    issuer: "Sri Shakthi Institute of Engineering and Technology",
    date: "Sep 2026",
    detail: "Shipped NER-SHIELD emergency 8-state GIS disruption routing platform.",
  },
  {
    kind: "Patent Application",
    title: "EDITH — Enhanced Desktop Intelligent Task Handler",
    issuer: "Indian Patent Office (IPINDIA) · Application Filed",
    date: "13 May 2026",
    reference: "202541120436/IPINDIA",
    detail: "Patent application filed for Java 25 + Vosk multimodal voice assistant.",
  },
  {
    kind: "Publication",
    title: "EDITH — Enhanced Desktop Intelligent Task Handler",
    issuer: "IJEDR, vol. 14, issue 2",
    date: "5 May 2026",
    detail: "Peer-reviewed journal publication detailing offline-first voice intent routing.",
  },
  {
    kind: "Patent Application",
    title: "WebEDX — Modular Coding LMS",
    issuer: "Indian Patent Office (IPINDIA) · Application Filed",
    date: "2 Dec 2025",
    reference: "202641060627/IPINDIA",
    detail: "Patent application filed for sandboxed interactive challenge & RBAC LMS.",
  },
  {
    kind: "Publication",
    title: "WebEDX — Modular LMS for Web Development Education",
    issuer: "IJPREMS, vol. 5, issue 11",
    date: "11 Nov 2025",
    detail: "Published architecture for live browser DOM validation and Piston execution.",
  },
  {
    kind: "Honor",
    title: "3rd Prize — SIET Kalam Hackathon (Python Phishing Detection)",
    issuer: "Sri Shakthi Institute of Engineering and Technology",
    date: "Mar 2025",
    detail: "Built heuristic URL & payload phishing detection prototype in Python.",
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    title: "AI Agents Fundamentals",
    issuer: "Hugging Face",
    date: "Nov 2026",
  },
  {
    title: "Google Gemini Certified University Student",
    issuer: "Google for Education",
    date: "Nov 2026",
  },
  {
    title: "Java (Basic)",
    issuer: "HackerRank",
    date: "2025",
    url: "https://www.hackerrank.com/certificates/3e2a15fde9b2",
  },
  {
    title: "MongoDB Basics",
    issuer: "MongoDB",
    date: "2025",
  },
  {
    title: "HCL GUVI Python",
    issuer: "HCL GUVI",
    date: "2024",
  },
  {
    title: "Responsive Web Design (14 Builds)",
    issuer: "freeCodeCamp",
    date: "2024",
    url: "https://nithesh7718.github.io/freeCodeCamp/",
  },
];

export const QUICK_ANSWERS: QuickAnswerItem[] = [
  {
    question: "Who is Nithesh?",
    answer:
      "Nithesh B S is a B.Tech Information Technology undergraduate (Class of 2028, 8.18 CGPA) at Sri Shakthi Institute of Engineering and Technology in Coimbatore, based in Pollachi, Tamil Nadu. He ranked in the Top 2% nationwide (93% Elite + Gold) in IIT Kharagpur's NPTEL Cloud Computing course and is co-author on two journal publications and three filed Indian patent applications.",
  },
  {
    question: "What has he built?",
    answer:
      "He builds full-stack and AI software centered on source traceability and reliability: FounderSignal (audio-to-commitment evidence graph with a mandatory human approval gate), NER-SHIELD (8-state Northeast India GIS supply-chain disruption router), The Terminal Paradox (a 60-player, 3-round live coding arena with zero client-side answer leaks), and WebEDX (a sandboxed HTML/CSS/JS coding LMS).",
  },
  {
    question: "What does he work with?",
    answer:
      "On the frontend he builds with React, Next.js, TypeScript, Astro, Tailwind CSS, and Figma. On the backend and data layer he uses Python/FastAPI, Node.js/Express, PostgreSQL with PostGIS, SQLAlchemy/Alembic, MongoDB, SQLite, Supabase, and Cloud Firestore, alongside Gemini, n8n, Vosk, RAG pipelines, Docker, GitHub Actions, and Vercel.",
  },
  {
    question: "Is he open to work?",
    answer:
      "Yes. Nithesh is actively seeking web development, full-stack, and AI-integration internships, available both remote and on-site.",
  },
];

export const CONTACT_INQUIRY_TYPES = [
  "Internship Opportunity",
  "Full-Stack-AI Collaboration",
  "Request Intro Call",
  "General",
] as const;

export type InquiryType = (typeof CONTACT_INQUIRY_TYPES)[number];
