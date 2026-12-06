"use client";

import { m, useInView } from "framer-motion";
import { useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

type MaskedRevealProps = {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
};

const EASE_TRACE = [0.22, 1, 0.36, 1] as const;

export function MaskedReveal({
  text,
  className = "",
  delay = 0,
  as = "p",
}: MaskedRevealProps) {
  const reduced = usePrefersReducedMotion();
  const containerRef = useRef<
    HTMLHeadingElement & HTMLParagraphElement & HTMLSpanElement
  >(null);
  const inView = useInView(containerRef, { once: true, amount: "some" });
  const words = text.split(" ");
  const Tag = as;

  if (reduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag ref={containerRef} className={className} aria-label={text}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom"
          aria-hidden="true"
        >
          <m.span
            className="inline-block will-change-transform"
            initial={{ y: "105%", opacity: 0 }}
            animate={inView ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
            transition={{
              duration: 0.36,
              delay: delay + Math.min(idx * 0.028, 0.22),
              ease: EASE_TRACE,
            }}
          >
            {word}
            {idx < words.length - 1 ? "\u00A0" : ""}
          </m.span>
        </span>
      ))}
    </Tag>
  );
}

export function MaskedWordmark({
  primary,
  accent,
  className = "",
}: {
  primary: string;
  accent: string;
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();
  const primaryChars = Array.from(primary);
  const accentChars = Array.from(accent);

  if (reduced) {
    return (
      <h1 className={className}>
        <span>{primary} </span>
        <span className="text-[var(--accent)]">{accent}</span>
      </h1>
    );
  }

  return (
    <h1 className={className} aria-label={`${primary} ${accent}`}>
      <span aria-hidden="true">
        {primaryChars.map((ch, idx) => (
          <span
            key={`p-${idx}`}
            className="inline-block overflow-hidden align-bottom"
          >
            <m.span
              className="inline-block will-change-transform"
              initial={{ y: "108%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 0.38,
                delay: Math.min(idx * 0.025, 0.18),
                ease: EASE_TRACE,
              }}
            >
              {ch === " " ? "\u00A0" : ch}
            </m.span>
          </span>
        ))}
        {"\u00A0"}
        <span className="trace-glitch">
          {accentChars.map((ch, idx) => (
            <span
              key={`a-${idx}`}
              className="inline-block overflow-hidden align-bottom"
            >
              <m.span
                className="inline-block will-change-transform"
                initial={{ y: "108%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.4,
                  delay: 0.18 + idx * 0.035,
                  ease: EASE_TRACE,
                }}
              >
                {ch === " " ? "\u00A0" : ch}
              </m.span>
            </span>
          ))}
        </span>
      </span>
    </h1>
  );
}
