export type Metric = { value: string; label: string; context?: string };

export type DecisionNode = {
  title: string;
  detail: string;
};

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
  decisions: DecisionNode[];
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

export type WorkKind = 'AI & Automation' | 'Full-Stack' | 'Systems & Security';

export type WorkItem = {
  index: string;
  name: string;
  blurb: string;
  stack: string[];
  kind: WorkKind;
  year: string;
  href?: string;
  live?: string;
};

export type CredentialItem = {
  kind: 'Patent' | 'Publication' | 'Honor' | 'Certification';
  title: string;
  issuer: string;
  date: string;
  id?: string;
  url?: string;
  detail?: string;
};

export const SITE = {
  // Swap to your .dev or .me domain once attached in Vercel and astro.config.mjs
  url: 'https://nithesh-portfolio.vercel.app',
  titleSuffix: 'Nithesh B S',
  ogImage: '/og-card.png',
};

export const PROFILE = {
  name: 'Nithesh B S',
  shortMark: 'NBS',
  role: 'Full-Stack & AI Systems Builder',
  degree: "B.Tech IT '28 · SIET Coimbatore (CGPA 8.18)",
  location: 'Pollachi, Tamil Nadu, India',
  availability: 'Seeking web, full-stack & AI-integration internships (remote / on-site)',
  email: 'nitheshbs.it@gmail.com',
  github: 'https://github.com/Nithesh7718',
  linkedin: 'https://www.linkedin.com/in/nithesh-b-s',
  leetcode: 'https://leetcode.com/u/Nithesh7718',
  hackerrank: 'https://www.hackerrank.com/profile/bsnithesh7718',
  resume: '/resume.pdf',
  portrait: '/portrait.jpg',
  portraitAlt: 'Monochrome glitch-trace portrait of Nithesh B S',
  bookingUrl: '', // Add your Cal.com or Calendly URL here when ready
  heroHeadline: ['Full-stack systems,', 'verified *by trace.*'],
  heroLede:
    'I am Nithesh B S, a B.Tech IT undergraduate building Next.js, FastAPI, and Gemini-powered software with source-linked evidence graphs, live multiplayer state, and human-in-the-loop controls.',
  statement:
    'I learn by shipping real tools and checking every assumption against source data. From speech-to-commitment pipelines in FounderSignal to 60-player live coding arenas and three Indian patent applications, I build software you can inspect end to end.',
  pillars: [
    {
      label: '01 · HCI & Interactive UI',
      detail: 'Conversational interfaces, sandboxed code editors, and accessible design systems',
    },
    {
      label: '02 · Applied AI & Agents',
      detail: 'Gemini pipelines, n8n workflows, voice routing, and human-in-the-loop review gates',
    },
    {
      label: '03 · Information Retrieval',
      detail: 'RAG architectures, PostgreSQL + PostGIS schemas, and source-traceable extraction',
    },
  ],
};

export const STATS: Metric[] = [
  {
    value: 'Top 2%',
    label: 'NPTEL Cloud Computing',
    context: '93% Elite + Gold · IIT Kharagpur (of 46,098)',
  },
  {
    value: '3',
    label: 'Patent Applications',
    context: 'DocSense RAG, EDITH, WebEDX (IPINDIA)',
  },
  {
    value: '60',
    label: 'Live Arena Participants',
    context: 'The Terminal Paradox · Mar 2026',
  },
  {
    value: '8.18',
    label: 'B.Tech IT CGPA',
    context: 'Semesters 1–4 above 8.0: 8.44, 8.32, 8.05, 8.18',
  },
];

