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
    <SectionShell id="about" index="03" label="What I Work On">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <MaskedReveal
            as="h2"
            text="I enjoy turning practical problems into software people can use."
            className="text-section text-[var(--ink)]"
          />
        </div>
        <div className="lg:col-span-4 lg:text-right">
          <p className="text-sm leading-relaxed text-[var(--muted)]">
            My interests span user-focused interfaces, applied AI, and systems that make information easier to work with.
          </p>
        </div>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {PILLARS.map((pillar, idx) => {
          const Icon = PILLAR_ICONS[idx] ?? TerminalSquare;
          const titles = ["Interfaces & User Experience", "Applied AI & Automation", "Data & Information Systems"];
          const descriptions = [
            "Building clear, responsive interfaces that make complex tasks easier to understand and complete.",
            "Exploring LLM-powered applications, agents, and workflow automations with sensible human oversight.",
            "Working with structured data, search, and retrieval to make information useful and traceable.",
          ];
          return (
            <m.article
              key={pillar.index}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.34, delay: reduced ? 0 : idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduced ? undefined : { y: -4 }}
              className="group flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-7 transition-colors duration-200 hover:border-[var(--accent)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold tracking-[0.12em] text-[var(--accent-text)]">0{idx + 1} / INTEREST</span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent-text)]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold text-[var(--ink)]">{titles[idx]}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--muted)]">{descriptions[idx]}</p>
              <p className="mt-6 border-t border-[var(--border)] pt-5 text-xs leading-relaxed text-[var(--muted)]">
                {pillar.capabilities.slice(0, 2).join(" · ")}
              </p>
            </m.article>
          );
        })}
      </div>
    </SectionShell>
  );
}
