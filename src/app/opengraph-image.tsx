import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "SourToast — a graveyard for my dead projects";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0a0a0a",
          padding: 80,
          color: "#f6f6f4",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="56" height="56" viewBox="0 0 24 24" fill="none">
            <path
              d="M6 21 V10 C6 6 8.5 4 12 4 C15.5 4 18 6 18 10 V21 Z"
              fill="#b8ff3b"
              stroke="#0a0a0a"
              strokeWidth="1"
              strokeLinejoin="round"
            />
            <path
              d="M8.2 10.2 L10.8 11.2 M15.8 10.2 L13.2 11.2"
              stroke="#0a0a0a"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <circle cx="9.7" cy="12.6" r="0.8" fill="#0a0a0a" />
            <circle cx="14.3" cy="12.6" r="0.8" fill="#0a0a0a" />
            <path
              d="M10 16 Q12 14.2 14 16"
              stroke="#0a0a0a"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </svg>
          <div style={{ fontSize: 22, letterSpacing: 6 }}>SOURTOAST</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 600, letterSpacing: -4, lineHeight: 1.05 }}>
            a graveyard for
          </div>
          <div style={{ fontSize: 88, fontWeight: 600, letterSpacing: -4, lineHeight: 1.05 }}>
            my dead projects
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#bcbcb8" }}>
            sourtoast.xyz
          </div>
        </div>
      </div>
    ),
    size,
  );
}
