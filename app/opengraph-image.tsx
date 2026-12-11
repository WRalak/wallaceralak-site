import { ImageResponse } from "next/og";

export const alt = "Wallace Ralak — Full-stack software engineer, Mombasa";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: "80px",
          background: "radial-gradient(120% 90% at 50% 40%, #e6e6e5 0%, #d4d4d3 100%)",
          color: "#111111",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, color: "#555555", textTransform: "uppercase" }}>
          Mombasa, Kenya
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 104, fontWeight: 300, lineHeight: 1.05 }}>Wallace Ralak</div>
          <div style={{ fontSize: 40, fontWeight: 300, color: "#555555", marginTop: 24 }}>
            Full-stack software engineer · Websites, apps, payments and AI
          </div>
        </div>
        <div style={{ fontSize: 28, color: "#555555" }}>wallaceralak.co.ke</div>
      </div>
    ),
    size,
  );
}
