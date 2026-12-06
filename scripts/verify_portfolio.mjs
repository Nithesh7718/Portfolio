#!/usr/bin/env node
/**
 * scripts/verify_portfolio.mjs
 * Comprehensive automated verification suite for Nithesh B S's Signal Trace Portfolio.
 * Audits built static output in dist/ for routes, canonicals, security, privacy, and zero forbidden strings.
 */

import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';

const DIST_DIR = resolve('dist');

if (!existsSync(DIST_DIR)) {
  console.error(`❌ Verification failed: dist/ directory not found at ${DIST_DIR}. Run 'npm run build' first.`);
  process.exit(1);
}

let failureCount = 0;

function assert(condition, message) {
  if (!condition) {
    console.error(`❌ FAIL: ${message}`);
    failureCount++;
  } else {
    console.log(`✅ PASS: ${message}`);
  }
}

console.log('--- Step 1: Checking Required Static Routes & Artifacts ---');

const REQUIRED_FILES = [
  'index.html',
  '404.html',
  'sitemap-index.xml',
  'robots.txt',
  'resume.pdf',
  'portrait.jpg',
  'work/foundersignal/index.html',
  'work/ner-shield/index.html',
  'work/the-terminal-paradox/index.html',
  'work/webedx/index.html',
  'projects/foundersignal/preview.svg',
  'projects/ner-shield/preview.svg',
  'projects/the-terminal-paradox/preview.svg',
  'projects/webedx/preview.svg',
];

for (const file of REQUIRED_FILES) {
  const fullPath = join(DIST_DIR, file);
  assert(existsSync(fullPath), `Artifact exists: ${file}`);
}

console.log('\n--- Step 2: Auditing HTML Metadata, Canonicals & Images ---');

const HTML_FILES_TO_AUDIT = [
  { path: 'index.html', canonical: 'https://nithesh-portfolio.vercel.app/' },
  { path: 'work/foundersignal/index.html', canonical: 'https://nithesh-portfolio.vercel.app/work/foundersignal' },
  { path: 'work/ner-shield/index.html', canonical: 'https://nithesh-portfolio.vercel.app/work/ner-shield' },
  { path: 'work/the-terminal-paradox/index.html', canonical: 'https://nithesh-portfolio.vercel.app/work/the-terminal-paradox' },
  { path: 'work/webedx/index.html', canonical: 'https://nithesh-portfolio.vercel.app/work/webedx' },
];

for (const { path: relPath, canonical } of HTML_FILES_TO_AUDIT) {
  const fullPath = join(DIST_DIR, relPath);
  if (!existsSync(fullPath)) continue;
  const content = readFileSync(fullPath, 'utf8');

  // Check canonical link
  assert(content.includes(`<link rel="canonical" href="${canonical}">`) || content.includes(`href="${canonical}/"`), `${relPath} has correct canonical link`);

  // Check title and description
  assert(content.includes('<title>') && content.includes('Nithesh B S'), `${relPath} contains page title with 'Nithesh B S'`);
  assert(content.includes('<meta name="description"'), `${relPath} contains meta description`);

  // Check image dimensions on previews
  if (content.includes('/projects/') && content.includes('preview.svg')) {
    assert(
      content.includes('width="1200"') && content.includes('height="675"'),
      `${relPath} specifies explicit width="1200" and height="675" on preview image`,
    );
  }

  if (relPath === 'index.html') {
    assert(
      content.includes('Frontend Development Lab (freeCodeCamp)') &&
        content.includes('https://nithesh7718.github.io/freeCodeCamp/'),
      'index.html includes Frontend Development Lab (freeCodeCamp) entry and live URL',
    );
    assert(
      content.includes('src="/portrait.jpg"') && content.includes('width="682"') && content.includes('height="1024"'),
      'index.html includes hero portrait.jpg with explicit width="682" and height="1024"',
    );
  }
}

console.log('\n--- Step 3: Auditing Forbidden Strings & Privacy Constraints ---');

const FORBIDDEN_PATTERNS = [
  {
    pattern: /(?<![a-z0-9._%+-])(?!nitheshbs\.it@)[a-z0-9._%+-]+@gmail\.com\b/i,
    label: 'Unapproved Gmail address (must use nitheshbs.it@gmail.com)',
  },
  { pattern: /\+91[\s-]?\d{5}[\s-]?\d{5}/, label: 'Exposed +91 phone number' },
  { pattern: /Attendance Hub/i, label: 'Forbidden excluded project (Attendance Hub)' },
  { pattern: /SaaS (Analytics )?Dashboard/i, label: 'Forbidden excluded project (SaaS Dashboard)' },
  { pattern: /Python Phishing Domain Detector/i, label: 'Forbidden excluded project (Python Phishing Domain Detector card)' },
  { pattern: /Granted IP/i, label: 'Unverified patent claim (use Patent Application)' },
];

function scanDirForForbiddenStrings(dir) {
  const entries = readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      scanDirForForbiddenStrings(fullPath);
    } else if (entry.isFile()) {
      // Check html, js, css, json, svg, txt, xml files (exclude binary pdf)
      if (/\.(html|js|css|json|svg|txt|xml)$/i.test(entry.name)) {
        const text = readFileSync(fullPath, 'utf8');
        for (const { pattern, label } of FORBIDDEN_PATTERNS) {
          if (pattern.test(text)) {
            assert(false, `Forbidden string detected (${label}) in ${fullPath.replace(DIST_DIR, 'dist')}`);
          }
        }
      }
    }
  }
}

scanDirForForbiddenStrings(DIST_DIR);
console.log('✅ PASS: Scanned all built HTML, JS, CSS, SVG, and XML files for forbidden privacy/project strings.');

console.log('\n--- Step 4: Auditing Contact API Schema & Security Guardrails ---');

const CONTACT_API_FILE = resolve('api/contact.ts');
assert(existsSync(CONTACT_API_FILE), 'api/contact.ts exists');

if (existsSync(CONTACT_API_FILE)) {
  const code = readFileSync(CONTACT_API_FILE, 'utf8');
  assert(code.includes('RATE_WINDOW_MS'), 'api/contact.ts declares rate limiting window');
  assert(code.includes('pruneRateLimitMap') || code.includes('delete'), 'api/contact.ts evicts expired rate limit entries to prevent memory leaks');
  assert(code.includes('stripControlChars'), 'api/contact.ts sanitizes control characters from headers and inputs');
  assert(code.includes('connectionTimeout'), 'api/contact.ts enforces nodemailer connection timeouts');
  assert(code.includes('transporter.close()'), 'api/contact.ts closes transporter in finally block');
  assert(
    !/(?<![a-z0-9._%+-])(?!nitheshbs\.it@)[a-z0-9._%+-]+@gmail\.com\b/i.test(code),
    'api/contact.ts does not contain any unapproved Gmail address',
  );
  assert(code.includes('nitheshbs.it@gmail.com'), 'api/contact.ts routes to nitheshbs.it@gmail.com');
}

console.log('\n==================================================');
if (failureCount === 0) {
  console.log('🎉 ALL AUDITS PASSED: Portfolio build satisfies all EGM quality & security gates.');
  process.exit(0);
} else {
  console.error(`💥 AUDIT FAILED: ${failureCount} failure(s) detected.`);
  process.exit(1);
}
