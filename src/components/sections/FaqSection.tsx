"use client";

import { m } from "framer-motion";
import { MaskedReveal } from "@/components/motion/MaskedReveal";
import { SectionShell } from "@/components/motion/SectionShell";
import { QUICK_ANSWERS } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

export function FaqSection() {
  const reduced = usePrefersReducedMotion();

  return (
    <SectionShell id="faq" index="08" label="Quick Answers">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <MaskedReveal
            as="h2"
            text="Quick answers."
            className="text-section text-[var(--ink)]"
          />
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
            A concise plain-text summary for hiring managers, founders, and engineering teams.
          </p>
        </div>

        <dl className="divide-y divide-[var(--border)] border-y border-[var(--border)] lg:col-span-8">
          {QUICK_ANSWERS.map((item, idx) => (
            <m.div
              key={item.question}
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
                duration: 0.28,
                delay: reduced ? 0 : idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="py-6"
            >
              <dt className="font-display text-lg font-bold text-[var(--ink)] sm:text-xl">
                <span className="mr-2 font-mono text-xs text-[var(--accent-text)]">
                  0{idx + 1}.
                </span>
                {item.question}
              </dt>
              <dd className="mt-2.5 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                {item.answer}
              </dd>
            </m.div>
          ))}
        </dl>
      </div>
    </SectionShell>
  );
}
