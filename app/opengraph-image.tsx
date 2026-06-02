import { ImageResponse } from "next/og";

/**
 * Card social (1200×630) gerado em build. Usado por Google, WhatsApp, LinkedIn,
 * X e assistentes de IA ao exibir o preview do link da home.
 */
export const alt = "Nacional Software House — Software para quem anda";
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
          background:
            "linear-gradient(135deg, #0a131e 0%, #0f1a28 60%, #0a131e 100%)",
          color: "#f5f2ec",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span style={{ width: 120, height: 5, background: "#ffd900" }} />
          <span style={{ width: 120, height: 5, background: "#00e676" }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 30,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "#8a95a5",
            }}
          >
            Nacional Software House
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 86,
              fontWeight: 700,
              lineHeight: 1.05,
              marginTop: 16,
              maxWidth: 900,
            }}
          >
            <span>Software para&nbsp;</span>
            <span
              style={{
                background: "linear-gradient(90deg, #ffd900, #00e676)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              quem anda.
            </span>
          </div>
        </div>

        <div style={{ fontSize: 30, color: "#8a95a5" }}>
          Logística · Jurídico · Saúde — sistemas sob medida · Curitiba/PR
        </div>
      </div>
    ),
    { ...size },
  );
}
