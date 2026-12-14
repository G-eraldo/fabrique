import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "La Fabrique du Code, studio web indépendant dans la Somme";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  // Le fichier original a une extension .jpeg mais contient un PNG.
  const logo = await readFile(
    join(process.cwd(), "public/logo.jpeg"),
    "base64",
  );

  return new ImageResponse(
    <div
      style={{
        ...size,
        display: "flex",
        flexDirection: "column",
        background: "#fef6e7",
        alignItems: "center",
        justifyContent: "flex-end",
        color: "#29211e",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -154,
          width: 864,
          height: 864,
          backgroundImage: "url(data:image/png;base64," + logo + ")",
          backgroundSize: "100% 100%",
        }}
      />
      <div
        style={{
          display: "flex",
          width: "100%",
          justifyContent: "space-between",
          background: "#29211e",
          color: "#faf6ea",
          borderTop: "9px solid #ec4d25",
          padding: "34px 60px",
          fontSize: 36,
          letterSpacing: "-.03em",
        }}
      >
        <span>Studio web indépendant</span>
        <span>Somme, France</span>
      </div>
    </div>,
    size,
  );
}
