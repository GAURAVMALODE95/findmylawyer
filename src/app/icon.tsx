import { ImageResponse } from "next/og";
import { SITE } from "@/config/site";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

const letter = SITE.name.charAt(0).toUpperCase();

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
          background: SITE.themeColor,
          color: "#B69456",
          fontSize: 20,
          fontWeight: 700,
          borderRadius: 6,
        }}
      >
        {letter}
      </div>
    ),
    { ...size },
  );
}
