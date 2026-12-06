"use client";

import { AnimatePresence, m } from "framer-motion";
import { ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { useSmoothScroll } from "@/components/chrome/SmoothScrollProvider";
import { useTheme } from "@/components/chrome/ThemeProvider";
import { FLAGSHIP_PROJECTS, PROFILE } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";
import { useViewTransitionNavigate } from "@/lib/viewTransition";

const NAV_LINKS = [
  { label: "Index", href: "#archive", index: "05" },
  { label: "Skills", href: "#stack", index: "06" },
  { label: "Credentials", href: "#credentials", index: "07" },
  { label: "FAQ", href: "#faq", index: "08" },
  { label: "Contact", href: "#contact", index: "09" },
] as const;

export function Navbar({ isProjectPage = false }: { isProjectPage?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [flagshipsOpen, setFlagshipsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { scrollTo } = useSmoothScroll();
  const { theme, mounted, toggleTheme } = useTheme();
  const reduced = usePrefersReducedMotion();
  const navigate = useViewTransitionNavigate();
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const menuDialogRef = useRef<HTMLDivElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const flagshipBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Accessible mobile drawer focus trap + background inerting
  useEffect(() => {
    if (!menuOpen) return;

    const backgroundNodes = Array.from(
      document.querySelectorAll<HTMLElement>("header, main, aside, footer")
    );
    const prevInert = backgroundNodes.map((node) => node.inert);
    backgroundNodes.forEach((node) => {
      node.inert = true;
    });

    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        backgroundNodes.forEach((node, idx) => {
          node.inert = prevInert[idx] ?? false;
        });
        setMenuOpen(false);
        requestAnimationFrame(() => toggleRef.current?.focus());
        return;
      }
      if (e.key === "Tab" && menuDialogRef.current) {
        const focusables = Array.from(
          menuDialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!first || !last) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      backgroundNodes.forEach((node, idx) => {
        node.inert = prevInert[idx] ?? false;
      });
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!flagshipsOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setFlagshipsOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setFlagshipsOpen(false);
        flagshipBtnRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDocClick);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [flagshipsOpen]);

  const handleDropdownKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (!flagshipsOpen) return;
    const links = Array.from(
      dropdownRef.current?.querySelectorAll<HTMLAnchorElement>("a[href]") ?? []
    );
    if (links.length === 0) return;
    const currentIdx = links.indexOf(document.activeElement as HTMLAnchorElement);

    if (e.key === "ArrowDown") {
      e.preventDefault();
      links[(currentIdx + 1) % links.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      links[(currentIdx - 1 + links.length) % links.length]?.focus();
    }
  };

  const handleAnchor = (href: string) => {
    setMenuOpen(false);
    setFlagshipsOpen(false);
    if (isProjectPage) {
      navigate(`/${href}`);
      return;
    }
    scrollTo(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "border-b border-[var(--border)] bg-[var(--glass-bg)] backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-3 px-5 sm:px-8 lg:pl-20 lg:pr-12">
          <Link
            href="/"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 whitespace-nowrap font-mono text-xs tracking-[0.16em] text-[var(--ink)] uppercase"
            data-cursor="Home"
          >
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--surface-elevated)] font-display text-xs font-bold text-[var(--accent-text)]">
              {PROFILE.mark}
            </span>
            <span className="hidden sm:inline">{PROFILE.name}</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex lg:gap-1">
            <div
              ref={dropdownRef}
              className="relative"
              onKeyDown={handleDropdownKeyDown}
              onBlur={(e) => {
                if (
                  flagshipsOpen &&
                  dropdownRef.current &&
                  !dropdownRef.current.contains(e.relatedTarget as Node)
                ) {
                  setFlagshipsOpen(false);
                }
              }}
            >
              <button
                ref={flagshipBtnRef}
                type="button"
                aria-expanded={flagshipsOpen}
                aria-haspopup="true"
                onClick={() => setFlagshipsOpen((p) => !p)}
                data-cursor="Open"
                className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 text-sm text-[var(--muted)] transition-colors duration-200 hover:text-[var(--ink)] lg:px-3"
              >
                <span className="font-mono text-[10px] font-semibold text-[var(--accent-text)]">
                  (04)
                </span>
                <span>Flagships</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    flagshipsOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {flagshipsOpen && (
                  <m.div
                    initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute top-12 left-0 w-64 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-2 shadow-xl"
                  >
                    <p className="px-3 py-1.5 font-mono text-[10px] tracking-widest text-[var(--muted)] uppercase">
                      Flagship Case Studies
                    </p>
                    {FLAGSHIP_PROJECTS.map((project) => (
                      <Link
                        key={project.slug}
                        href={project.route}
                        onClick={(e) => {
                          e.preventDefault();
                          setFlagshipsOpen(false);
                          navigate(project.route);
                        }}
                        className="flex min-h-[44px] items-center justify-between rounded-xl px-3 py-2 text-sm text-[var(--ink)] transition-colors hover:bg-[var(--surface)]"
                      >
                        <span className="font-medium">{project.name}</span>
                        <span className="font-mono text-[10px] text-[var(--accent-text)]">
                          {project.index}
                        </span>
                      </Link>
                    ))}
                  </m.div>
                )}
              </AnimatePresence>
            </div>

            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={isProjectPage ? `/${item.href}` : item.href}
                onClick={(e) => {
                  if (!isProjectPage) {
                    e.preventDefault();
                    handleAnchor(item.href);
                  }
                }}
                data-cursor="Trace"
                className="inline-flex min-h-[44px] items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-sm text-[var(--muted)] transition-colors duration-200 hover:text-[var(--ink)] lg:px-3"
              >
                <span className="font-mono text-[10px] font-semibold text-[var(--accent-text)]">
                  ({item.index})
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                mounted && theme === "dark"
                  ? "Switch to warm paper light theme"
                  : "Switch to dark theme"
              }
              data-cursor="Theme"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
            >
              {mounted && theme === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <a
              href={PROFILE.resumeUrl}
              download
              data-cursor="PDF"
              className="hidden min-h-[44px] items-center whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-4 py-2 font-mono text-xs font-medium tracking-wider text-[var(--ink)] uppercase transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent-text)] sm:inline-flex"
            >
              Resume
            </a>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-trace-menu"
              aria-label="Open navigation menu"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--ink)] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Nav scroll-progress indicator */}
        <div aria-hidden="true" className="h-[2px] w-full bg-[var(--border)]/40">
          <div
            className="h-full origin-left bg-[var(--accent)]"
            style={{
              transform: `scaleX(${Math.max(0.02, scrollProgress)})`,
              transition: reduced ? "none" : "transform 60ms linear",
            }}
          />
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <m.div
            ref={menuDialogRef}
            id="mobile-trace-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[95] flex flex-col justify-between overflow-y-auto bg-[var(--bg)] p-6 text-[var(--ink)] lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[var(--accent-text)] uppercase">
                Signal Trace // Nav
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  requestAnimationFrame(() => toggleRef.current?.focus());
                }}
                aria-label="Close navigation menu"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--border-strong)] text-[var(--ink)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="my-6 space-y-6">
              <div>
                <p className="mb-2 font-mono text-[11px] tracking-widest text-[var(--accent-text)] uppercase">
                  (04) Flagships
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {FLAGSHIP_PROJECTS.map((project) => (
                    <Link
                      key={project.slug}
                      href={project.route}
                      onClick={(e) => {
                        e.preventDefault();
                        setMenuOpen(false);
                        navigate(project.route);
                      }}
                      className="flex min-h-[44px] items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-2 text-xs font-semibold text-[var(--ink)]"
                    >
                      <span>{project.name}</span>
                      <span className="font-mono text-[10px] text-[var(--accent-text)]">
                        {project.index}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item, idx) => (
                  <m.a
                    key={item.href}
                    href={isProjectPage ? `/${item.href}` : item.href}
                    onClick={(e) => {
                      if (!isProjectPage) e.preventDefault();
                      handleAnchor(item.href);
                    }}
                    initial={reduced ? { opacity: 1 } : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.22,
                      delay: reduced ? 0 : idx * 0.035,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex min-h-[48px] items-baseline gap-3 border-b border-[var(--border)] py-2.5 font-display text-2xl font-bold text-[var(--ink)]"
                  >
                    <span className="font-mono text-xs text-[var(--accent-text)]">
                      ({item.index})
                    </span>
                    <span>{item.label}</span>
                  </m.a>
                ))}
              </div>
            </nav>

            <div className="flex flex-col gap-3 border-t border-[var(--border)] pt-4">
              <a
                href={PROFILE.resumeUrl}
                download
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[var(--accent)] px-5 py-3 font-mono text-xs font-semibold tracking-wider text-[var(--accent-ink)] uppercase"
              >
                Download Resume (PDF)
              </a>
              <p className="text-center font-mono text-xs text-[var(--muted)]">
                {PROFILE.email}
              </p>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
