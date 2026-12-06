import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Syne } from "next/font/google";
import type { ReactNode } from "react";
import { CustomCursor } from "@/components/chrome/CustomCursor";
import { Preloader } from "@/components/chrome/Preloader";
import { SmoothScrollProvider } from "@/components/chrome/SmoothScrollProvider";
import { ThemeProvider } from "@/components/chrome/ThemeProvider";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { PROFILE, QUICK_ANSWERS } from "@/data/portfolio";
import { getSiteUrl, SITE_META } from "@/lib/site";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["600", "700", "800"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: SITE_META.title,
  description: SITE_META.description,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: SITE_META.title,
    description: SITE_META.description,
    url: siteUrl,
    siteName: "Nithesh B S Portfolio",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_META.title,
    description: SITE_META.description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eeeae2" },
    { media: "(prefers-color-scheme: dark)", color: "#08090c" },
  ],
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  url: siteUrl,
  email: `mailto:${PROFILE.email}`,
  jobTitle: PROFILE.role,
  description: SITE_META.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pollachi",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: PROFILE.education.institution,
  },
  sameAs: PROFILE.socials.map((s) => s.href),
  knowsAbout: [
    "Next.js",
    "TypeScript",
    "React",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "PostGIS",
    "Google Gemini",
    "RAG Architecture",
    "n8n",
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: QUICK_ANSWERS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('signal-theme');
    var theme = (saved === 'dark' || saved === 'light')
      ? saved
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  } catch (e) {
    document.documentElement.dataset.theme = 'light';
  }
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${syne.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased selection:bg-[var(--accent)] selection:text-[var(--accent-ink)]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        <div className="signal-noise" aria-hidden="true" />

        <ThemeProvider>
          <MotionProvider>
            <SmoothScrollProvider>
              <Preloader />
              <CustomCursor />
              {children}
            </SmoothScrollProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
