import { ImageResponse } from "next/og";

export const alt = "CloudTach: Product Development & AI Engineering Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#080e20", color: "#f5f7fb" }}>
        <div style={{ fontSize: 40, color: "#00c8e7" }}>CloudTach</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, lineHeight: 1.05, letterSpacing: -4 }}>
          <span style={{ color: "#168cf4" }}>Product Development</span>
          <span>& AI Engineering Studio</span>
        </div>
        <div style={{ fontSize: 30, color: "#aab8cc" }}>www.cloudtach.com</div>
      </div>
    ),
    size,
  );
}
