import { ImageResponse } from "next/og";
import { siteData } from "@/lib/data";

export const runtime = "edge";
export const alt = `${siteData.name} — Senior Frontend Developer`;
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
          justifyContent: "center",
          padding: "80px",
          background:
            "#251d49",
          color: "#f1eff8",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 30,
            fontFamily: "monospace",
            color: "#c8b4ff",
            marginBottom: 28,
          }}
        >
          PD
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 92,
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
          }}
        >
          {siteData.name}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 34,
            marginTop: 26,
            color: "#efe4ff",
          }}
        >
          Senior Frontend & Product Engineer · React · Next.js · TypeScript
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 90,
            fontSize: 26,
            fontFamily: "monospace",
            color: "#c8b4ff",
          }}
        >
          <span>erpradeepdahal.com.np</span>
          <span style={{ color: "#c8b4ff" }}>
            Kathmandu, Nepal
          </span>
        </div>
      </div>
    ),
    size
  );
}
