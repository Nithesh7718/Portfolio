"use client";

import { AnimatePresence, m } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

export function Preloader() {
  const reduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);

  const dismiss = useCallback(() => {
    setVisible(false);
    try {
      sessionStorage.setItem("signal_booted", "1");
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (reduced) return;
    try {
      if (sessionStorage.getItem("signal_booted") === "1") return;
    } catch {
      // Continue
    }

    setVisible(true);
    const timer = window.setTimeout(dismiss, 1150);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [dismiss, reduced]);

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          role="status"
          aria-live="polite"
          aria-label="Signal Trace boot sequence"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{
            opacity: 0,
            y: -12,
            transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
          }}
          className="pointer-events-none fixed top-20 right-0 left-0 z-[80] flex justify-center px-4"
        >
          <div className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)]/95 px-4 py-2 shadow-lg backdrop-blur-md">
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent)] shadow-[0_0_8px_var(--trace-glow)]"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-wider text-[var(--muted)] uppercase">
                <span>SIGNAL TRACE // BOOT</span>
                <span className="font-semibold text-[var(--accent-text)]">OK</span>
              </div>
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-[var(--border)]">
                <m.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full origin-left bg-[var(--accent)]"
                />
              </div>
            </div>
            <button
              type="button"
              onClick={dismiss}
              className="min-h-[44px] shrink-0 rounded-full border border-[var(--border)] px-3.5 py-1.5 font-mono text-[10px] tracking-wider text-[var(--ink)] uppercase transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
            >
              Skip
            </button>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