export const FLAGSHIPS: Flagship[] = [
  {
    slug: 'foundersignal',
    path: '/work/foundersignal',
    index: '01',
    name: 'FounderSignal',
    kicker: 'AI Operating Companion · Gnani AI Challenge',
    tagline: 'Turn unstructured business conversations into source-linked commitments.',
    summary:
      'Built for The Great Indian AI Internship Challenge by Gnani AI. Connects audio transcription, LLM extraction, and an Evidence Graph with a mandatory human-approval gate before actions lock in.',
    role: 'End-to-End Architecture, Backend Pipeline & Frontend UI',
    year: '2026',
    stack: [
      'Next.js',
      'TypeScript',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'Alembic',
      'Google Gemini',
      'Gnani AI Prisma STT',
      'Docker',
    ],
    problem:
      'Small business founders lose commitments across calls and chats, while black-box AI summaries hallucinate owners, dates, or action items without proof.',
    architecture:
      'Audio enters a Gnani Prisma speech-to-text pipeline, passes through a provider-agnostic LLM extraction layer into PostgreSQL via SQLAlchemy/Alembic, and binds every commitment node back to exact speaker timestamps and transcript excerpts inside a multi-tenant RBAC dashboard.',
    decisions: [
      {
        title: 'Fact vs. Inferred vs. Unknown state machine',
        detail:
          'Separated confirmed facts, model inferences with confidence scores, and unresolved gaps so founders never mistake guesses for signed-off commitments.',
      },
      {
        title: 'Human approval gate on high-impact actions',
        detail:
          'Financial, HR, and contractual items stay queued for explicit founder confirmation rather than auto-firing.',
      },
      {
        title: 'Evidence-first schema design',
        detail:
          'Every extracted decision stores foreign keys to raw transcript segments, speaker IDs, and confidence metadata.',
      },
    ],
    metrics: [
      { value: '3 states', label: 'Fact / Inferred / Unknown triage' },
      { value: 'RBAC', label: 'Multi-tenant FastAPI + JWT access' },
      { value: 'Gnani Prisma', label: 'Speech-to-text audio pipeline' },
    ],
    repo: 'https://github.com/Nithesh7718/foundersignal',
    live: 'https://foundersignal-iota.vercel.app/',
    accent: '#d8ff4d',
    bg: '#08090c',
    fg: '#f2f1ec',
    demoType: 'foundersignal',
    image: '/projects/foundersignal/preview.svg',
    imageAlt: 'FounderSignal evidence graph and transcript commitment extraction dashboard',
  },
  {
    slug: 'ner-shield',
    path: '/work/ner-shield',
    index: '02',
    name: 'NER-SHIELD',
    kicker: 'Disruption Intelligence & GIS Routing · SIH 2026 Top Performer',
    tagline: 'Emergency supply-chain routing across Northeast India’s 8 states.',
    summary:
      'Recognized as Top Performer in the 16-hour SIH 2026 internal hackathon at SIET. Tracks critical supply-chain disruptions, fleet positions, and alternate corridors across Northeast India.',
    role: 'Full-Stack & Routing Interface Contributor (Team Quantum)',
    year: '2026',
    stack: ['React', 'TypeScript', 'FastAPI', 'Python', 'PostGIS', 'Leaflet', 'scikit-learn'],
    problem:
      'Terrain landslides, corridor closures, and fragmented state telemetry delay essential medical and logistics shipments across the 8 Northeast Indian states.',
    architecture:
      'Aggregates route disruption alerts onto an interactive GIS layer, scores corridor risk by severity, and surfaces reroute paths for dispatch operators in real time.',
    decisions: [
      {
        title: '8-state corridor topology first',
        detail:
          'Focused UI controls on bottleneck corridors and alternate mountain passes instead of generic global map chrome.',
      },
      {
        title: '16-hour sprint scope discipline',
        detail:
          'Prioritized live fleet visibility and emergency rerouting alerts so the demo held up cleanly under hackathon judging.',
      },
    ],
    metrics: [
      { value: '16 hrs', label: 'SIH internal hackathon sprint' },
      { value: '8 states', label: 'Northeast India corridor coverage' },
      { value: 'Top Performer', label: 'SIH 2026 internal recognition' },
    ],
    repo: 'https://github.com/Team-Qua-n-tum/NER-SHIELD',
    live: 'https://ner-shield.vercel.app/',
    accent: '#38f2b8',
    bg: '#070d10',
    fg: '#edf5f2',
    demoType: 'ner-shield',
    image: '/projects/ner-shield/preview.svg',
    imageAlt: 'NER-SHIELD 8-state GIS logistics disruption tracking and emergency routing interface',
  },
  {
    slug: 'the-terminal-paradox',
    path: '/work/the-terminal-paradox',
    index: '03',
    name: 'The Terminal Paradox',
    kicker: 'Live 3-Round Coding Arena · 60 Participants',
    tagline: 'Three rounds, three doors, real-time sync, zero client-side answer leaks.',
    summary:
      'Coordinated and shipped for the IT Department cultural event on 13 March 2026. Hosted 60 live participants across Quiz Challenge, Debug Arena, and Coding Conquest with admin monitoring.',
    role: 'Event Coordinator & Full-Stack Builder',
    year: '2026',
    stack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'Cloud Firestore',
      'Judge0 API',
      'Vercel',
    ],
    problem:
      'College coding contests break under concurrent submissions, browser inspection cheating, and manual round transitions.',
    architecture:
      'Lock-step progression enforces one chosen door per round: Round 1 timed MCQs (50% threshold), Round 2 multi-language code debugging (Python, Java, C, C++, JS), and Round 3 timed coding conquest backed by server-side validation and live Firestore sync.',
    decisions: [
      {
        title: 'Server-side validation & hidden test cases',
        detail:
          'Answers and evaluation remain strictly server-side so inspecting network payloads never reveals solutions.',
      },
      {
        title: 'Dedicated admin & participant portals',
        detail:
          'Live Firestore state lets coordinators track round unlock rates and door distribution across 60 concurrent players.',
      },
    ],
    metrics: [
      { value: '60', label: 'Live participants on 13 Mar 2026' },
      { value: '3 × 3', label: 'Rounds & locked progression doors' },
      { value: '5 langs', label: 'Python, Java, C, C++, JS' },
    ],
    repo: 'https://github.com/Nithesh7718/THE-TERMINAL-PARADOX',
    live: 'https://the-terminal-paradox.vercel.app/',
    accent: '#ff5e3a',
    bg: '#0b0812',
    fg: '#f5f0f2',
    demoType: 'terminal-paradox',
    image: '/projects/the-terminal-paradox/preview.svg',
    imageAlt: 'The Terminal Paradox 3-round 3-door coding competition arena and live sync portal',
  },
  {
    slug: 'webedx',
    path: '/work/webedx',
    index: '04',
    name: 'WebEDX',
    kicker: 'Modular Coding LMS · Published & Patented',
    tagline: 'Interactive web challenges with live preview and automated test validation.',
    summary:
      'Full-stack Learning Management System with freeCodeCamp-style HTML, CSS, and JavaScript challenges, Piston API execution, student/admin RBAC, and progress leaderboards. Published in IJPREMS and Indian Patent Application 202641060627/IPINDIA.',
    role: 'Full-Stack Developer & Co-Author',
    year: '2025',
    stack: ['React 18', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Piston API'],
    problem:
      'Beginner web cohorts switch awkwardly between static slides, local editors, and disconnected quizzes without instant automated feedback.',
    architecture:
      'React + Vite split-pane editor renders user markup in real time while Express + MongoDB manage multi-course modules, role-based access, enrollments, and Piston API execution checks.',
    decisions: [
      {
        title: 'Sandboxed execution via Piston API',
        detail:
          'Isolated untrusted student code outside the main Express API process while keeping validation fast.',
      },
      {
        title: 'Documented as research & IP',
        detail:
          'Formalized the modular course schema and validation flow into an IJPREMS paper (Nov 2025) and Indian Patent Application 202641060627.',
      },
    ],
    metrics: [
      { value: 'Patent', label: 'Indian Patent App 202641060627' },
      { value: 'IJPREMS', label: 'Published Nov 2025' },
      { value: 'RBAC', label: 'Student & Admin portals' },
    ],
    repo: 'https://github.com/EE-IT-B-batch1/WebEDX',
    live: 'https://web-edx.vercel.app/',
    accent: '#59b2ff',
    bg: '#0b0c0e',
    fg: '#f0f4f8',
    demoType: 'webedx',
    image: '/projects/webedx/preview.svg',
    imageAlt: 'WebEDX interactive web challenge editor, live sandboxed preview, and automated test validator',
  },
];

