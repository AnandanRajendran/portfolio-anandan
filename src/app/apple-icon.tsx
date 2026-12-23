import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Same mark as the nav logo. iOS rounds the corners itself.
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
          borderRadius: 0,
          background: "#f5f5f7",
          color: "#0a0a0b",
          fontSize: 80,
          letterSpacing: "-0.03em",
          WebkitTextStroke: "4px #0a0a0b",
        }}
      >
        {site.initials}
      </div>
    ),
    size,
  );
}
