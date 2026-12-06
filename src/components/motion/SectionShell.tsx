"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

type SectionShellProps = {
  id: string;
  index: string;
  label: string;
  children: ReactNode;
  className?: string;
};

const EASE_TRACE = [0.22, 1, 0.36, 1] as const;

export function SectionShell({
  id,
  index,
  label,
  children,
  className = "",
}: SectionShellProps) {
  const reduced = usePrefersReducedMotion();

  return (
    <section
      id={id}
      data-trace-section={index}
      data-trace-label={label}
      className={`relative scroll-mt-20 border-t border-[var(--border)] py-20 md:py-28 lg:py-32 ${className}`}
    >
      <m.div
        initial={
          reduced
            ? { opacity: 1 }
            : { opacity: 0, scale: 0.988, clipPath: "inset(3% 0% 0% 0%)" }
        }
        animate={
          reduced
            ? { opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0%)" }
            : undefined
        }
        whileInView={
          reduced
            ? { opacity: 1 }
            : { opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0%)" }
        }
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: reduced ? 0.15 : 0.36, ease: EASE_TRACE }}
      >
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:pl-20 lg:pr-12">
          <div className="mb-10 flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-[var(--muted)] uppercase">
            <span
              className="inline-flex h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--trace-glow)]"
              aria-hidden="true"
            />
            <span className="font-semibold text-[var(--accent-text)]">
              ({index})
            </span>
            <span>{label}</span>
          </div>
          {children}
        </div>
      </m.div>
    </section>
  );
}
