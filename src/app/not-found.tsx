import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <p className="font-mono text-xs tracking-[0.2em] text-[var(--accent)] uppercase">
        404 // TRACE LOST
      </p>
      <h1 className="mt-4 font-display text-4xl font-bold text-[var(--ink)] sm:text-5xl">
        Node not found
      </h1>
      <p className="mt-3 max-w-md text-sm text-[var(--muted)]">
        The requested route does not match an active signal node in this portfolio.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-[48px] items-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-ink)]"
      >
        Return to Signal Trace
      </Link>
    </main>
  );
}
