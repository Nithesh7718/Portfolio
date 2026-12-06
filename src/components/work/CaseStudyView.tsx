"use client";

import { m } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink, Layers3 } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { FlagshipSceneVisual } from "@/components/sections/FlagshipVisuals";
import type { FlagshipProject } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";
import { useViewTransitionNavigate } from "@/lib/viewTransition";

function AnimatedArchitectureDiagram({
  project,
}: {
  project: FlagshipProject;
}) {
  const reduced = usePrefersReducedMotion();

  return (
    <div className="mt-6 space-y-6">
      {/* Animated SVG signal pipeline diagram */}
      <div className="overflow-x-auto rounded-2xl border border-[var(--border-strong)] bg-[#111216] p-4 sm:p-6">
        <svg
          viewBox="0 0 880 180"
          className="h-auto min-w-[640px] w-full"
          role="img"
          aria-label={`${project.name} animated system architecture diagram`}
        >
          {/* Base connector rails */}
          <line
            x1="110"
            y1="86"
            x2="770"
            y2="86"
            stroke="rgba(242,241,236,0.18)"
            strokeWidth="2"
          />
          <m.path
            d="M 110 86 L 770 86"
            fill="none"
            stroke="#FF4D1C"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          />

          {project.architectureFlow.map((stage, idx) => {
            const x = 20 + idx * 215;
            return (
              <g key={stage.node}>
                <rect
                  x={x}
                  y="30"
                  width="190"
                  height="112"
                  rx="12"
                  fill="#181a21"
                  stroke={idx === 3 ? "#FF4D1C" : "rgba(242,241,236,0.22)"}
                  strokeWidth="1.5"
                />
                <circle
                  cx={x + 95}
                  cy="30"
                  r="5"
                  fill={idx === 3 ? "#FF4D1C" : "#f2f1ec"}
                />
                <text
                  x={x + 14}
                  y="56"
                  fill="#ff8966"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  {stage.node}
                </text>
                <text
                  x={x + 14}
                  y="84"
                  fill="#f2f1ec"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily="sans-serif"
                >
                  {stage.role.slice(0, 22)}
                </text>
                <text
                  x={x + 14}
                  y="110"
                  fill="#9ca1ae"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  {stage.detail.slice(0, 28)}
                </text>
                <text
                  x={x + 14}
                  y="126"
                  fill="#9ca1ae"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  {stage.detail.slice(28, 56)}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Explicit placeholder note for custom architecture diagram */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--surface)] px-4 py-3 font-mono text-xs text-[var(--muted)]">
        <span className="flex items-center gap-2">
          <Layers3 className="h-4 w-4 text-[var(--accent-text)]" aria-hidden="true" />
          <span>
            Diagram placeholder: swap with final SVG/PNG at{" "}
            <code className="text-[var(--ink)]">/public/projects/{project.slug}/architecture.svg</code>
          </span>
        </span>
        <span className="text-[var(--accent-text)]">4-NODE TRACE</span>
      </div>
    </div>
  );
}

export function CaseStudyView({
  project,
  prevProject,
  nextProject,
}: {
  project: FlagshipProject;
  prevProject: FlagshipProject;
  nextProject: FlagshipProject;
}) {
  const reduced = usePrefersReducedMotion();
  const navigate = useViewTransitionNavigate();
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, [project.slug]);

  return (
    <main
      id="main-content"
      className="mx-auto max-w-[1260px] px-5 pt-28 pb-24 sm:px-8 lg:px-12"
    >
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/#work"
          onClick={(e) => {
            e.preventDefault();
            navigate("/#work");
          }}
          data-cursor="Back"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-4 py-2 font-mono text-xs text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Flagships</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Open"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 font-mono text-xs font-semibold text-[var(--accent-ink)]"
            >
              <span>Live Deployment</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Open"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-4 py-2 font-mono text-xs text-[var(--ink)] hover:border-[var(--accent)]"
            >
              <span>GitHub Repo</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      {/* Before / What I built Header */}
      <m.header
        initial={
          reduced
            ? { opacity: 1 }
            : { opacity: 0, clipPath: "inset(0% 0% 10% 0%)", y: 12 }
        }
        animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", y: 0 }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        className="grid gap-10 lg:grid-cols-12 lg:items-center"
      >
        <div className="min-w-0 lg:col-span-6">
          <div className="flex items-center gap-3 font-mono text-xs tracking-wider uppercase">
            <span className="font-semibold text-[var(--accent-text)]">
              ({project.index}) {project.category}
            </span>
            <span className="text-[var(--muted)]">·</span>
            <span className="text-[var(--muted)]">{project.year}</span>
          </div>

          <h1
            ref={headingRef}
            tabIndex={-1}
            style={{ viewTransitionName: `work-title-${project.slug}` }}
            className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[var(--ink)] outline-none sm:text-4xl lg:text-[2.85rem] xl:text-5xl"
          >
            {project.name}
          </h1>

          <div className="mt-5 space-y-3 border-l-2 border-[var(--accent)] pl-4">
            <p className="text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              <span className="font-mono text-xs font-semibold tracking-wider text-[var(--ink)] uppercase">
                Before:{" "}
              </span>
              {project.before}
            </p>
            <p className="text-base leading-relaxed font-medium text-[var(--ink)] sm:text-lg">
              <span className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-text)] uppercase">
                What I built:{" "}
              </span>
              {project.built}
            </p>
          </div>

          {/* 3-stat row */}
          <dl className="mt-7 grid grid-cols-3 gap-4 border-y border-[var(--border)] py-5">
            {project.stats.map((stat) => (
              <div key={stat.label}>
                <dd className="font-display text-2xl font-extrabold text-[var(--accent-text)] sm:text-3xl">
                  {stat.value}
                </dd>
                <dt className="mt-1 text-xs font-semibold text-[var(--ink)]">
                  {stat.label}
                </dt>
                <dd className="font-mono text-[11px] text-[var(--muted)]">
                  {stat.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          className="lg:col-span-6"
          style={{ viewTransitionName: `work-visual-${project.slug}` }}
        >
          <FlagshipSceneVisual project={project} />
        </div>
      </m.header>

      {/* Architecture section with animated SVG diagram */}
      <section className="mt-14 rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-6 sm:p-9">
        <p className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-text)] uppercase">
          (01) Architecture &amp; Data Flow
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold text-[var(--ink)] sm:text-3xl">
          How the trace flows end to end
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          {project.architecture}
        </p>

        <AnimatedArchitectureDiagram project={project} />
      </section>

      {/* Stack chips & Key Engineering Decisions */}
      <section className="mt-12 grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <p className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-text)] uppercase">
            (02) Engineering Decisions
          </p>
          {project.decisions.map((decision) => (
            <article
              key={decision.title}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6"
            >
              <h3 className="font-display text-xl font-bold text-[var(--ink)]">
                {decision.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {decision.detail}
              </p>
            </article>
          ))}
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6">
            <p className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-text)] uppercase">
              (03) Stack &amp; Role
            </p>
            <p className="mt-3 text-sm font-semibold text-[var(--ink)]">
              {project.role}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1 font-mono text-xs text-[var(--ink)]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[var(--accent)]/40 bg-[var(--accent-dim)] p-6">
            <p className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-text)] uppercase">
              (04) What I&apos;d Do Next
            </p>
            <ul className="mt-4 space-y-2.5">
              {project.whatIdDoNext.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink)]"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Previous / Next Flagship Navigation */}
      <nav
        aria-label="Flagship project navigation"
        className="mt-14 grid gap-4 border-t border-[var(--border)] pt-8 sm:grid-cols-2"
      >
        <Link
          href={prevProject.route}
          onClick={(e) => {
            e.preventDefault();
            navigate(prevProject.route);
          }}
          data-cursor="Prev"
          className="group flex min-h-[76px] items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-5 transition-colors hover:border-[var(--accent)]"
        >
          <div>
            <span className="font-mono text-[11px] text-[var(--muted)] uppercase">
              Previous Flagship
            </span>
            <p className="mt-1 font-display text-xl font-bold text-[var(--ink)] group-hover:text-[var(--accent-text)]">
              {prevProject.index} · {prevProject.name}
            </p>
          </div>
          <ArrowLeft
            className="h-5 w-5 text-[var(--muted)] transition-transform group-hover:-translate-x-1 group-hover:text-[var(--accent-text)]"
            aria-hidden="true"
          />
        </Link>

        <Link
          href={nextProject.route}
          onClick={(e) => {
            e.preventDefault();
            navigate(nextProject.route);
          }}
          data-cursor="Next"
          className="group flex min-h-[76px] items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-5 text-right transition-colors hover:border-[var(--accent)]"
        >
          <ArrowRight
            className="h-5 w-5 text-[var(--muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent-text)]"
            aria-hidden="true"
          />
          <div className="ml-auto">
            <span className="font-mono text-[11px] text-[var(--muted)] uppercase">
              Next Flagship
            </span>
            <p className="mt-1 font-display text-xl font-bold text-[var(--ink)] group-hover:text-[var(--accent-text)]">
              {nextProject.index} · {nextProject.name}
            </p>
          </div>
        </Link>
      </nav>
    </main>
  );
}