export const WORKS: WorkItem[] = [
  {
    index: '05',
    name: 'Telegram AI Day Planner (EDITH Calendar Automation)',
    blurb:
      'Conversational Telegram workflow built with n8n, Gemini, and Google Calendar API over Docker & Cloudflare Tunnel; tested run checked existing events, excluded 5 duplicates, and scheduled 1 new event.',
    stack: ['n8n', 'Google Gemini', 'Telegram Bot API', 'Google Calendar API', 'PostgreSQL', 'Docker'],
    kind: 'AI & Automation',
    year: '2026',
    // n8n workflow extension without a public repo
  },
  {
    index: '06',
    name: 'EDITH Multimodal Voice Assistant (EDITH-J)',
    blurb:
      'Multimodal desktop assistant with voice/text interfaces for notes, reminders, intent routing, REST endpoints, and local SQLite persistence; published in IJEDR (vol. 14) and Indian Patent Application 202541120436.',
    stack: ['Java 25', 'Javalin', 'React', 'SQLite', 'Vosk Voice Pipeline'],
    kind: 'AI & Automation',
    year: '2026',
    href: 'https://github.com/EE-IT-B-batch1/EDITH-J',
  },
  {
    index: '07',
    name: 'DocSense Document Intelligence (RAG)',
    blurb:
      'Retrieval-augmented generation (RAG) architecture for source-backed passage retrieval and semantic Q&A; filed under Indian Patent Application 202641129116/IPINDIA.',
    stack: ['Python', 'RAG Architecture', 'Vector Search', 'LLM Integration', 'FastAPI'],
    kind: 'AI & Automation',
    year: '2026',
    // Academic R&D and patent application reference
  },
  {
    index: '08',
    name: 'Frontend Development Lab (freeCodeCamp)',
    blurb:
      'Interactive 14-build web standards workbench exploring semantic HTML5, CSS Grid, Flexbox, typography, keyframe animations, and WCAG accessibility — complete with live search, theme toggle, and Desktop/Tablet/Mobile preview modal.',
    stack: ['HTML5', 'CSS3', 'CSS Grid', 'Flexbox', 'Keyframe Animations', 'Accessibility (a11y)'],
    kind: 'Full-Stack',
    year: '2024',
    href: 'https://github.com/Nithesh7718/freeCodeCamp',
    live: 'https://nithesh7718.github.io/freeCodeCamp/',
  },
  {
    index: '09',
    name: 'AyurNutriCare Prototype',
    blurb:
      'Health and nutrition web application prototype featuring patient/doctor dashboards, consultation requests, personalized diet tracking, and assistant workflows.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Lucide'],
    kind: 'Full-Stack',
    year: '2025',
    href: 'https://github.com/Team-Qua-n-tum/AyurNutriCare',
    live: 'https://ayur-nutri-care-phi.vercel.app/',
  },
  {
    index: '10',
    name: 'Virtual Industry Engineering Simulations',
    blurb:
      'Industry software engineering simulations with Skyscanner (Dropwizard microservices, React Backpack, mobile Figma UI), Datacom (Cloud deployment & GitHub Actions YAML), and Deloitte Australia (Tableau & Excel analytics).',
    stack: ['GitHub Actions', 'React', 'Dropwizard', 'Tableau', 'Figma'],
    kind: 'Systems & Security',
    year: '2026',
    href: 'https://github.com/Nithesh7718/forage-midas',
  },
];

