import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt =
  "Sumit Sirohi — Backend Engineer (Java & Spring Boot) & Full-Stack AI Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#000000",
          padding: "64px",
          color: "#ffffff",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255, 255, 255, 0.2)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "24px",
              color: "#ffffff",
              fontFamily: "monospace",
            }}
          >
            <span style={{ color: "#737373" }}>&gt;</span>
            <span>sumit.sirohi</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "8px 18px",
              borderRadius: "9999px",
              backgroundColor: "#ffffff",
              color: "#000000",
              fontSize: "16px",
              fontWeight: 700,
              fontFamily: "monospace",
            }}
          >
            OPEN TO ROLES
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 700,
              lineHeight: 1.0,
              color: "#ffffff",
              letterSpacing: "-0.04em",
            }}
          >
            Sumit Sirohi
          </div>
          <div
            style={{
              fontSize: "32px",
              fontWeight: 500,
              color: "#d4d4d4",
              lineHeight: 1.25,
            }}
          >
            Backend Engineer (Java &amp; Spring Boot) · Full-Stack AI Engineer
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#a3a3a3",
              lineHeight: 1.4,
              maxWidth: "900px",
            }}
          >
            Scalable REST APIs, real-time systems, SQL optimization, and
            AI-powered full-stack platforms. ~3 yrs experience · GATE 2022
            Qualified.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            fontSize: "18px",
            fontFamily: "monospace",
          }}
        >
          {[
            "Java & Spring Boot",
            "PostgreSQL & SQL Server",
            "Redis & WebSocket",
            "Next.js & Prisma",
            "Docker & AWS S3",
          ].map((label) => (
            <div
              key={label}
              style={{
                padding: "8px 16px",
                borderRadius: "9999px",
                backgroundColor: "#0a0a0a",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                color: "#d4d4d4",
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
