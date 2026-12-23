import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}, ${site.role}. Messy data in, clean answers out.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const photo = await readFile(join(process.cwd(), "public/images/anandan-sticker.png"), "base64");

// Link preview for LinkedIn, WhatsApp and similar. Colours match the dark theme tokens.
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 72px",
          background: "#0a0a0b",
          color: "#f5f5f7",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 84, lineHeight: 1.08, letterSpacing: "-0.045em" }}>
            <span style={{ WebkitTextStroke: "2.5px #f5f5f7" }}>Messy data in,</span>
            <span style={{ color: "#8a8a93", WebkitTextStroke: "2.5px #8a8a93" }}>clean answers out.</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 52, fontSize: 34, letterSpacing: "-0.02em" }}>
            <span>{site.name}</span>
            <span style={{ marginTop: 6, color: "#5b9bff" }}>{site.role}</span>
          </div>
        </div>
        <img
          src={`data:image/png;base64,${photo}`} alt=""
          width={330}
          height={330}
          style={{ borderRadius: 72, border: "10px solid #f5f5f7", transform: "rotate(-6deg)" }}
        />
      </div>
    ),
    size,
  );
}
