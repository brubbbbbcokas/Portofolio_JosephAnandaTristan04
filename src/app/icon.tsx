import { ImageResponse } from "next/og";

export const size = { width: 48, height: 48 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#080B18",
          borderRadius: 12,
          border: "2px solid rgba(71, 123, 255, 0.7)",
        }}
      >
        <div
          style={{
            width: 18,
            height: 18,
            borderRadius: 4,
            transform: "rotate(45deg)",
            background: "linear-gradient(135deg, #477BFF 0%, #9875FF 100%)",
          }}
        />
      </div>
    ),
    size
  );
}
