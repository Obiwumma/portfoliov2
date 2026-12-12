import { ImageResponse } from "next/og";

export const alt = "Pascal Obiwumma, full-stack developer building software that solves real problems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Link-preview card shown on LinkedIn, X, WhatsApp, Slack, etc.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0B0C10",
          backgroundImage:
            "radial-gradient(circle at 15% 0%, rgba(102,252,241,0.18), transparent 45%), linear-gradient(rgba(102,252,241,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(102,252,241,0.05) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 44px 44px, 44px 44px",
          color: "#EDEFF0",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, color: "#66FCF1" }}>
          <span>&gt;_</span>
          <span style={{ color: "#66FCF1" }}>PASCAL</span>
          <span style={{ color: "#EDEFF0", marginLeft: -6 }}>OBIWUMMA</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1, letterSpacing: -2, maxWidth: 1000, display: "flex", flexWrap: "wrap" }}>
            Full-stack developer building software that&nbsp;<span style={{ color: "#66FCF1" }}>solves real problems</span>
          </div>
          <div style={{ marginTop: 28, fontSize: 26, color: "#8A8D93" }}>
            Next.js · TypeScript · Node.js · PostgreSQL · AI
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#8A8D93" }}>
          <span>Abuja, Nigeria · open to remote</span>
          <span style={{ color: "#66FCF1" }}>pascal-obiwumma.vercel.app</span>
        </div>
      </div>
    ),
    size,
  );
}
