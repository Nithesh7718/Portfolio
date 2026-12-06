"use client";

import { useEffect, useState } from "react";
import { useSmoothScroll } from "@/components/chrome/SmoothScrollProvider";

const TRACE_NODES = [
  { id: "hero", index: "01", label: "Signal" },
  { id: "metrics", index: "02", label: "Telemetry" },
  { id: "about", index: "03", label: "Pillars" },
  { id: "work", index: "04", label: "Flagships" },
  { id: "archive", index: "05", label: "Selected Index" },
  { id: "stack", index: "06", label: "Skills" },
  { id: "credentials", index: "07", label: "Credentials" },
  { id: "faq", index: "08", label: "Quick Answers" },
  { id: "contact", index: "09", label: "Contact" },
] as const;

export function SignalSpine() {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>("hero");
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / max)));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });

    const sections = TRACE_NODES.map((n) => document.getElementById(n.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-28% 0px -45% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      observer.disconnect();
    };
  }, []);

  const dashTotal = 680;
  const dashOffset = dashTotal * (1 - progress);

  return (
    <aside
      aria-label="Section trace navigation"
      className="fixed top-1/2 left-4 z-40 hidden -translate-y-1/2 flex-col items-center lg:flex"
    >
      <div className="relative flex flex-col items-center py-2">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 680"
          className="pointer-events-none absolute top-3 bottom-3 left-1/2 h-[calc(100%-24px)] w-6 -translate-x-1/2 overflow-visible"
          preserveAspectRatio="none"
        >
          <path
            d="M12 0 L12 680"
            stroke="var(--trace-track)"
            strokeWidth="1.25"
            fill="none"
          />
          <path
            d="M12 0 L12 680"
            stroke="var(--accent)"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={dashTotal}
            strokeDashoffset={dashOffset}
            style={{
              filter: "drop-shadow(0 0 6px var(--trace-glow))",
            }}
          />
        </svg>

        <ul className="relative z-10 flex flex-col gap-4">
          {TRACE_NODES.map((node) => {
            const isActive = activeId === node.id;
            return (
              <li key={node.id}>
                <button
                  type="button"
                  onClick={() => scrollTo(`#${node.id}`)}
                  aria-label={`Jump to (${node.index}) ${node.label}`}
                  aria-current={isActive ? "location" : undefined}
                  data-cursor="Trace"
                  className="group relative flex h-7 w-7 items-center justify-center rounded-full"
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full border transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "scale-125 border-[var(--accent)] bg-[var(--accent)] shadow-[0_0_12px_var(--trace-glow)]"
                        : "border-[var(--border-strong)] bg-[var(--bg)] group-hover:border-[var(--accent)]"
                    }`}
                  />
                  <span className="pointer-events-none absolute left-8 rounded-md border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[10px] tracking-wider whitespace-nowrap text-[var(--ink)] uppercase opacity-0 shadow-sm transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
                    ({node.index}) {node.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
