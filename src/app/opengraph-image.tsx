import { ImageResponse } from "next/og";

export const alt = "Jubril Olalekan · Healthcare data and revenue cycle";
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
          background: "#0b1730",
          color: "#fff",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "#fff",
              color: "#0b1730",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            JO
          </div>
          <div style={{ fontSize: 32, fontWeight: 600 }}>Jubril Olalekan</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 22, letterSpacing: 3, textTransform: "uppercase", color: "#7dd3fc" }}>
            Healthcare data · Revenue cycle · Clinical coding
          </div>
          <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.1, maxWidth: 1000 }}>
            I make healthcare revenue data trustworthy, from the coding rule to the pipeline.
          </div>
        </div>
        <div style={{ fontSize: 24, color: "#94a3b8" }}>Tampere, Finland</div>
      </div>
    ),
    size,
  );
}
