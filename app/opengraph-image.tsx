import { ImageResponse } from "next/og";

export const alt = "Wallace Ralak — Software, shipped like cargo. Full-stack software engineer, Mombasa, Kenya";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const label = { fontSize: 22, letterSpacing: 3, textTransform: "uppercase" as const, color: "#8f8b82" };
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#0a0a0a",
          color: "#f2efe8",
          fontFamily: "serif",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", ...label }}>
          <span>Air waybill · WR-254-MBA</span>
          <span>Mombasa, KE · EAT</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 128, lineHeight: 0.9, letterSpacing: -4 }}>
          <span>Software,</span>
          <span style={{ fontStyle: "italic", paddingLeft: 120 }}>shipped like</span>
          <span style={{ display: "flex" }}>
            cargo<span style={{ color: "#ff4d1f" }}>.</span>
          </span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", ...label, color: "#f2efe8" }}>
          <span>Wallace Ralak — Full-stack software engineer</span>
          <span>wallaceralak.co.ke</span>
        </div>
        <div style={{ position: "absolute", top: 0, right: 220, width: 8, height: "100%", background: "#ff4d1f" }} />
      </div>
    ),
    size,
  );
}
