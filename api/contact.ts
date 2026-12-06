import nodemailer from 'nodemailer';

interface ApiRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  setHeader: (name: string, value: string) => void;
  json: (payload: Record<string, unknown>) => void;
  end?: () => void;
}

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 3;
const MAX_IP_MAP_SIZE = 1000;
const ipHits = new Map<string, number[]>();

// Strict email regex rejecting quotes, semicolons, commas, angle brackets, and control chars
const EMAIL_RE = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

function getClientIp(headers: ApiRequest['headers']): string {
  const vercelIp = headers['x-vercel-forwarded-for'];
  if (vercelIp && typeof vercelIp === 'string') return vercelIp.split(',')[0].trim();
  const realIp = headers['x-real-ip'];
  if (realIp && typeof realIp === 'string') return realIp.trim();
  const forwarded = headers['x-forwarded-for'];
  const raw = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  if (!raw) return 'unknown';
  return raw.split(',')[0]?.trim() || 'unknown';
}

function pruneRateLimitMap(now: number): void {
  // Prune expired entries to prevent memory leaks in warm serverless containers
  for (const [key, timestamps] of ipHits.entries()) {
    const valid = timestamps.filter((ts) => now - ts < RATE_WINDOW_MS);
    if (valid.length === 0) {
      ipHits.delete(key);
    } else {
      ipHits.set(key, valid);
    }
  }
  // Enforce bounded size cap
  if (ipHits.size > MAX_IP_MAP_SIZE) {
    const oldestKey = ipHits.keys().next().value;
    if (oldestKey) ipHits.delete(oldestKey);
  }
}

function isRateLimited(ip: string): boolean {
  if (ip === 'unknown') return false; // Do not lock out shared traffic if IP extraction is unresolvable
  const now = Date.now();
  pruneRateLimitMap(now);

  const recent = (ipHits.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

function stripControlChars(value: string): string {
  // Strip null bytes, C0/C1 control characters, carriage returns, and newlines
  return value.replace(/[\u0000-\u001F\u007F-\u009F\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function parseBody(raw: unknown): Record<string, unknown> {
  if (!raw || Array.isArray(raw)) return {};
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw);
      return typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed)
        ? (parsed as Record<string, unknown>)
        : {};
    } catch {
      return {};
    }
  }
  return typeof raw === 'object' && !Array.isArray(raw) ? (raw as Record<string, unknown>) : {};
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    if (res.end) {
      res.status(204);
      res.end();
      return;
    }
    return res.status(204).json({});
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({
      ok: false,
      code: 'METHOD_NOT_ALLOWED',
      error: 'Method not allowed. Use POST.',
    });
  }

  const body = parseBody(req.body);

  // Honeypot trap: pretend success and drop silently if filled by bots.
  const website = typeof body.website === 'string' ? body.website.trim() : '';
  if (website.length > 0) {
    return res.status(200).json({ ok: true });
  }

  // Schema validation runs BEFORE rate limiting so typos do not penalize users
  const name = stripControlChars(typeof body.name === 'string' ? body.name : '').slice(0, 100);
  const email = stripControlChars(typeof body.email === 'string' ? body.email : '').slice(0, 160);
  const topic = stripControlChars(typeof body.topic === 'string' ? body.topic : 'General').slice(0, 80);
  const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';
  const message = rawMessage.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/g, '').slice(0, 3000);

  if (name.length < 2) {
    return res.status(400).json({
      ok: false,
      code: 'VALIDATION_ERROR',
      field: 'name',
      error: 'Please enter your name (at least 2 characters).',
    });
  }
  if (!EMAIL_RE.test(email) || email.includes(',') || email.includes(';') || email.includes('<') || email.includes('>')) {
    return res.status(400).json({
      ok: false,
      code: 'VALIDATION_ERROR',
      field: 'email',
      error: 'Please enter a valid email address.',
    });
  }
  if (message.length < 10) {
    return res.status(400).json({
      ok: false,
      code: 'VALIDATION_ERROR',
      field: 'message',
      error: 'Please include a short message (at least 10 characters).',
    });
  }

  // Rate limiting check
  const ip = getClientIp(req.headers);
  if (isRateLimited(ip)) {
    return res.status(429).json({
      ok: false,
      code: 'RATE_LIMITED',
      error: 'Too many messages sent recently. Please email nitheshbs.it@gmail.com directly.',
    });
  }

  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = Number(process.env.SMTP_PORT || '465');
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpFrom = process.env.SMTP_FROM || smtpUser;
  const contactTo = process.env.CONTACT_TO || 'nitheshbs.it@gmail.com';

  if (!smtpHost || !smtpUser || !smtpPass) {
    return res.status(503).json({
      ok: false,
      code: 'MAILER_UNCONFIGURED',
      error: 'Direct mail relay is not configured yet. Please email nitheshbs.it@gmail.com directly.',
    });
  }

  let transporter: nodemailer.Transporter | null = null;
  try {
    transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      requireTLS: smtpPort !== 465,
      connectionTimeout: 5000,
      greetingTimeout: 5000,
      socketTimeout: 10000,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: smtpFrom,
      to: contactTo,
      replyTo: email,
      subject: `[Portfolio · ${topic}] Message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`,
      html: `<p><strong>Name:</strong> ${escapeHtml(name)}</p>
<p><strong>Email:</strong> ${escapeHtml(email)}</p>
<p><strong>Topic:</strong> ${escapeHtml(topic)}</p>
<hr />
<p>${escapeHtml(message).replaceAll('\n', '<br />')}</p>`,
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Contact relay error:', err instanceof Error ? err.message : 'Unknown error');
    return res.status(502).json({
      ok: false,
      code: 'DELIVERY_FAILED',
      error: 'Unable to deliver message right now. Please email nitheshbs.it@gmail.com directly.',
    });
  } finally {
    if (transporter) {
      try {
        transporter.close();
      } catch {
        // Ignore closing error
      }
    }
  }
}
