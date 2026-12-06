import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { CONTACT_INQUIRY_TYPES, PROFILE } from "@/data/portfolio";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters for your name.")
    .max(120),
  email: z
    .string()
    .trim()
    .email("Enter an email address in the format you@example.com.")
    .max(180),
  companyOrTeam: z.string().trim().max(160).optional(),
  inquiryType: z.enum(CONTACT_INQUIRY_TYPES),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters long.")
    .max(4000),
  honeypotWebsite: z.string().max(200).optional(),
});

function buildMailtoUrl(payload: {
  name: string;
  email: string;
  companyOrTeam?: string;
  inquiryType: string;
  message: string;
}): string {
  const subject = `[Portfolio · ${payload.inquiryType}] from ${payload.name}`;
  const lines = [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    payload.companyOrTeam ? `Company / Team: ${payload.companyOrTeam}` : null,
    `Topic: ${payload.inquiryType}`,
    "",
    payload.message,
  ].filter((l): l is string => l !== null);
  return `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(lines.join("\n"))}`;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json(
      { ok: false, error: "Please fix the highlighted fields.", fieldErrors },
      { status: 400 }
    );
  }

  const data = parsed.data;

  if (data.honeypotWebsite && data.honeypotWebsite.trim().length > 0) {
    return NextResponse.json({ ok: true, delivery: "filtered" });
  }

  const mailtoUrl = buildMailtoUrl(data);
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const toAddress = process.env.CONTACT_TO?.trim() || PROFILE.email;
  const fromAddress =
    process.env.RESEND_FROM?.trim() || "Portfolio Signal <onboarding@resend.dev>";

  if (!resendKey) {
    return NextResponse.json({
      ok: true,
      delivery: "mailto-fallback",
      mailtoUrl,
    });
  }

  try {
    const resend = new Resend(resendKey);
    const { error } = await resend.emails.send({
      from: fromAddress,
      to: [toAddress],
      replyTo: data.email,
      subject: `[Signal Trace · ${data.inquiryType}] ${data.name}`,
      text: [
        `From: ${data.name} <${data.email}>`,
        data.companyOrTeam ? `Company / Team: ${data.companyOrTeam}` : null,
        `Inquiry Type: ${data.inquiryType}`,
        "",
        data.message,
      ]
        .filter((l): l is string => l !== null)
        .join("\n"),
    });

    if (error) {
      return NextResponse.json({
        ok: true,
        delivery: "mailto-fallback",
        mailtoUrl,
      });
    }

    return NextResponse.json({
      ok: true,
      delivery: "resend",
    });
  } catch {
    return NextResponse.json({
      ok: true,
      delivery: "mailto-fallback",
      mailtoUrl,
    });
  }
}
