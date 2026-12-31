import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative overflow-hidden border-b border-[var(--border)] pb-16 pt-28 sm:pb-20 sm:pt-36 lg:pb-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_24%,var(--accent-dim),transparent_38%)]" />
      <div className="relative mx-auto grid w-full max-w-[1180px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.25fr_.75fr] lg:gap-16">
        <div className="relative z-10">
          <div className="mb-7 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--ink)]">
              <span className="h-2 w-2 rounded-full bg-[var(--success)]" />
              Open to internships
            </span>
            <span className="font-mono text-xs text-[var(--muted)]">POLLACHI, TAMIL NADU · INDIA</span>
          </div>

          <p className="mb-3 font-mono text-sm font-semibold tracking-[.12em] text-[var(--accent-text)]">
            HELLO, I&apos;M
          </p>
          <h1 id="hero-title" className="font-display text-[clamp(3.8rem,9vw,7.6rem)] font-extrabold leading-[.88] tracking-[-.075em] text-[var(--ink)]">
            Nithesh<br /><span className="text-[var(--accent)]">B S.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-xl font-semibold leading-snug text-[var(--ink)] sm:text-2xl">
            B.Tech IT student building practical software and AI-powered systems.
          </p>
          <p className="mt-4 max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg">
            I enjoy understanding real workflows, solving the problems behind them, and turning those ideas into useful, reliable applications. Currently exploring AI engineering and forward deployed engineering.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-bold text-[var(--accent-ink)] transition-transform hover:-translate-y-0.5">
              Explore my work <ArrowDownRight className="h-4 w-4" />
            </a>
            <a href={PROFILE.resumeUrl} download className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-5 py-3 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)]">
              <FileText className="h-4 w-4" /> Resume
            </a>
            <a href={`mailto:${PROFILE.email}`} className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-[var(--ink)] transition-colors hover:text-[var(--accent-text)]">
              Contact <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--border)] pt-6">
            <span className="font-mono text-[11px] tracking-wider text-[var(--muted)]">FIND ME</span>
            {PROFILE.socials.filter((item) => item.label === "GitHub" || item.label === "LinkedIn").map((item) => (
              <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ink)] hover:text-[var(--accent-text)]">
                {item.label === "GitHub" ? <Github className="h-4 w-4" /> : <Linkedin className="h-4 w-4" />}
                {item.label}<ArrowUpRight className="h-3 w-3" />
              </a>
            ))}
            <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ink)] hover:text-[var(--accent-text)]">
              <Mail className="h-4 w-4" /> Email
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[370px] lg:max-w-[410px]">
          <div aria-hidden="true" className="absolute -inset-4 rotate-3 rounded-[2rem] border border-[var(--accent)]/35" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] border border-[var(--border-strong)] bg-[var(--surface)] shadow-xl">
            <Image src={PROFILE.portrait} alt={PROFILE.portraitAlt} fill priority sizes="(max-width: 1024px) 80vw, 410px" className="object-cover object-top" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111216]/80 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <p className="font-mono text-xs tracking-widest text-white/70">CURRENTLY</p>
              <p className="mt-1 text-lg font-bold">B.Tech Information Technology</p>
              <p className="text-sm text-white/75">Sri Shakthi Institute · 2024–2028</p>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-5 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-4 py-3 shadow-lg sm:-left-10">
            <p className="font-mono text-[10px] tracking-wider text-[var(--muted)]">BUILDING WITH</p>
            <p className="mt-1 text-sm font-bold text-[var(--ink)]">Code · AI · Automation</p>
          </div>
        </div>
      </div>
    </section>
  );
}
