import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#eeeae2",
          color: "#111216",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: "0.18em",
            color: "#4c505a",
          }}
        >
          <span>NBS // SIGNAL TRACE</span>
          <span style={{ color: "#c23109" }}>B.TECH IT &apos;28 · CGPA 8.18</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 1.02,
            }}
          >
            <span>Nithesh&nbsp;</span>
            <span style={{ color: "#ff4d1c" }}>B S</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: "#4c505a",
              maxWidth: 960,
            }}
          >
            Full-stack &amp; AI systems builder · 3 patent applications filed · NPTEL Top 2% Cloud Computing
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(17, 18, 22, 0.16)",
            paddingTop: 24,
            fontSize: 22,
            color: "#c23109",
          }}
        >
          <span>FounderSignal · NER-SHIELD · The Terminal Paradox · WebEDX</span>
          <span style={{ color: "#111216" }}>nitheshbs.it@gmail.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
