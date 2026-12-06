export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return "https://nithesh-portfolio.vercel.app";
  return raw.replace(/\/+$/, "");
}

export const SITE_META = {
  title: "Nithesh B S — Full-Stack & AI Systems Portfolio",
  description:
    "Nithesh B S (B.Tech IT '28, SIET Coimbatore): Full-stack & AI engineer building Next.js, FastAPI, and Gemini systems with evidence graphs, 3 patent applications filed, and NPTEL Top 2% Cloud Computing.",
  ogAlt: "Nithesh B S — Signal Trace Portfolio",
} as const;
