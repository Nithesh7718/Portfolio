import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)] py-10">
      <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8 lg:pl-20 lg:pr-12">
        <div className="flex items-center gap-3 font-mono text-xs text-[var(--muted)]">
          <span
            className="inline-flex h-2 w-2 rounded-full bg-[var(--accent)]"
            aria-hidden="true"
          />
          <span>
            {PROFILE.name} · Signal Trace · {new Date().getFullYear()}
          </span>
        </div>

        <p className="font-mono text-xs text-[var(--muted)]">
          Built with Next.js, TypeScript, Framer Motion, GSAP &amp; R3F.
        </p>
      </div>
    </footer>
  );
}
