import { ImageResponse } from "next/og";

export const alt =
  "La Fabrique du Code : sites web, automatisations et assistants IA";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "#fdfcfa",
        color: "#17302b",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ fontSize: 34, fontWeight: 600 }}>La Fabrique du Code</div>
      <div
        style={{
          display: "flex",
          fontSize: 76,
          fontWeight: 700,
          lineHeight: 1.08,
          letterSpacing: "-0.03em",
          maxWidth: 980,
        }}
      >
        Des sites web qui donnent envie de vous contacter.
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "2px solid #17302b",
          paddingTop: 28,
          fontSize: 28,
          color: "#3b4c48",
        }}
      >
        <span>Sites web · Automatisations · Assistants IA</span>
        <span>lafabriqueducode.fr</span>
      </div>
    </div>,
    size,
  );
}
