import { ImageResponse } from "next/og";
import { SITE } from "@/config/site";

export const alt = `${SITE.name} — ${SITE.tagline}`;
export const size = {
  width: 1200,
  height: 630,
};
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
          justifyContent: "center",
          padding: "80px",
          background: SITE.themeColor,
          color: SITE.backgroundColor,
        }}
      >
        <div
          style={{
            width: 64,
            height: 4,
            background: "#B69456",
            marginBottom: 32,
          }}
        />
        <div
          style={{
            fontSize: 68,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            marginBottom: 20,
          }}
        >
          {SITE.name}
        </div>
        <div
          style={{
            fontSize: 30,
            color: "#D9E2EC",
            maxWidth: 820,
            lineHeight: 1.4,
          }}
        >
          {SITE.tagline}
        </div>
      </div>
    ),
    { ...size },
  );
}
