"use client";

import { m } from "framer-motion";
import { Cpu, DatabaseZap, TerminalSquare } from "lucide-react";
import { MaskedReveal } from "@/components/motion/MaskedReveal";
import { SectionShell } from "@/components/motion/SectionShell";
import { PILLARS } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

const PILLAR_ICONS = [TerminalSquare, Cpu, DatabaseZap] as const;

export function PillarsSection() {
  const reduced = usePrefersReducedMotion();

  return (
    <SectionShell id="about" index="03" label="Engineering Pillars">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <MaskedReveal
            as="h2"
            text="I learn by shipping real tools and checking every assumption against source data."
            className="text-section text-[var(--ink)]"
          />
        </div>
        <div className="lg:col-span-4 lg:text-right">
          <p className="font-mono text-xs leading-relaxed tracking-wider text-[var(--muted)] uppercase">
            Auditability over black boxes · Human-in-the-loop by default
          </p>
        </div>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {PILLARS.map((pillar, idx) => {
          const Icon = PILLAR_ICONS[idx] ?? TerminalSquare;
          return (
            <m.article
              key={pillar.index}
              initial={
                reduced
                  ? { opacity: 1 }
                  : { opacity: 0, clipPath: "inset(0% 0% 100% 0%)", y: 14 }
              }
              animate={
                reduced
                  ? { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", y: 0 }
                  : undefined
              }
              whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.34,
                delay: reduced ? 0 : idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={reduced ? undefined : { y: -4 }}
              className="group relative flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-7 transition-[border-color] duration-200 hover:border-[var(--accent)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--accent-text)] uppercase">
                    ({pillar.index}) {pillar.tag}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent-text)]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold text-[var(--ink)]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                  {pillar.summary}
                </p>
              </div>

              <ul className="mt-6 space-y-2 border-t border-[var(--border)] pt-5">
                {pillar.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ink)]"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </m.article>
          );
        })}
      </div>
    </SectionShell>
  );
}
