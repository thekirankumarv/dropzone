import { ImageResponse } from "next/og";
import { SITE } from "@/config";
import { PROJECTS, TYPES, typesOf } from "@/projects";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${SITE.name}: ${SITE.tagline}`;

async function loadFont(text: string, weight: number) {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@${weight}&text=${encodeURIComponent(text)}`,
    ).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\)/)?.[1];
    return url ? await fetch(url).then((r) => r.arrayBuffer()) : null;
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const text = [SITE.name.toLowerCase(), SITE.tagline, ...Object.values(TYPES).map((t) => t.plural)].join(" ");
  const [regular, bold] = await Promise.all([loadFont(text, 400), loadFont(text, 800)]);
  const fonts = [
    regular && { name: "Bricolage", data: regular, weight: 400 as const },
    bold && { name: "Bricolage", data: bold, weight: 800 as const },
  ].filter((f) => !!f);
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#0b0b0c",
        backgroundImage: "radial-gradient(#2a2a2e 1.5px, transparent 1.5px)",
        backgroundSize: "28px 28px",
        color: "#edede6",
        fontFamily: "Bricolage",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 32 }}>
        <div style={{ width: 28, height: 28, background: "#d4ff3a" }} />
        {SITE.name.toLowerCase()}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 104,
          fontWeight: 800,
          lineHeight: 0.95,
          letterSpacing: -4,
          maxWidth: 900,
        }}
      >
        {SITE.tagline}
      </div>
      <div style={{ display: "flex", gap: 28, fontSize: 26, color: "#9a9a93" }}>
        {[...new Set(PROJECTS.flatMap(typesOf))].map((t) => (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 12, height: 12, borderRadius: 6, background: TYPES[t].color }} />
            {TYPES[t].plural}
          </div>
        ))}
      </div>
    </div>,
    { ...size, fonts },
  );
}
