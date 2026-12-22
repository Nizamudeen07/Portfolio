import { ImageResponse } from "next/og";

export const alt = "Nizamudeen N — Full Stack Developer in Dubai, UAE";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#08090b",
          color: "#f3f4f6",
          padding: "64px 72px",
          border: "1px solid rgba(255,255,255,0.08)",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 20,
            color: "#9ca3af",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <span style={{ color: "#f0b429" }}>FULL STACK DEVELOPER</span>
          <span>DUBAI, UNITED ARAB EMIRATES</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 78,
              fontWeight: 700,
              letterSpacing: "-0.035em",
              lineHeight: 1.04,
            }}
          >
            Nizamudeen N
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#9ca3af",
              maxWidth: "880px",
              lineHeight: 1.35,
            }}
          >
            Engineering fast, scalable web apps with React.js, Next.js, Node.js, and TypeScript.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "28px",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            fontSize: 20,
            color: "#9ca3af",
          }}
        >
          <span>Solwyz HRMS · Solwyz Technologies · Hazeena Chemicals</span>
          <span style={{ color: "#f0b429" }}>nizamudeen.dev</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
