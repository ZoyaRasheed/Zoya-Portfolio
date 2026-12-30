import { ImageResponse } from "next/og";
import { content } from "@/config/design";
import { site } from "@/config/site";

export const size = { width: 96, height: 96 };
export const contentType = "image/png";

export default function Icon() {
  const { accent, onAccent } = content.brand;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 26, background: accent, color: onAccent, fontSize: 72 }}>
        {site.name[0]}
      </div>
    ),
    size,
  );
}