export const CAPABILITIES: { title: string; note: string; items: string[] }[] = [
  {
    title: 'Frontend & Interfaces',
    note: 'Accessible, SSR-first, responsive from 360px up',
    items: ['React & Next.js', 'TypeScript (strict)', 'Astro', 'Tailwind CSS', 'HTML5 / CSS3 Grid', 'Figma UI Prototyping'],
  },
  {
    title: 'Backend & Data',
    note: 'REST APIs, relational modeling, RBAC & migrations',
    items: ['Node.js & Express', 'Python & FastAPI', 'PostgreSQL + PostGIS', 'SQLAlchemy / Alembic', 'MongoDB & SQLite', 'Supabase / Firestore'],
  },
  {
    title: 'AI & Workflow Automation',
    note: 'Evidence-linked extraction & human-in-the-loop controls',
    items: ['Google Gemini', 'n8n Workflows', 'Gnani Prisma & Vosk STT', 'RAG Architecture', 'Prompt-Driven Automation'],
  },
  {
    title: 'Foundations & Systems',
    note: 'CS fundamentals, sandboxing & CI/CD deployment',
    items: ['Java 25 & C', 'Docker & GitHub Actions', 'Vercel & Cloudflare Tunnel', 'DSA (HackerRank Silver ★★★)', 'Cloud Computing (NPTEL 93%)'],
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    kind: 'Patent',
    title: 'DocSense — AI-Powered Document Intelligence Using RAG',
    issuer: 'Indian Patent Office Application Reference',
    date: '29 Oct 2026',
    id: '202641129116/IPINDIA',
  },
  {
    kind: 'Patent',
    title: 'EDITH — Enhanced Desktop Intelligent Task Handler',
    issuer: 'Indian Patent Office Application Reference',
    date: '13 May 2026',
    id: '202541120436/IPINDIA',
  },
  {
    kind: 'Patent',
    title: 'WebEDX — Modular Learning Management System for Web Education',
    issuer: 'Indian Patent Office Application Reference',
    date: '2 Dec 2025',
    id: '202641060627/IPINDIA',
  },
  {
    kind: 'Publication',
    title: 'EDITH — Enhanced Desktop Intelligent Task Handler',
    issuer: 'IJEDR, vol. 14, issue 2, ref 949',
    date: '5 May 2026',
  },
  {
    kind: 'Publication',
    title: 'WebEDX — Modular LMS for Web Development Education',
    issuer: 'IJPREMS, vol. 5, issue 11, ref 51100060344',
    date: '11 Nov 2025',
  },
  {
    kind: 'Honor',
    title: 'NPTEL Cloud Computing — Elite + Gold (93%, Top 2% of 46,098)',
    issuer: 'IIT Kharagpur / NPTEL',
    date: 'Nov 2026',
    id: 'NOC-4WR8-8KYC-9G3KD',
  },
  {
    kind: 'Honor',
    title: 'SIH 2026 Internal Selection — Nominated for 16-Hour Hackathon Build',
    issuer: 'Sri Shakthi Institute of Engineering and Technology',
    date: 'Sep 2026',
  },
  {
    kind: 'Honor',
    title: '3rd Prize — SIET Kalam Hackathon (Presented Python Phishing Detection)',
    issuer: 'Sri Shakthi Institute of Engineering and Technology',
    date: 'Mar 2025',
  },
  {
    kind: 'Certification',
    title: 'Frontend Development Lab — Responsive Web Design (14 Builds)',
    issuer: 'freeCodeCamp · Semantic HTML5, CSS Grid, Flexbox & Accessibility',
    date: '2024',
    url: 'https://nithesh7718.github.io/freeCodeCamp/',
  },
  {
    kind: 'Certification',
    title: 'AI Agents Fundamentals · Foundation of LLMs',
    issuer: 'Hugging Face',
    date: 'Nov 2026',
  },
  {
    kind: 'Certification',
    title: 'Gemini Certified University Student · Basics of AI',
    issuer: 'Google for Education',
    date: 'Nov 2026',
  },
  {
    kind: 'Certification',
    title: 'Java (Basic) · MongoDB Basics for Students · HCL GUVI Python',
    issuer: 'HackerRank · MongoDB · HCL GUVI',
    date: '2024 — 2026',
    url: 'https://www.hackerrank.com/certificates/3e2a15fde9b2',
  },
];

