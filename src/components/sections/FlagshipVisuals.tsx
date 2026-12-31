"use client";

import { m } from "framer-motion";
import Image from "next/image";
import type { FlagshipProject } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";

export function FlagshipSceneVisual({ project }: { project: FlagshipProject }) {
  const reduced = usePrefersReducedMotion();

  if (project.visualType === "foundersignal") {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#111216] p-5 text-[#f2f1ec] sm:p-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[11px] text-[#9ca1ae]">
          <span className="flex items-center gap-2 text-[#f2f1ec]">
            <span className="h-2 w-2 rounded-full bg-[#FF4D1C]" />
            EVIDENCE GRAPH // COMMITMENT TRACE
          </span>
          <span>ILLUSTRATIVE UI PREVIEW</span>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="space-y-3 rounded-xl border border-white/10 bg-black/35 p-4">
            <p className="font-mono text-[10px] tracking-wider text-[#9ca1ae] uppercase">
              Transcript Segment #14 · 04:18
            </p>
            <p className="text-xs leading-relaxed text-[#f2f1ec]/90">
              &ldquo;Let&apos;s ship the GST reconciliation API by Friday and hold the payout batch until Priya reviews.&rdquo;
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="rounded bg-[#FF4D1C]/20 px-2 py-0.5 font-mono text-[10px] text-[#ff8966]">
                FACT · 0.96
              </span>
              <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] text-[#f2f1ec]">
                OWNER: NITHESH
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#FF4D1C]/45 bg-[#FF4D1C]/10 p-4">
            <div>
              <p className="font-mono text-[10px] tracking-wider text-[#ff8966] uppercase">
                Human Approval Gate
              </p>
              <p className="mt-2 text-xs font-medium text-[#f2f1ec]">
                High-impact payout action queued — requires explicit founder sign-off.
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px]">
              <span className="text-[#9ca1ae]">FK → seg_14_turn_02</span>
              <span className="rounded-full bg-[#FF4D1C] px-2.5 py-0.5 font-semibold text-[#111216]">
                AWAITING GATE
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5 space-y-2 rounded-xl border border-white/10 bg-white/[0.03] p-4">
          {[
            { label: "Audio -> Speaker Diarization", pct: "100%" },
            { label: "Gemini Commitment Extraction", pct: "94%" },
            { label: "Human Review Gate", pct: "LOCKED" },
          ].map((row, idx) => (
            <div key={row.label} className="space-y-1">
              <div className="flex justify-between font-mono text-[10px] text-[#9ca1ae]">
                <span>{row.label}</span>
                <span className="text-[#ff8966]">{row.pct}</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <m.div
                  initial={{ scaleX: reduced ? 1 : 0.2 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full origin-left bg-[#FF4D1C]"
                  style={{ width: idx === 1 ? "94%" : "100%" }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between opacity-80">
          <span className="font-mono text-[10px] text-[#9ca1ae]">
            Asset slot: /public/projects/foundersignal/preview.svg
          </span>
          <Image
            src={project.previewImage}
            alt={project.previewAlt}
            width={96}
            height={48}
            className="h-8 w-auto rounded border border-white/10 object-cover"
          />
        </div>
      </div>
    );
  }

  if (project.visualType === "ner-shield") {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#0b1313] p-5 text-[#edf5f2] sm:p-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[11px] text-[#9ca1ae]">
          <span className="flex items-center gap-2 text-[#edf5f2]">
            <span className="h-2 w-2 rounded-full bg-[#38f2b8]" />
            8-STATE CORRIDOR MAP // POSTGIS + LEAFLET
          </span>
          <span className="text-[#38f2b8]">ILLUSTRATIVE UI PREVIEW</span>
        </div>

        <div className="relative mt-4 overflow-hidden rounded-xl border border-[#38f2b8]/25 bg-[#060a0a] p-3">
          <svg
            viewBox="0 0 520 250"
            className="h-48 w-full sm:h-56"
            role="img"
            aria-label="Animated supply-chain rerouting map across Northeast India's 8 states"
          >
            <path
              d="M0 50 H520 M0 100 H520 M0 150 H520 M0 200 H520 M104 0 V250 M208 0 V250 M312 0 V250 M416 0 V250"
              stroke="rgba(56, 242, 184, 0.08)"
              strokeWidth="1"
            />
            <path
              d="M65 185 L180 140 L285 110 L435 80"
              fill="none"
              stroke="rgba(255, 77, 28, 0.55)"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <m.path
              d="M65 185 C 120 215, 210 210, 260 165 S 360 125, 435 80"
              fill="none"
              stroke="#38f2b8"
              strokeWidth="3"
              strokeLinecap="round"
              initial={reduced ? { pathLength: 1 } : { pathLength: 0.15 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            />
            <circle cx="285" cy="110" r="7" fill="#FF4D1C" />
            <circle cx="285" cy="110" r="14" fill="none" stroke="#FF4D1C" strokeOpacity="0.45" />
            <text x="272" y="90" fill="#ff9e88" fontSize="10" fontFamily="monospace">
              BLOCKED NH-27
            </text>
            {[
              { x: 65, y: 185, label: "GUWAHATI" },
              { x: 145, y: 205, label: "SHILLONG" },
              { x: 260, y: 165, label: "DIMAPUR" },
              { x: 355, y: 132, label: "IMPHAL" },
              { x: 435, y: 80, label: "ITANAGAR" },
            ].map((hub) => (
              <g key={hub.label}>
                <circle cx={hub.x} cy={hub.y} r="4.5" fill="#38f2b8" />
                <text
                  x={hub.x - 18}
                  y={hub.y + 18}
                  fill="#cfe8e1"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  {hub.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 font-mono text-[10px]">
          <div className="rounded-lg border border-white/10 bg-black/30 p-2.5">
            <span className="block text-[#9ca1ae]">COVERAGE</span>
            <span className="text-[#38f2b8]">8 NE STATES</span>
          </div>
          <div className="rounded-lg border border-white/10 bg-black/30 p-2.5">
            <span className="block text-[#9ca1ae]">REROUTE</span>
            <span className="text-[#edf5f2]">ACTIVE +18 KM</span>
          </div>
          <div className="rounded-lg border border-white/10 bg-black/30 p-2.5">
            <span className="block text-[#9ca1ae]">FLEET SYNC</span>
            <span className="text-[#38f2b8]">LIVE TELEMETRY</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.visualType === "terminal-paradox") {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#110e16] p-5 text-[#f5f0f2] sm:p-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[11px] text-[#9ca1ae]">
          <span className="flex items-center gap-2 text-[#f5f0f2]">
            <span className="h-2 w-2 rounded-full bg-[#FF4D1C]" />
            ARENA TELEMETRY // 60 LIVE PLAYERS
          </span>
          <span>ILLUSTRATIVE UI PREVIEW</span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            { round: "R1", title: "Quiz Challenge", status: "50% GATE" },
            { round: "R2", title: "Debug Arena", status: "5 LANGS" },
            { round: "R3", title: "Coding Conquest", status: "JUDGE0" },
          ].map((r, idx) => (
            <m.div
              key={r.round}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.25, delay: idx * 0.05 }}
              className="rounded-xl border border-[#FF4D1C]/35 bg-[#FF4D1C]/10 p-3.5"
            >
              <span className="font-mono text-[10px] text-[#ff8966]">{r.round}</span>
              <p className="mt-1 text-sm font-semibold text-[#f5f0f2]">{r.title}</p>
              <p className="mt-2 font-mono text-[10px] text-[#9ca1ae]">{r.status}</p>
            </m.div>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-white/10 bg-black/45 p-4 font-mono text-xs">
          <div className="flex items-center justify-between text-[#9ca1ae]">
            <span>server_eval.ts</span>
            <span className="text-[#4ade80]">ZERO CLIENT ANSWER LEAKS</span>
          </div>
          <pre className="mt-3 overflow-x-auto text-[11px] leading-relaxed text-[#f5f0f2]/90">
{`POST /api/judge0/verify  [hidden_tests: 12]
firestore.sync("arena/door-b", { unlocked: true })
status: 200 OK · active_participants: 60`}
          </pre>
        </div>

        <div className="mt-4 flex items-center justify-between opacity-80">
          <span className="font-mono text-[10px] text-[#9ca1ae]">
            Supabase Auth + Cloud Firestore Realtime Sync
          </span>
          <Image
            src={project.previewImage}
            alt={project.previewAlt}
            width={96}
            height={48}
            className="h-8 w-auto rounded border border-white/10 object-cover"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#0f131a] p-5 text-[#f0f4f8] sm:p-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[11px] text-[#9ca1ae]">
        <span className="flex items-center gap-2 text-[#f0f4f8]">
          <span className="h-2 w-2 rounded-full bg-[#59b2ff]" />
          WEBEDX // SPLIT-PANE CHALLENGE RUNNER
        </span>
        <span className="text-[#8ac9ff]">ILLUSTRATIVE UI PREVIEW</span>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-black/45 p-3.5 font-mono text-[11px] text-[#dbe8f5]">
          <p className="mb-2 text-[10px] text-[#9ca1ae]">challenge.html</p>
          <pre className="leading-relaxed">
{`<main class="grid-card">
  <h1>Semantic Layout</h1>
  <button>Run Tests</button>
</main>`}
          </pre>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-[#59b2ff]/35 bg-[#59b2ff]/10 p-3.5">
          <p className="font-mono text-[10px] text-[#8ac9ff] uppercase">
            Automated DOM + Piston Checks
          </p>
          <ul className="mt-2 space-y-1.5 font-mono text-[11px] text-[#f0f4f8]">
            <li className="flex items-center justify-between">
              <span>1. Semantic &lt;main&gt;</span>
              <span className="text-[#4ade80]">PASS</span>
            </li>
            <li className="flex items-center justify-between">
              <span>2. Piston Sandbox</span>
              <span className="text-[#4ade80]">PASS</span>
            </li>
            <li className="flex items-center justify-between">
              <span>3. Student RBAC Sync</span>
              <span className="text-[#4ade80]">200 OK</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-mono text-[10px] text-[#9ca1ae]">
        <span>Published: IJPREMS Vol. 5 Issue 11 (Nov 2025)</span>
        <Image
          src={project.previewImage}
          alt={project.previewAlt}
          width={96}
          height={48}
          className="h-8 w-auto rounded border border-white/10 object-cover"
        />
      </div>
    </div>
  );
}
