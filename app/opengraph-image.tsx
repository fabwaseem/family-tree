import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/seo/config";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "linear-gradient(135deg, #09090b 0%, #18181b 45%, #3b0764 100%)",
        color: "#fafafa",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontSize: 28,
          fontWeight: 700,
        }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            background: "#7c3aed",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 30,
          }}
        >
          🚀
        </div>
        {siteConfig.name}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 900 }}>
        <div
          style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}
        >
          {siteConfig.tagline}
        </div>
        <div style={{ fontSize: 28, lineHeight: 1.4, color: "#d4d4d8" }}>
          {siteConfig.description}
        </div>
      </div>
    </div>,
    { ...size },
  );
}