export const PATH: { when: string; what: string; detail: string }[] = [
  {
    when: '2024 — 2028',
    what: 'B.Tech Information Technology · Sri Shakthi Institute of Engineering and Technology',
    detail: '8.18 CGPA overall across Semesters 1–4 (8.44, 8.32, 8.05, 8.18) with focus on HCI, Applied AI, and Information Retrieval.',
  },
  {
    when: 'Nov 2026',
    what: 'FounderSignal · Great Indian AI Internship Challenge (Gnani AI)',
    detail: 'Built evidence-backed conversation-to-commitment tracker + Telegram AI Day Planner on n8n & Gemini.',
  },
  {
    when: 'Jul — Nov 2026',
    what: 'NPTEL Cloud Computing (IIT Kharagpur) & SIH 2026 Internal Selection',
    detail: 'Scored 93% (Elite + Gold, Top 2% of 46,098) and shipped NER-SHIELD in a 16-hour hackathon sprint.',
  },
  {
    when: 'Dec 2025 — May 2026',
    what: 'The Terminal Paradox, Kalam Xenria ’26 Coordinator & 3 Patent Applications',
    detail: 'Coordinated live coding arena for 60 players at Kalam Xenria ’26; published two papers (IJPREMS, IJEDR) and filed 3 Indian patent applications.',
  },
  {
    when: '2024 — 2025',
    what: 'WebEDX, AyurNutriCare & Frontend Development Lab',
    detail: 'Built the 14-project freeCodeCamp Responsive Web Design Lab, completed HCL GUVI Python, and shipped full-stack React/Node LMS applications.',
  },
];

export const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: 'What internships or engineering roles is Nithesh B S looking for?',
    a: 'I am looking for web development, full-stack (React, Next.js, Node.js, FastAPI), and AI-integration internships, available both remote and on-site.',
  },
  {
    q: 'What production stacks do you build with?',
    a: 'My primary stack pairs Next.js or React + TypeScript on the frontend with FastAPI (Python) or Node.js/Express on the backend, backed by PostgreSQL, MongoDB, Supabase, or Cloud Firestore and deployed with Docker and Vercel.',
  },
  {
    q: 'How can teams verify your projects, coursework, and patents?',
    a: 'Every flagship project links directly to its GitHub repository and Vercel deployment, the 14-build Frontend Development Lab is live at nithesh7718.github.io/freeCodeCamp, patent application references (202641129116, 202541120436, 202641060627) are listed, and IIT Kharagpur NPTEL credential NOC-4WR8-8KYC-9G3KD is verifiable.',
  },
];
