import { ImageResponse } from "next/og";

export const alt = "Marko Janjic, full-stack developer in Belgrade";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        backgroundColor: "#0d2326",
        color: "#dcedeb",
      }}
    >
      <div style={{ display: "flex", fontSize: 40, fontWeight: 700 }}>
        marko<span style={{ color: "#62d8d0" }}>.</span>janjic
      </div>
      <div
        style={{
          display: "flex",
          maxWidth: 960,
          fontSize: 96,
          lineHeight: 1.05,
          letterSpacing: "-0.035em",
        }}
      >
        I build web apps from the database up.
      </div>
      <div style={{ display: "flex", fontSize: 34, color: "#7a9c9e" }}>
        Full-stack developer in Belgrade
      </div>
    </div>,
    size,
  );
}
