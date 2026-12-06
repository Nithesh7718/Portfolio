"use client";

import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useSmoothScroll } from "@/components/chrome/SmoothScrollProvider";
import { FlagshipSceneVisual } from "@/components/sections/FlagshipVisuals";
import { FLAGSHIP_PROJECTS } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";
import { useViewTransitionNavigate } from "@/lib/viewTransition";

export function FlagshipSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const scrollTriggerRef = useRef<ScrollTriggerType | null>(null);
  const [activeScene, setActiveScene] = useState(0);
  const reduced = usePrefersReducedMotion();
  const navigate = useViewTransitionNavigate();
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || reduced || typeof window === "undefined") return;
    if (window.innerWidth < 1024) return;

    let cancelled = false;
    let revertFn: (() => void) | undefined;

    const setupGsap = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const mm = gsap.matchMedia();

        mm.add("(min-width: 1024px)", () => {
          const getDistance = () =>
            Math.max(0, track.scrollWidth - window.innerWidth);

          const tween = gsap.to(track, {
            x: () => -getDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${Math.max(960, getDistance() + 360)}`,
              pin: true,
              scrub: 0.35,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const idx = Math.min(
                  FLAGSHIP_PROJECTS.length - 1,
                  Math.round(self.progress * (FLAGSHIP_PROJECTS.length - 1))
                );
                setActiveScene(idx);
              },
            },
          });
          scrollTriggerRef.current = tween.scrollTrigger ?? null;
        });

        return () => {
          scrollTriggerRef.current = null;
          mm.revert();
        };
      }, sectionRef);

      revertFn = () => {
        scrollTriggerRef.current = null;
        ctx.revert();
      };
    };

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    let idleId: number | undefined;
    let timerId: number | undefined;

    if (typeof w.requestIdleCallback === "function") {
      idleId = w.requestIdleCallback(() => void setupGsap(), { timeout: 600 });
    } else {
      timerId = window.setTimeout(() => void setupGsap(), 150);
    }

    return () => {
      cancelled = true;
      if (idleId !== undefined && typeof w.cancelIdleCallback === "function") {
        w.cancelIdleCallback(idleId);
      }
      if (timerId !== undefined) window.clearTimeout(timerId);
      revertFn?.();
    };
  }, [reduced]);

  const jumpToScene = useCallback(
    (idx: number, instant = false) => {
      const clamped = Math.max(0, Math.min(FLAGSHIP_PROJECTS.length - 1, idx));
      setActiveScene(clamped);
      const el = document.getElementById(`flagship-scene-${clamped}`);
      if (window.innerWidth < 1024 || reduced || !scrollTriggerRef.current) {
        el?.scrollIntoView({
          behavior: reduced || instant ? "auto" : "smooth",
          block: "start",
        });
        return;
      }
      const trigger = scrollTriggerRef.current;
      const targetScroll =
        trigger.start +
        (trigger.end - trigger.start) *
          (clamped / (FLAGSHIP_PROJECTS.length - 1));
      scrollTo(targetScroll, { immediate: instant });
      if (instant) {
        trigger.update();
      }
    },
    [reduced, scrollTo]
  );

  const syncSceneOnFocus = useCallback(
    (idx: number) => {
      if (typeof window === "undefined") return;
      if (window.innerWidth < 1024 || reduced) return;
      if (!scrollTriggerRef.current) return;
      // Reset any native browser horizontal scrollLeft inside the clipped container
      if (sectionRef.current && sectionRef.current.scrollLeft !== 0) {
        sectionRef.current.scrollLeft = 0;
      }
      if (activeScene !== idx) {
        jumpToScene(idx, true);
      }
    },
    [activeScene, jumpToScene, reduced]
  );

  return (
    <section
      id="work"
      ref={sectionRef}
      data-trace-section="04"
      data-trace-label="Flagship Work"
      className="relative overflow-x-clip border-t border-[var(--border)] bg-[var(--bg)] py-16 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:pt-22 lg:pb-10"
    >
      <div className="mx-auto mb-7 flex w-full max-w-[1360px] flex-wrap items-end justify-between gap-4 px-5 sm:px-8 lg:mb-5 lg:pl-20 lg:pr-12">
        <div>
          <div className="mb-2.5 flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-[var(--muted)] uppercase">
            <span
              className="inline-flex h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--trace-glow)]"
              aria-hidden="true"
            />
            <span className="font-semibold text-[var(--accent-text)]">(04)</span>
            <span>Flagship Systems</span>
          </div>
          <h2 className="text-section text-[var(--ink)]">
            Four problems, built end to end.
          </h2>
        </div>

        <div
          className="flex items-center gap-2 font-mono text-xs"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") jumpToScene(activeScene - 1);
            if (e.key === "ArrowRight") jumpToScene(activeScene + 1);
          }}
        >
          <span className="mr-2 text-[var(--muted)]" aria-live="polite">
            SCENE 0{activeScene + 1} / 0{FLAGSHIP_PROJECTS.length}
          </span>
          <button
            type="button"
            onClick={() => jumpToScene(activeScene - 1)}
            disabled={activeScene === 0}
            aria-label="Previous flagship project"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] disabled:opacity-35"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => jumpToScene(activeScene + 1)}
            disabled={activeScene === FLAGSHIP_PROJECTS.length - 1}
            aria-label="Next flagship project"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] disabled:opacity-35"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Desktop horizontal pinned track / Mobile vertical stack */}
      <div
        ref={trackRef}
        className="flex flex-col gap-8 px-5 sm:px-8 lg:w-max lg:flex-row lg:gap-0 lg:px-0"
      >
        {FLAGSHIP_PROJECTS.map((project, idx) => (
          <article
            key={project.slug}
            id={`flagship-scene-${idx}`}
            onFocusCapture={() => syncSceneOnFocus(idx)}
            className="w-full shrink-0 lg:w-screen lg:px-20"
          >
            <div className="mx-auto grid max-w-[1260px] items-center gap-7 rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-6 shadow-sm sm:p-8 lg:grid-cols-12 lg:gap-9 lg:p-9">
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-4xl font-extrabold tracking-tighter text-[var(--accent)] sm:text-5xl">
                        {project.index}
                      </span>
                      <span className="font-mono text-xs tracking-wider text-[var(--muted)] uppercase">
                        {project.category}
                      </span>
                    </div>
                    <span className="rounded-full border border-[var(--border)] px-3 py-1 font-mono text-xs text-[var(--muted)]">
                      {project.year}
                    </span>
                  </div>

                  <h3
                    className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl"
                    style={{ viewTransitionName: `work-title-${project.slug}` }}
                  >
                    {project.name}
                  </h3>

                  {/* Problem-first storytelling */}
                  <div className="mt-4 space-y-2.5 border-l-2 border-[var(--accent)] pl-4">
                    <p className="text-sm leading-relaxed text-[var(--muted)]">
                      <span className="font-mono text-[11px] font-semibold tracking-wider text-[var(--ink)] uppercase">
                        Before:{" "}
                      </span>
                      {project.before}
                    </p>
                    <p className="text-sm leading-relaxed font-medium text-[var(--ink)] sm:text-base">
                      <span className="font-mono text-[11px] font-semibold tracking-wider text-[var(--accent-text)] uppercase">
                        What I built:{" "}
                      </span>
                      {project.built}
                    </p>
                  </div>

                  {/* Three big stat counters */}
                  <dl className="mt-5 grid grid-cols-3 gap-2.5 border-y border-[var(--border)] py-4">
                    {project.stats.map((stat) => (
                      <div key={stat.label} className="min-w-0">
                        <dd className="font-display text-2xl font-extrabold tracking-tight text-[var(--accent-text)] sm:text-3xl">
                          {stat.value}
                        </dd>
                        <dt className="mt-0.5 text-xs font-semibold text-[var(--ink)]">
                          {stat.label}
                        </dt>
                        <dd className="font-mono text-[10px] leading-snug text-[var(--muted)]">
                          {stat.detail}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link
                    href={project.route}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(project.route);
                    }}
                    data-cursor="View"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90"
                  >
                    <span>Case study</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="Open"
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 py-2.5 font-mono text-xs text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                    >
                      <span>Live</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="Open"
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--border)] px-4 py-2.5 font-mono text-xs text-[var(--muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                    >
                      <span>GitHub</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              <div
                className="lg:col-span-6"
                style={{ viewTransitionName: `work-visual-${project.slug}` }}
              >
                <FlagshipSceneVisual project={project} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
