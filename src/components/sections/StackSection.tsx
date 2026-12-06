"use client";

import { m } from "framer-motion";
import { MaskedReveal } from "@/components/motion/MaskedReveal";
import { SectionShell } from "@/components/motion/SectionShell";
import { PROFILE, STACK_GROUPS } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

export function StackSection() {
  const reduced = usePrefersReducedMotion();

  return (
    <SectionShell id="stack" index="06" label="Skills & Tooling">
      <div className="max-w-3xl">
        <MaskedReveal
          as="h2"
          text={PROFILE.skillsLead}
          className="text-section text-[var(--ink)]"
        />
      </div>

      {/* Grouped editorial lists (no card grid, existing skill items only) */}
      <div className="mt-12 divide-y divide-[var(--border)] border-y border-[var(--border)]">
        {STACK_GROUPS.map((group, idx) => (
          <m.div
            key={group.id}
            initial={
              reduced
                ? { opacity: 1 }
                : { opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }
            }
            animate={
              reduced
                ? { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }
                : undefined
            }
            whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.3,
              delay: reduced ? 0 : idx * 0.04,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="grid gap-4 py-7 md:grid-cols-12 md:items-baseline"
          >
            <div className="md:col-span-4">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-semibold text-[var(--accent-text)]">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-2xl font-bold text-[var(--ink)]">
                  {group.title}
                </h3>
              </div>
              <p className="mt-1 font-mono text-xs text-[var(--muted)]">
                {group.subtitle}
              </p>
            </div>

            <ul className="flex flex-wrap gap-x-6 gap-y-2 md:col-span-8">
              {group.items.map((tech) => (
                <li
                  key={tech}
                  className="inline-flex items-center gap-2 font-mono text-sm text-[var(--ink)]"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{tech}</span>
                </li>
              ))}
            </ul>
          </m.div>
        ))}
      </div>
    </SectionShell>
  );
}
