import { ImageResponse } from "next/og";
import { getProfile, getSiteSettings } from "@/lib/queries";
import { safeHex } from "@/lib/utils";

export const alt = "Portfolio preview";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const revalidate = 3600;

export default async function OpengraphImage() {
  const [profile, settings] = await Promise.all([getProfile(), getSiteSettings()]);
  const accent = safeHex(settings.accentColor) ?? "#7C5CFF";
  const secondary = safeHex(settings.secondaryColor) ?? "#22D3EE";
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: `radial-gradient(circle at 85% 20%, ${accent}55, transparent 45%), radial-gradient(circle at 10% 90%, ${secondary}33, transparent 40%)`,
        backgroundColor: "#07070A",
        color: "#EDEDED",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", fontSize: 24, letterSpacing: 6, color: "#9A9AAB" }}>
        PORTFOLIO
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 110, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
          {profile.fullName}
        </div>
        <div style={{ fontSize: 40, marginTop: 24, color: accent }}>{profile.role}</div>
      </div>
      <div style={{ display: "flex", fontSize: 26, color: "#9A9AAB" }}>{profile.location}</div>
    </div>,
    size,
  );
}
