import { ImageResponse } from "next/og";
import { content } from "@/config/design";
import { site } from "@/config/site";

export const alt = site.seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const { background, text, accent, onAccent } = content.brand;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background, color: text }}>
        <div style={{ display: "flex" }}>
          <div style={{ display: "flex", padding: "14px 28px", borderRadius: 14, background: accent, color: onAccent, fontSize: 34 }}>
            {site.seo.jobTitle}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 148, letterSpacing: -7, lineHeight: 1 }}>{site.name}</div>
          <div style={{ display: "flex", marginTop: 32, fontSize: 34, lineHeight: 1.4, maxWidth: 960 }}>{content.hero.text}</div>
        </div>
      </div>
    ),
    size,
  );
}
