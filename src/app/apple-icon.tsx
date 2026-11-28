import { ImageResponse } from "next/og";
import { SITE } from "@/config/site";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

const letter = SITE.name.charAt(0).toUpperCase();

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: SITE.themeColor,
          color: "#B69456",
          fontSize: 96,
          fontWeight: 700,
        }}
      >
        {letter}
      </div>
    ),
    { ...size },
  );
}
