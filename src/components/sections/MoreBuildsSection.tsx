"use client";

import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, FileCheck2 } from "lucide-react";
import Image from "next/image";
import { useMemo, useState, type MouseEvent } from "react";
import { MaskedReveal } from "@/components/motion/MaskedReveal";
import { SectionShell } from "@/components/motion/SectionShell";
import {
  ARCHIVE_CATEGORIES,
  MORE_BUILDS,
  type ArchiveBuild,
  type ArchiveCategory,
} from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

export function MoreBuildsSection() {
  const [filter, setFilter] = useState<ArchiveCategory>("All");
  const [hovered, setHovered] = useState<ArchiveBuild | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const reduced = usePrefersReducedMotion();

  const counts = useMemo(() => {
    const map: Record<ArchiveCategory, number> = {
      All: MORE_BUILDS.length,
      "AI & Automation": 0,
      "Full-Stack": 0,
      "Systems & Security": 0,
    };
    for (const item of MORE_BUILDS) {
      map[item.category] += 1;
    }
    return map;
  }, []);

  const items =
    filter === "All"
      ? MORE_BUILDS
      : MORE_BUILDS.filter((item) => item.category === filter);

  const handleRowMove = (e: MouseEvent<HTMLElement>) => {
    if (reduced) return;
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
      return;
    }
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  return (
    <SectionShell id="archive" index="05" label="Selected Work Index">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <MaskedReveal
          as="h2"
          text="Experiments, automations, and research prototypes."
          className="text-section max-w-2xl text-[var(--ink)]"
        />

        <div
          role="group"
          aria-label="Filter archive builds by category"
          className="flex flex-wrap gap-2"
        >
          {ARCHIVE_CATEGORIES.map((category) => {
            const active = filter === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(category)}
                data-cursor="Filter"
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs tracking-wide transition-colors duration-200 ${
                  active
                    ? "border-[var(--accent)] bg-[var(--accent)] font-semibold text-[var(--accent-ink)]"
                    : "border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    active
                      ? "bg-[var(--accent-ink)]/15 text-[var(--accent-ink)]"
                      : "bg-[var(--surface)] text-[var(--ink)]"
                  }`}
                >
                  {counts[category]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Editorial index rows */}
      <m.div
        layout={!reduced}
        className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]"
      >
        <AnimatePresence mode="popLayout">
          {items.map((item, idx) => {
            const primaryHref = item.live ?? item.repo;
            return (
              <m.article
                key={item.index}
                layout={!reduced}
                initial={
                  reduced
                    ? { opacity: 1 }
                    : { opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }
                }
                animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
                exit={
                  reduced
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        clipPath: "inset(0% 0% 100% 0%)",
                        transition: { duration: 0.14 },
                      }
                }
                transition={{
                  duration: 0.24,
                  delay: reduced ? 0 : Math.min(idx * 0.025, 0.12),
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={(e) => {
                  setHovered(item);
                  handleRowMove(e);
                }}
                onMouseMove={handleRowMove}
                onMouseLeave={() => setHovered(null)}
                className="group relative py-6 transition-colors duration-200 hover:bg-[var(--surface)]/55 sm:px-4"
              >
                {/* Stack line on top */}
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--muted)]">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-semibold text-[var(--accent-text)]">
                      {item.index}
                    </span>
                    <span>{item.stack.join(" · ")}</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[var(--ink)]">
                    <FileCheck2
                      className="h-3.5 w-3.5 text-[var(--accent-text)]"
                      aria-hidden="true"
                    />
                    {item.proof}
                  </span>
                </div>

                <div className="grid items-baseline gap-4 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <h3 className="font-display text-xl font-bold text-[var(--ink)] transition-colors group-hover:text-[var(--accent-text)] sm:text-2xl">
                      {item.name}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[var(--muted)]">
                      {item.category} · {item.year}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[var(--muted)] lg:col-span-5">
                    {item.blurb}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 lg:col-span-2 lg:justify-end">
                    {item.live && (
                      <a
                        href={item.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="Open"
                        aria-label={`Open live demo for ${item.name}`}
                        className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {item.repo && (
                      <a
                        href={item.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="Open"
                        aria-label={`Open repository for ${item.name}`}
                        className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-[var(--border)] px-3.5 py-2 font-mono text-xs text-[var(--muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                      >
                        <span>{primaryHref === item.repo ? "Repo" : "Code"}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {!primaryHref && (
                      <span className="font-mono text-[11px] text-[var(--muted)] uppercase">
                        Private / IP Ref
                      </span>
                    )}
                  </div>
                </div>
              </m.article>
            );
          })}
        </AnimatePresence>
      </m.div>

      {/* Cursor-following floating preview image on desktop */}
      {!reduced && hovered && (
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(${cursorPos.x + 24}px, ${cursorPos.y - 110}px, 0)`,
          }}
          className="pointer-events-none fixed top-0 left-0 z-50 hidden w-72 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#111216] p-2 shadow-2xl lg:block"
        >
          <Image
            src={hovered.previewImage}
            alt=""
            width={480}
            height={300}
            className="h-44 w-full rounded-xl object-cover"
          />
        </div>
      )}
    </SectionShell>
  );
}
