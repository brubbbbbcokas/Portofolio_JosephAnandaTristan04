import { ImageResponse } from "next/og";

export const alt = "Joseph Ananda Tristan — Data Meets Quality";
export const size = { width: 1200, height: 630 };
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
          backgroundColor: "#080B18",
          color: "#F4F6FF",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          border: "1px solid rgba(244,246,255,0.12)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#9299AE",
          }}
        >
          <span>JOSEPH ANANDA TRISTAN</span>
          <span style={{ color: "#477BFF", fontWeight: 700 }}>
            BIG DATA · QA · IS
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 82,
              fontWeight: 800,
              lineHeight: 0.96,
              letterSpacing: "-0.03em",
            }}
          >
            DATA MEETS QUALITY.
          </div>
          <div style={{ fontSize: 28, color: "#9299AE", maxWidth: 920 }}>
            Information Systems Student · Quality Assurance Intern at Telkomsigma
            · Data Analytics & Machine Learning
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 24,
            fontSize: 20,
            color: "#9875FF",
          }}
        >
          <span>Universitas Multimedia Nusantara</span>
          <span>·</span>
          <span>Tangerang Selatan, Indonesia</span>
        </div>
      </div>
    ),
    size
  );
}