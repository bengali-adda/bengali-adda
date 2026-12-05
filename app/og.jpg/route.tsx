import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { site } from "@/content/site";

// The 1200×630 share image used by every page's Open Graph and Twitter tags.
// Prerendered at build time, so it is served as a static file.
// ImageResponse only renders PNG, which comes out over 300 KB because of the
// logo photo. WhatsApp drops share images above ~300 KB, so it is re-encoded
// as JPEG to stay well under that limit.
export const dynamic = "force-static";

// Brand colors from DESIGN.md §2 (CSS variables are not available here).
const MAROON = "#570606";
const MAROON_DEEP = "#3A0404";
const GOLD = "#C4AC56";
const CREAM = "#FAF5E6";

export async function GET() {
  const logo = await readFile(join(process.cwd(), "public", "logo.jpg"));
  const logoSrc = `data:image/jpeg;base64,${logo.toString("base64")}`;

  const png = new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 80px",
          background: `linear-gradient(135deg, ${MAROON} 0%, ${MAROON_DEEP} 100%)`,
          border: `16px solid ${GOLD}`,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoSrc}
          width={380}
          height={380}
          alt=""
          style={{ borderRadius: 999, border: `8px solid ${GOLD}` }}
        />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 76, fontWeight: 700, color: GOLD, lineHeight: 1.05 }}>{site.name}</div>
          <div style={{ fontSize: 34, color: CREAM, marginTop: 16 }}>{site.org}</div>
          <div style={{ width: 120, height: 4, background: GOLD, margin: "36px 0" }} />
          <div style={{ fontSize: 32, color: CREAM, lineHeight: 1.35 }}>{site.tagline}</div>
          <div style={{ fontSize: 26, color: GOLD, marginTop: 20 }}>
            {`${site.families} Bengali families in ${site.city}`}
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );

  const jpeg = await sharp(Buffer.from(await png.arrayBuffer()))
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();

  return new Response(new Uint8Array(jpeg), {
    headers: { "Content-Type": "image/jpeg" },
  });
}
