import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/seo";

export const alt = `${SITE_NAME} — Fun, Safe Learning for Grades 1-10`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// A correctly-sized (1200x630) social-share image, generated at build
// time instead of relying on the square app logo, which Facebook/X/etc.
// crop awkwardly when used as a link preview.
export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #eef6ff 0%, #f0f4ff 50%, #f5f0ff 100%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 140,
            height: 140,
            borderRadius: 36,
            background: "linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)",
            marginBottom: 36,
            boxShadow: "0 20px 50px rgba(99,102,241,0.25)",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 64,
              fontWeight: 900,
              color: "#ffffff",
            }}
          >
            KP
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 72,
            fontWeight: 900,
            color: "#1e293b",
            letterSpacing: "-0.02em",
          }}
        >
          {SITE_NAME}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 32,
            fontWeight: 600,
            color: "#64748b",
            marginTop: 20,
          }}
        >
          Fun, Safe Learning for Grades 1-10
        </div>
      </div>
    ),
    { ...size }
  );
}
