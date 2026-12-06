"use client";

import { m, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SectionShell } from "@/components/motion/SectionShell";
import { METRICS, type MetricItem } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

function AnimatedMetric({ item, index }: { item: MetricItem; index: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setValue(item.target);
      return;
    }

    let rafId = 0;
    const duration = 850;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(item.target * eased);
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setValue(item.target);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, item.target, reduced]);

  const formatted = reduced
    ? item.displayFallback
    : `${item.prefix ?? ""}${
        item.decimals ? value.toFixed(item.decimals) : Math.round(value)
      }${item.suffix ?? ""}`;

  return (
    <m.article
      ref={ref}
      initial={
        reduced
          ? { opacity: 1 }
          : { opacity: 0, clipPath: "inset(0% 0% 100% 0%)", y: 12 }
      }
      animate={
        reduced
          ? { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", y: 0 }
          : undefined
      }
      whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.32,
        delay: reduced ? 0 : Math.min(index * 0.04, 0.16),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 transition-colors duration-200 hover:border-[var(--accent)]"
    >
      <div className="flex items-center justify-between font-mono text-[11px] tracking-widest text-[var(--muted)] uppercase">
        <span>NODE 0{index + 1}</span>
        <span
          className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] opacity-75 transition-opacity group-hover:opacity-100"
          aria-hidden="true"
        />
      </div>

      <p
        className="mt-5 font-display text-4xl font-bold tracking-tight tabular-nums sm:text-5xl"
        aria-label={item.displayFallback}
      >
        <span className="text-[var(--accent-text)]">
          {inView ? formatted : item.displayFallback}
        </span>
      </p>

      <div className="mt-4 space-y-1">
        <h3 className="text-base font-semibold text-[var(--ink)]">{item.label}</h3>
        <p className="font-mono text-xs leading-relaxed text-[var(--muted)]">
          {item.context}
        </p>
      </div>
    </m.article>
  );
}

export function MetricsSection() {
  return (
    <SectionShell id="metrics" index="02" label="Verified Telemetry">
      <h2 className="sr-only">Verified Telemetry</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {METRICS.map((item, idx) => (
          <AnimatedMetric key={item.id} item={item} index={idx} />
        ))}
      </div>
    </SectionShell>
  );
}
