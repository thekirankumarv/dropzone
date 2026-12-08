import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0b0b0c",
      }}
    >
      <div
        style={{
          width: 112,
          height: 112,
          borderRadius: 18,
          background: "#d4ff3a",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width="70" height="70" viewBox="0 0 40 40">
          <path
            d="M20 9v18m-8-8 8 8 8-8M11 33h18"
            fill="none"
            stroke="#0b0b0c"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>,
    size,
  );
}
