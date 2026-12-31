"use client";

import { AnimatePresence, m } from "framer-motion";
import { Award, ChevronDown, ExternalLink, FileBadge2, GraduationCap } from "lucide-react";
import { useState } from "react";
import { MaskedReveal } from "@/components/motion/MaskedReveal";
import { SectionShell } from "@/components/motion/SectionShell";
import {
  CERTIFICATIONS,
  CREDENTIALS_HEADLINES,
  CREDENTIALS_TIMELINE,
  PROFILE,
} from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

export function CredentialsSection() {
  const [showCerts, setShowCerts] = useState(false);
  const reduced = usePrefersReducedMotion();

  return (
    <SectionShell id="credentials" index="07" label="Credentials & IP Applications">
      <div className="max-w-3xl">
        <MaskedReveal
          as="h2"
          text="Patent applications, peer-reviewed papers, and academic honors."
          className="text-section text-[var(--ink)]"
        />
        <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
          Selected patent-application references, publications and competition or academic recognitions. Patent listings describe the application record and do not imply that I personally developed every associated project.
        </p>
      </div>

      {/* 3 compact headline cards */}
      <div className="mt-9 grid gap-4 sm:grid-cols-3">
        {CREDENTIALS_HEADLINES.map((card, idx) => (
          <m.article
            key={card.label}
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
            className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-5"
          >
            <p className="font-display text-3xl font-extrabold text-[var(--accent-text)] sm:text-4xl">
              {card.value}
            </p>
            <h3 className="mt-2 text-base font-bold text-[var(--ink)]">
              {card.label}
            </h3>
            <p className="mt-1 font-mono text-xs text-[var(--muted)]">
              {card.detail}
            </p>
          </m.article>
        ))}
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          {/* Education anchor card */}
          <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-6">
            <div className="flex items-center gap-3 font-mono text-xs font-semibold tracking-wider text-[var(--accent-text)] uppercase">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>Education · {PROFILE.education.span}</span>
            </div>
            <h3 className="mt-3 font-display text-xl font-bold text-[var(--ink)]">
              {PROFILE.education.degree}
            </h3>
            <p className="mt-1 text-sm text-[var(--muted)]">
              {PROFILE.education.institution} · {PROFILE.education.location}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-4 font-mono text-xs">
              <span className="rounded-full bg-[var(--accent-dim)] px-3 py-1 font-semibold text-[var(--accent-text)]">
                CGPA {PROFILE.education.cgpa}
              </span>
              <span className="text-[var(--muted)]">
                {PROFILE.education.semesters}
              </span>
            </div>
          </div>

          {/* Collapsible Certifications ("More") */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-[var(--ink)]">
                  Verified Certifications
                </h3>
                <p className="font-mono text-xs text-[var(--muted)]">
                  {CERTIFICATIONS.length} credentials · AI, cloud, programming and web development
                </p>
              </div>
              <button
                type="button"
                aria-expanded={showCerts}
                aria-controls="certifications-panel"
                onClick={() => setShowCerts((prev) => !prev)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 py-2 font-mono text-xs text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
              >
                <span>{showCerts ? "Less" : "More"}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    showCerts ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <AnimatePresence initial={false}>
              {showCerts && (
                <m.div
                  id="certifications-panel"
                  initial={
                    reduced
                      ? { opacity: 1 }
                      : { opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }
                  }
                  animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
                  exit={
                    reduced
                      ? { opacity: 0 }
                      : { opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }
                  }
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-4 space-y-2.5 border-t border-[var(--border)] pt-4"
                >
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.title}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3"
                    >
                      <div>
                        <p className="text-sm font-medium text-[var(--ink)]">
                          {cert.title}
                        </p>
                        <p className="font-mono text-[11px] text-[var(--muted)]">
                          {cert.issuer} · {cert.date}
                        </p>
                      </div>
                      {cert.url && (
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Verify ${cert.title}`}
                          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--border)] text-[var(--accent-text)] hover:border-[var(--accent)]"
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  ))}
                </m.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Scroll-linked timeline */}
        <div className="relative lg:col-span-7">
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-4 w-px bg-gradient-to-b from-[var(--accent)] via-[var(--border-strong)] to-transparent"
          />
          <ol className="space-y-4">
            {CREDENTIALS_TIMELINE.map((entry, idx) => (
              <m.li
                key={`${entry.kind}-${entry.title}`}
                initial={
                  reduced
                    ? { opacity: 1 }
                    : { opacity: 0, clipPath: "inset(0% 0% 100% 0%)", x: 10 }
                }
                animate={
                  reduced
                    ? { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", x: 0 }
                    : undefined
                }
                whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", x: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.28,
                  delay: reduced ? 0 : Math.min(idx * 0.03, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative pl-12"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-6 left-[11px] h-2.5 w-2.5 rounded-full border border-[var(--accent)] bg-[var(--bg)] shadow-[0_0_8px_var(--trace-glow)]"
                />

                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-5 transition-colors hover:border-[var(--border-strong)]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/35 bg-[var(--accent-dim)] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[var(--accent-text)] uppercase">
                      {entry.kind === "Honor" ? (
                        <Award className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <FileBadge2 className="h-3 w-3" aria-hidden="true" />
                      )}
                      {entry.kind}
                    </span>
                    <span className="font-mono text-xs text-[var(--muted)]">
                      {entry.date}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold text-[var(--ink)]">
                    {entry.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[var(--muted)]">
                    {entry.issuer}
                  </p>
                  <p className="mt-2 text-sm text-[var(--ink)]">
                    {entry.detail}
                  </p>

                  {entry.reference && (
                    <p className="mt-3 inline-block rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--accent-text)]">
                      Ref: {entry.reference}
                    </p>
                  )}
                </div>
              </m.li>
            ))}
          </ol>
        </div>
      </div>
    </SectionShell>
  );
}
