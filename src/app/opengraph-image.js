import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_NAME, GRADE_RANGE } from "@/lib/seo";

export const alt = `${SITE_NAME} — Fun, Safe Learning, ${GRADE_RANGE}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// A correctly-sized (1200x630) social-share image, generated at build
// time instead of relying on the square app logo, which Facebook/X/etc.
// crop awkwardly when used as a link preview.
export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/logo-horizontal.png"), "base64");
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
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${logo}`} alt="" width={1000} height={185} style={{ marginBottom: 40 }} />
        <div
          style={{
            display: "flex",
            fontSize: 32,
            fontWeight: 600,
            color: "#64748b",
          }}
        >
          {`Fun, Safe Learning, ${GRADE_RANGE}`}
        </div>
      </div>
    ),
    { ...size }
  );
}
