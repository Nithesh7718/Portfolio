"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

export function CustomCursor() {
  const reduced = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string>("");
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reduced) {
      setEnabled(false);
      document.body.classList.remove("has-custom-cursor");
      return;
    }

    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => {
      setEnabled(mq.matches);
      document.body.classList.toggle("has-custom-cursor", mq.matches);
    };
    sync();
    mq.addEventListener("change", sync);

    return () => {
      mq.removeEventListener("change", sync);
      document.body.classList.remove("has-custom-cursor");
    };
  }, [reduced]);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const customEl = target?.closest<HTMLElement>("[data-cursor]");
      const interactiveEl = target?.closest<HTMLElement>(
        "a, button, input, select, textarea, [role='button']"
      );

      if (customEl) {
        setActive(true);
        setLabel(customEl.dataset.cursor ?? "");
      } else if (interactiveEl) {
        setActive(true);
        setLabel(interactiveEl.tagName === "A" ? "Open" : "");
      } else {
        setActive(false);
        setLabel("");
      }
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(${
          active ? 1.55 : 1
        })`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled, active]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90]"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 180ms ease" }}
    >
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--trace-glow)]"
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 -ml-5 -mt-5 flex h-10 w-10 items-center justify-center rounded-full border transition-[border-color,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          active
            ? "border-[var(--accent)] bg-[var(--accent-dim)]"
            : "border-[var(--border-strong)] bg-transparent"
        }`}
      >
        {label && (
          <span className="font-mono text-[8px] font-bold tracking-[0.12em] text-[var(--accent-text)] uppercase">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
