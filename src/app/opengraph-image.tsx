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
          backgroundColor: "#0f131c",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          padding: "64px",
          color: "#dfe2ee",
          fontFamily: "sans-serif",
          border: "2px solid rgba(78, 222, 163, 0.25)",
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
              color: "#4edea3",
              fontFamily: "monospace",
            }}
          >
            <span style={{ color: "#bbcabf" }}>&gt;</span>
            <span>sumit.sirohi:~/portfolio</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px 18px",
              borderRadius: "9999px",
              backgroundColor: "rgba(78, 222, 163, 0.12)",
              border: "1px solid rgba(78, 222, 163, 0.35)",
              color: "#4edea3",
              fontSize: "18px",
              fontFamily: "monospace",
            }}
          >
            OPEN TO ROLES
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "72px",
              fontWeight: 700,
              lineHeight: 1.05,
              color: "#dfe2ee",
              letterSpacing: "-0.03em",
            }}
          >
            Sumit Sirohi
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 600,
              color: "#4edea3",
              lineHeight: 1.25,
            }}
          >
            Backend Engineer (Java &amp; Spring Boot) · Full-Stack AI Engineer
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#bbcabf",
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
            gap: "14px",
            flexWrap: "wrap",
            fontSize: "20px",
            fontFamily: "monospace",
          }}
        >
          {[
            { label: "Java & Spring Boot", color: "#4edea3" },
            { label: "PostgreSQL & SQL Server", color: "#ffb95f" },
            { label: "Redis & WebSocket", color: "#4cd7f6" },
            { label: "Next.js & Prisma", color: "#dfe2ee" },
            { label: "Docker & AWS S3", color: "#bbcabf" },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                padding: "8px 16px",
                borderRadius: "6px",
                backgroundColor: "#1c2028",
                border: "1px solid rgba(134, 148, 138, 0.35)",
                color: item.color,
              }}
            >
              {item.label}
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
