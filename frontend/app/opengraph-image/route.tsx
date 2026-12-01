import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", background: "#111111", color: "#f8fafc", padding: "90px", fontFamily: "sans-serif" }}>
      <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: "-3px" }}>Vinícius Stephanto</div>
      <div style={{ fontSize: 32, color: "#94a3b8", marginTop: 28, lineHeight: 1.4, maxWidth: 900 }}>Engenheiro de software full-stack e fundador da Steffer</div>
      <div style={{ fontSize: 26, color: "#94a3b8", marginTop: 76 }}>stephanto.com.br</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
