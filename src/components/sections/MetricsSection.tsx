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
      const t = Math.min(1, (now - start) / duration);
      setValue(item.target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) rafId = window.requestAnimationFrame(tick);
      else setValue(item.target);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, item.target, reduced]);

  const formatted = reduced
    ? item.displayFallback
    : `${item.prefix ?? ""}${item.decimals ? value.toFixed(item.decimals) : Math.round(value)}${item.suffix ?? ""}`;

  return (
    <m.article
      ref={ref}
      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.32, delay: reduced ? 0 : index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group flex min-h-[210px] flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 transition-colors duration-200 hover:border-[var(--accent)] sm:p-7"
    >
      <p className="font-mono text-xs tracking-wider text-[var(--muted)]">HIGHLIGHT 0{index + 1}</p>
      <div>
        <p className="font-display text-5xl font-bold tracking-tight tabular-nums text-[var(--accent-text)] sm:text-6xl" aria-label={item.displayFallback}>
          {inView ? formatted : item.displayFallback}
        </p>
        <h3 className="mt-3 text-base font-semibold text-[var(--ink)]">{item.label}</h3>
        <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{item.context}</p>
      </div>
    </m.article>
  );
}

export function MetricsSection() {
  return (
    <SectionShell id="metrics" index="02" label="A Few Highlights">
      <h2 className="sr-only">A few highlights</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {METRICS.map((item, idx) => (
          <AnimatedMetric key={item.id} item={item} index={idx} />
        ))}
      </div>
    </SectionShell>
  );
}
