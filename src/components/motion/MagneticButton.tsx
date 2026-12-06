"use client";

import Link from "next/link";
import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  download?: boolean;
  target?: string;
  rel?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  cursorLabel?: string;
  ariaLabel?: string;
};

export function MagneticButton({
  children,
  className = "",
  href,
  download,
  target,
  rel,
  onClick,
  type = "button",
  disabled = false,
  cursorLabel = "Open",
  ariaLabel,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const reduced = usePrefersReducedMotion();

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced || disabled) return;
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    setOffset({
      x: Math.max(-10, Math.min(10, dx)),
      y: Math.max(-8, Math.min(8, dy)),
    });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  const innerStyle = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
  };

  const baseClass = `inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium tracking-tight transition-[background-color,color,border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${className}`;

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className="inline-flex"
      style={innerStyle}
      data-cursor={cursorLabel}
    >
      {href ? (
        href.startsWith("/") && !download && !href.endsWith(".pdf") ? (
          <Link href={href} className={baseClass} aria-label={ariaLabel} onClick={onClick}>
            {children}
          </Link>
        ) : (
          <a
            href={href}
            download={download}
            target={target}
            rel={rel}
            className={baseClass}
            aria-label={ariaLabel}
            onClick={onClick}
          >
            {children}
          </a>
        )
      ) : (
        <button
          type={type}
          disabled={disabled}
          onClick={onClick}
          aria-label={ariaLabel}
          className={baseClass}
        >
          {children}
        </button>
      )}
    </div>
  );
}
