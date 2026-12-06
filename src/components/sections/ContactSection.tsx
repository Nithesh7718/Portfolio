"use client";

import { AnimatePresence, m } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  Send,
} from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { MaskedReveal } from "@/components/motion/MaskedReveal";
import { SectionShell } from "@/components/motion/SectionShell";
import {
  CONTACT_INQUIRY_TYPES,
  PROFILE,
  type InquiryType,
} from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

type FormValues = {
  name: string;
  email: string;
  companyOrTeam: string;
  inquiryType: InquiryType;
  message: string;
  honeypotWebsite: string;
};

type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  companyOrTeam: "",
  inquiryType: "Internship Opportunity",
  message: "",
  honeypotWebsite: "",
};

function validateField(
  field: "name" | "email" | "message",
  value: string
): string | undefined {
  const trimmed = value.trim();
  if (field === "name") {
    if (trimmed.length < 2) return "Enter at least 2 characters for your name.";
  }
  if (field === "email") {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return "Enter an email address in the format you@example.com.";
    }
  }
  if (field === "message") {
    if (trimmed.length < 10) {
      return "Write at least 10 characters so I know how to help.";
    }
  }
  return undefined;
}

export function ContactSection() {
  const reduced = usePrefersReducedMotion();
  const [copied, setCopied] = useState(false);
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    kind: "idle" | "success" | "fallback" | "error";
    message?: string;
    mailtoUrl?: string;
  }>({ kind: "idle" });

  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleChange = (field: keyof FormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (field === "name" || field === "email" || field === "message") {
      if (errors[field]) {
        const nextErr = validateField(field, nextValue);
        setErrors((prev) => ({ ...prev, [field]: nextErr }));
      }
    }
  };

  const handleBlur = (field: "name" | "email" | "message") => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, values[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FieldErrors = {
      name: validateField("name", values.name),
      email: validateField("email", values.email),
      message: validateField("message", values.message),
    };
    setTouched({ name: true, email: true, message: true });
    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.message) {
      messageRef.current?.focus();
      return;
    }

    setSubmitting(true);
    setSubmitState({ kind: "idle" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        delivery?: string;
        mailtoUrl?: string;
        error?: string;
        fieldErrors?: FieldErrors;
      };

      if (!res.ok || !json.ok) {
        if (json.fieldErrors) setErrors(json.fieldErrors);
        setSubmitState({
          kind: "error",
          message: json.error || "Could not send message. Please check fields.",
        });
        return;
      }

      if (json.delivery === "mailto-fallback" && json.mailtoUrl) {
        setSubmitState({
          kind: "fallback",
          mailtoUrl: json.mailtoUrl,
          message:
            "Email relay is in local/fallback mode — launch your mail app pre-filled or copy the address directly.",
        });
      } else {
        setSubmitState({
          kind: "success",
          message:
            "Signal transmitted. Thanks for reaching out — I respond within 24 hours.",
        });
        setValues(INITIAL_VALUES);
        setTouched({});
        setErrors({});
      }
    } catch {
      const subject = `[Portfolio · ${values.inquiryType}] from ${values.name}`;
      const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(values.message)}`;
      setSubmitState({
        kind: "fallback",
        mailtoUrl,
        message:
          "Network unavailable for the relay — use the pre-filled email draft below.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SectionShell id="contact" index="09" label="Open Signal">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <MaskedReveal
              as="h2"
              text="Let's build something inspectable."
              className="text-section text-[var(--ink)]"
            />
            <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
              Open to web development, full-stack, and AI-integration internships (remote or on-site). Direct email or quick signal below.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                data-cursor="Copy"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-5 py-3 font-mono text-xs text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-[var(--accent-text)]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4 text-[var(--accent-text)]" aria-hidden="true" />
                )}
                <span>{PROFILE.email}</span>
              </button>

              <MagneticButton
                href={PROFILE.resumeUrl}
                download
                cursorLabel="PDF"
                className="min-h-[48px] bg-[var(--accent)] font-semibold text-[var(--accent-ink)] hover:opacity-90"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Resume (PDF)</span>
              </MagneticButton>
            </div>

            <div
              role="status"
              aria-live="polite"
              className="mt-3 min-h-[24px] font-mono text-xs font-medium text-[var(--accent-text)]"
            >
              {copied ? "Copied nitheshbs.it@gmail.com to clipboard." : ""}
            </div>
          </div>

          <div className="mt-10 border-t border-[var(--border)] pt-6">
            <p className="font-mono text-xs tracking-wider text-[var(--muted)] uppercase">
              Verified Profiles
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {PROFILE.socials.map((soc) => (
                <li key={soc.label}>
                  <a
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="Open"
                    className="group flex min-h-[48px] items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-2.5 transition-colors hover:border-[var(--accent)]"
                  >
                    <div>
                      <span className="block text-sm font-medium text-[var(--ink)]">
                        {soc.label}
                      </span>
                      <span className="block font-mono text-[10px] text-[var(--muted)]">
                        {soc.handle}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-text)]"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-6 shadow-sm sm:p-8">
            <AnimatePresence mode="wait" initial={false}>
              {submitState.kind === "success" || submitState.kind === "fallback" ? (
                <m.div
                  key="sent-state"
                  role="status"
                  aria-live="polite"
                  initial={
                    reduced
                      ? { opacity: 1 }
                      : { opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }
                  }
                  animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-5 py-6"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--accent)]/40 bg-[var(--accent-dim)] text-[var(--accent-text)]">
                    <Check className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[var(--ink)]">
                    {submitState.kind === "success"
                      ? "Message delivered"
                      : "Draft ready via email fallback"}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--muted)]">
                    {submitState.message}
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    {submitState.mailtoUrl && (
                      <a
                        href={submitState.mailtoUrl}
                        className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-ink)]"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Open in Email Client</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSubmitState({ kind: "idle" })}
                      className="inline-flex min-h-[48px] items-center rounded-full border border-[var(--border-strong)] px-5 py-3 font-mono text-xs text-[var(--ink)] hover:border-[var(--accent)]"
                    >
                      Send another message
                    </button>
                  </div>
                </m.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  aria-labelledby="contact-form-heading"
                  className="space-y-5"
                >
                  <h3
                    id="contact-form-heading"
                    className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-text)] uppercase"
                  >
                    Direct Transmission Form
                  </h3>

                  {/* Hidden honeypot field hidden from keyboard & assistive tech */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden"
                  >
                    <label htmlFor="contact-website-hp">Website</label>
                    <input
                      id="contact-website-hp"
                      name="honeypotWebsite"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.honeypotWebsite}
                      onChange={(e) => handleChange("honeypotWebsite", e.target.value)}
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="block text-sm font-medium text-[var(--ink)]">
                        Name <span className="text-[var(--accent-text)]" aria-hidden="true">*</span>
                      </label>
                      <span id="name-hint" className="block font-mono text-[11px] text-[var(--muted)]">
                        Your full name
                      </span>
                      <input
                        ref={nameRef}
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        minLength={2}
                        autoComplete="name"
                        enterKeyHint="next"
                        placeholder="Your name"
                        value={values.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        onBlur={() => handleBlur("name")}
                        aria-invalid={Boolean(touched.name && errors.name)}
                        aria-describedby={
                          touched.name && errors.name ? "name-hint name-error" : "name-hint"
                        }
                        className="signal-input"
                      />
                      {touched.name && errors.name && (
                        <p id="name-error" role="alert" className="font-mono text-xs text-[var(--danger)]">
                          Error: {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="block text-sm font-medium text-[var(--ink)]">
                        Email <span className="text-[var(--accent-text)]" aria-hidden="true">*</span>
                      </label>
                      <span id="email-hint" className="block font-mono text-[11px] text-[var(--muted)]">
                        Format: you@example.com
                      </span>
                      <input
                        ref={emailRef}
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        enterKeyHint="next"
                        placeholder="you@company.com"
                        value={values.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        onBlur={() => handleBlur("email")}
                        aria-invalid={Boolean(touched.email && errors.email)}
                        aria-describedby={
                          touched.email && errors.email ? "email-hint email-error" : "email-hint"
                        }
                        className="signal-input"
                      />
                      {touched.email && errors.email && (
                        <p id="email-error" role="alert" className="font-mono text-xs text-[var(--danger)]">
                          Error: {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-company-team" className="block text-sm font-medium text-[var(--ink)]">
                        Company or team <span className="font-mono text-xs text-[var(--muted)]">(optional)</span>
                      </label>
                      <input
                        id="contact-company-team"
                        name="companyOrTeam"
                        type="text"
                        autoComplete="organization"
                        enterKeyHint="next"
                        placeholder="e.g. Acme AI, Product Engineering"
                        value={values.companyOrTeam}
                        onChange={(e) => handleChange("companyOrTeam", e.target.value)}
                        className="signal-input"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-inquiry" className="block text-sm font-medium text-[var(--ink)]">
                        Inquiry type
                      </label>
                      <select
                        id="contact-inquiry"
                        name="inquiryType"
                        value={values.inquiryType}
                        onChange={(e) => handleChange("inquiryType", e.target.value)}
                        className="signal-input"
                      >
                        {CONTACT_INQUIRY_TYPES.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="block text-sm font-medium text-[var(--ink)]">
                      Message <span className="text-[var(--accent-text)]" aria-hidden="true">*</span>
                    </label>
                    <span id="message-hint" className="block font-mono text-[11px] text-[var(--muted)]">
                      Minimum 10 characters — share team context, role, or project scope.
                    </span>
                    <textarea
                      ref={messageRef}
                      id="contact-message"
                      name="message"
                      required
                      minLength={10}
                      rows={4}
                      enterKeyHint="send"
                      placeholder="Tell me about your team or what you are building..."
                      value={values.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      onBlur={() => handleBlur("message")}
                      aria-invalid={Boolean(touched.message && errors.message)}
                      aria-describedby={
                        touched.message && errors.message
                          ? "message-hint message-error"
                          : "message-hint"
                      }
                      className="signal-input min-h-[120px] resize-y"
                    />
                    {touched.message && errors.message && (
                      <p id="message-error" role="alert" className="font-mono text-xs text-[var(--danger)]">
                        Error: {errors.message}
                      </p>
                    )}
                  </div>

                  {submitState.kind === "error" && (
                    <p role="alert" className="font-mono text-xs text-[var(--danger)]">
                      {submitState.message}
                    </p>
                  )}

                  <div className="space-y-2 pt-2">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="submit"
                        disabled={submitting}
                        data-cursor="Send"
                        className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90 disabled:opacity-60"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>{submitting ? "Transmitting..." : "Send Signal"}</span>
                      </button>

                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs text-[var(--muted)] underline-offset-4 hover:text-[var(--ink)] hover:underline"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Or open mailto directly</span>
                      </a>
                    </div>
                    <p className="font-mono text-[11px] text-[var(--muted)]">
                      Goes straight to my inbox.
                    </p>
                  </div>
                </form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
