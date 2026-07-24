import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "IAMAZONASCS — consultoria imobiliária em Manaus";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background: "#102b25",
          color: "#ffffff",
          display: "flex",
          height: "100%",
          justifyContent: "center",
          padding: "72px",
          width: "100%",
        }}
      >
        <div
          style={{
            border: "2px solid rgba(198,154,45,.55)",
            display: "flex",
            flexDirection: "column",
            height: "100%",
            justifyContent: "space-between",
            padding: "56px",
            width: "100%",
          }}
        >
          <div style={{ color: "#c69a2d", display: "flex", fontSize: 30, letterSpacing: 8 }}>
            IAMAZONASCS
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 68, fontWeight: 700, lineHeight: 1.05 }}>
              Consultoria imobiliária em Manaus
            </div>
            <div style={{ color: "#dbe5e1", display: "flex", fontSize: 27, marginTop: 24 }}>
              Informação clara. Atendimento direto. CRECI-AM 7143-F.
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
