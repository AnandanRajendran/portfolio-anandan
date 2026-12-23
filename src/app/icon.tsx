import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Same mark as the nav logo.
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
          borderRadius: 14,
          background: "#f5f5f7",
          color: "#0a0a0b",
          fontSize: 30,
          letterSpacing: "-0.03em",
          WebkitTextStroke: "1px #0a0a0b",
        }}
      >
        {site.initials}
      </div>
    ),
    size,
  );
}
