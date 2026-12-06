"use client";

import { m } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, FileText, Terminal } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { useSmoothScroll } from "@/components/chrome/SmoothScrollProvider";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { MaskedWordmark } from "@/components/motion/MaskedReveal";
import { StaticSignalFallback } from "@/components/sections/HeroSignalCanvas";
import {
  HERO_FLOATING_TAGS,
  HERO_TICKER_ITEMS,
  HERO_WHOAMI,
  PROFILE,
} from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

const HeroSignalCanvas = dynamic(
  () => import("@/components/sections/HeroSignalCanvas"),
  {
    ssr: false,
    loading: () => <StaticSignalFallback />,
  }
);

const EASE_TRACE = [0.22, 1, 0.36, 1] as const;

const TAG_LAYOUT = [
  { top: "6%", left: "-6%", depth: 14, delay: "0s" },
  { top: "18%", right: "-7%", depth: -12, delay: "0.7s" },
  { top: "44%", left: "-9%", depth: 10, delay: "1.4s" },
  { top: "52%", right: "-8%", depth: -16, delay: "2.1s" },
  { bottom: "19%", left: "-7%", depth: 12, delay: "1.0s" },
  { bottom: "17%", right: "-6%", depth: -10, delay: "1.8s" },
] as const;

function TerminalWhoamiCard() {
  const reduced = usePrefersReducedMotion();
  const fullText = useMemo(() => JSON.stringify(HERO_WHOAMI, null, 2), []);
  const [typedLen, setTypedLen] = useState(fullText.length);

  useEffect(() => {
    if (reduced) {
      setTypedLen(fullText.length);
      return;
    }

    // Animate typing only visually within a pre-sized container (zero CLS)
    let i = 0;
    setTypedLen(0);
    const interval = window.setInterval(() => {
      i += 6;
      if (i >= fullText.length) {
        setTypedLen(fullText.length);
        window.clearInterval(interval);
      } else {
        setTypedLen(i);
      }
    }, 20);

    return () => window.clearInterval(interval);
  }, [fullText, reduced]);

  return (
    <a
      href="/whoami.json"
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="JSON"
      className="group block rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-elevated)]/95 p-4 shadow-sm transition-colors duration-200 hover:border-[var(--accent)] sm:p-5"
    >
      <div className="flex items-center justify-between border-b border-[var(--border)] pb-2.5 font-mono text-[11px] text-[var(--muted)]">
        <span className="flex items-center gap-2 font-semibold text-[var(--ink)]">
          <Terminal className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
          <span>$ cat /whoami.json</span>
        </span>
        <span className="inline-flex items-center gap-1 text-[var(--accent-text)]">
          <span>RAW JSON</span>
          <ArrowUpRight
            className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </div>

      <span className="sr-only"> (opens JSON payload in new tab)</span>

      {/* Pre-sized container locks height from initial paint to prevent layout shifts */}
      <pre className="relative mt-3 overflow-x-auto font-mono text-[11px] leading-relaxed text-[var(--ink)] sm:text-xs">
        <code aria-hidden="true" className="invisible block select-none">
          {fullText}
        </code>
        <code className="absolute inset-0 block">
          {fullText.slice(0, typedLen)}
          <span
            aria-hidden="true"
            className="ml-0.5 inline-block h-3.5 w-1.5 bg-[var(--accent)] align-middle motion-safe:animate-pulse"
          />
        </code>
      </pre>
    </a>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(true);
  const [mountDesktopCanvas, setMountDesktopCanvas] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const { scrollTo } = useSmoothScroll();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || typeof window === "undefined") {
      setMountDesktopCanvas(false);
      return;
    }

    const isDesktop = window.innerWidth >= 768;
    const cores = navigator.hardwareConcurrency ?? 8;
    if (!isDesktop || cores <= 2) {
      setMountDesktopCanvas(false);
      return;
    }

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    let idleId: number | undefined;
    let timerId: number | undefined;

    if (typeof w.requestIdleCallback === "function") {
      idleId = w.requestIdleCallback(() => setMountDesktopCanvas(true), {
        timeout: 700,
      });
    } else {
      timerId = window.setTimeout(() => setMountDesktopCanvas(true), 220);
    }

    return () => {
      if (idleId !== undefined && typeof w.cancelIdleCallback === "function") {
        w.cancelIdleCallback(idleId);
      }
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, [reduced]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (reduced) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({ x: nx, y: ny });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      data-trace-section="01"
      data-trace-label="Signal"
      className="relative flex min-h-[min(100dvh,980px)] flex-col justify-between overflow-hidden pt-24 pb-6 md:pt-28"
    >
      {mountDesktopCanvas ? (
        <HeroSignalCanvas inView={inView} pointer={pointer} />
      ) : (
        <StaticSignalFallback />
      )}

      {/* Subtle architectural paper grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,#000_35%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:pl-20 lg:pr-12">
        {/* Top meta bar: (01) + status chip */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--accent-text)] uppercase">
            (01) Signal Trace
          </span>
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)]/90 px-3.5 py-1.5 font-mono text-[11px] text-[var(--ink)]">
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent)] shadow-[0_0_8px_var(--trace-glow)]"
              aria-hidden="true"
            />
            <span>{PROFILE.statusChip}</span>
          </div>
        </div>

        {/* Viewport-spanning giant wordmark */}
        <div className="mt-5 border-b border-[var(--border)] pb-6 md:pb-8">
          <MaskedWordmark
            primary="Nithesh"
            accent="B S"
            className="text-wordmark text-[var(--ink)]"
          />
          <m.p
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: reduced ? 0 : 0.14, ease: EASE_TRACE }}
            className="mt-4 max-w-2xl text-lg font-medium text-[var(--ink)] sm:text-xl md:text-2xl"
          >
            {PROFILE.subline}
          </m.p>
        </div>

        {/* Asymmetric lower grid: Terminal whoami + CTAs + Masked Cutout Portrait */}
        <div className="mt-8 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <m.div
              initial={
                reduced
                  ? { opacity: 1 }
                  : { opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }
              }
              animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
              transition={{ duration: 0.36, delay: reduced ? 0 : 0.18, ease: EASE_TRACE }}
            >
              <TerminalWhoamiCard />
            </m.div>

            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton
                onClick={() => scrollTo("#work")}
                cursorLabel="View"
                className="bg-[var(--accent)] font-semibold text-[var(--accent-ink)] hover:opacity-90"
              >
                <span>Explore Flagships</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                href={PROFILE.resumeUrl}
                download
                cursorLabel="PDF"
                className="border border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Resume (PDF)</span>
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollTo("#contact")}
                cursorLabel="Open"
                className="border border-[var(--border)] bg-transparent text-[var(--ink)] hover:border-[var(--border-strong)] hover:bg-[var(--surface)]"
              >
                <span>Hire / Contact</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
            </div>
          </div>

          {/* Masked cutout portrait + floating tech tags */}
          <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[330px] lg:col-span-5 lg:ml-auto lg:max-w-[350px]">
            <div
              tabIndex={0}
              data-cursor="Trace"
              className="portrait-cutout-wrap group relative aspect-[4/5] w-full overflow-hidden rounded-[44%_44%_18%_18%/32%_32%_12%_12%] border border-[var(--border-strong)] bg-[#111216] shadow-md"
            >
              <Image
                src={PROFILE.portrait}
                alt={PROFILE.portraitAlt}
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 640px) 300px, (max-width: 1024px) 330px, 350px"
                className="portrait-cutout-img object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111216]/85 via-transparent to-transparent"
              />
              <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between rounded-lg border border-white/15 bg-[#111216]/85 px-3 py-1.5 font-mono text-[10px] tracking-wider text-[#f2f1ec] uppercase backdrop-blur-sm">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  SIET &apos;28
                </span>
                <span>CGPA 8.18</span>
              </div>
            </div>

            {HERO_FLOATING_TAGS.map((tag, idx) => {
              const pos = TAG_LAYOUT[idx] ?? TAG_LAYOUT[0];
              const tx = reduced ? 0 : pointer.x * pos.depth;
              const ty = reduced ? 0 : pointer.y * (pos.depth * 0.65);
              return (
                <div
                  key={tag}
                  aria-hidden="true"
                  style={{
                    ...pos,
                    transform: `translate3d(${tx}px, ${ty}px, 0)`,
                    transition: "transform 260ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                  className="pointer-events-none absolute z-20"
                >
                  <span
                    style={{ animationDelay: pos.delay }}
                    className="tag-drift inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)]/95 px-3 py-1 font-mono text-[11px] font-medium text-[var(--ink)] shadow-sm backdrop-blur-sm"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    {tag}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Slow tech marquee ticker directly under the hero (pause on hover & reduced-motion safe) */}
      <div className="relative z-10 mt-10 border-y border-[var(--border)] bg-[var(--surface)]/70 py-3">
        <div
          className="marquee-wrapper overflow-hidden"
          aria-label="Core engineering focus areas"
        >
          <div
            className="marquee-track gap-6"
            data-running={reduced ? "false" : "true"}
          >
            {[...HERO_TICKER_ITEMS, ...HERO_TICKER_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-3 font-mono text-xs tracking-wider whitespace-nowrap text-[var(--muted)] uppercase"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
