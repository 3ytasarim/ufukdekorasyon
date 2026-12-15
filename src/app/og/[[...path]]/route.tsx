/* eslint-disable @next/next/no-img-element -- satori (next/og) yalnızca <img> kabul eder */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { uploadRoot } from "@/lib/media/storage";
import { ogContentFor } from "@/lib/seo/og-content";
import { getSiteSettings } from "@/server/settings";
import { phoneLink } from "@/lib/contact";
import { SITE_URL } from "@/lib/site";

/**
 * Sayfa başına Open Graph görseli: /og/<sayfa yolu> → 1200×630 JPEG.
 * Sayfanın kendi fotoğrafı + başlık + logo + telefon. WhatsApp/Facebook/X önizlemeleri bunu kullanır.
 */
const W = 1200;
const H = 630;
const cwd = /*turbopackIgnore: true*/ process.cwd();
const asset = (...p: string[]) => path.join(cwd, ...p);

let fontsP: Promise<{ name: string; data: Buffer; weight: 500 | 700 | 800; style: "normal" }[]> | null = null;
function fonts() {
  fontsP ??= Promise.all(
    (
      [
        ["Jakarta", "plus-jakarta-sans-latin-800.woff", 800],
        ["Jakarta", "plus-jakarta-sans-latin-ext-800.woff", 800],
        ["Jakarta", "plus-jakarta-sans-latin-700.woff", 700],
        ["Jakarta", "plus-jakarta-sans-latin-ext-700.woff", 700],
        ["Inter", "inter-latin-500.woff", 500],
        ["Inter", "inter-latin-ext-500.woff", 500],
      ] as const
    ).map(async ([name, file, weight]) => ({ name, data: await readFile(asset("src", "assets", "og", file)), weight, style: "normal" as const })),
  );
  return fontsP;
}

async function dataUri(buf: Buffer, w: number, h: number, fit: "cover" | "contain" = "cover") {
  const out = await sharp(buf).resize(w, h, { fit, background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  return `data:image/png;base64,${out.toString("base64")}`;
}

async function photo(src: string) {
  const clean = src.split("?")[0]!;
  const file = clean.startsWith("/uploads/") ? path.join(uploadRoot(), ...clean.slice("/uploads/".length).split("/")) : asset("public", ...clean.split("/").filter(Boolean));
  try {
    const buf = await sharp(await readFile(file)).resize(W, H, { fit: "cover" }).jpeg({ quality: 82 }).toBuffer();
    return `data:image/jpeg;base64,${buf.toString("base64")}`;
  } catch {
    return null;
  }
}

export async function GET(_req: Request, ctx: { params: Promise<{ path?: string[] }> }) {
  const parts = ((await ctx.params).path ?? []).filter((p) => p && !p.includes(".."));
  const [c, settings, fontList, logoBuf] = await Promise.all([ogContentFor(parts), getSiteSettings(), fonts(), readFile(asset("public", "images", "brand", "ufuk-logo-light.png"))]);
  const bg = await photo(c.image);
  const logo = await dataUri(logoBuf, 300, 98, "contain");
  const phone = phoneLink(settings)?.label;
  const host = SITE_URL.replace(/^https?:\/\//, "");
  const titleSize = c.title.length > 60 ? 52 : c.title.length > 40 ? 60 : 68;

  const img = new ImageResponse(
    (
      <div style={{ width: W, height: H, display: "flex", position: "relative", background: "#111", fontFamily: "Inter" }}>
        {bg && <img src={bg} width={W} height={H} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, objectFit: "cover" }} alt="" />}
        <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, display: "flex", backgroundImage: "linear-gradient(90deg, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.86) 45%, rgba(10,10,10,0.2) 100%)" }} />
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 12, background: "#d90f0f", display: "flex" }} />
        <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "56px 64px 52px 76px" }}>
          <img src={logo} width={300} height={98} style={{ objectFit: "contain", objectPosition: "left" }} alt="" />
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 760 }}>
            <div style={{ display: "flex", alignItems: "center", color: "#ff8a80", fontSize: 24, fontWeight: 500, letterSpacing: 2, textTransform: "uppercase" }}>
              <div style={{ width: 36, height: 4, background: "#ff3b30", marginRight: 16, display: "flex" }} />
              {c.eyebrow}
            </div>
            <div style={{ display: "flex", marginTop: 18, color: "#fff", fontFamily: "Jakarta", fontWeight: 800, fontSize: titleSize, lineHeight: 1.06, letterSpacing: -1.5 }}>{c.title}</div>
            <div style={{ display: "flex", marginTop: 20, color: "rgba(255,255,255,0.78)", fontSize: 26, lineHeight: 1.35, maxHeight: 72, overflow: "hidden" }}>{c.subtitle}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 24 }}>
            {phone && (
              <div style={{ display: "flex", alignItems: "center", background: "#d90f0f", color: "#fff", padding: "12px 26px", borderRadius: 999, fontFamily: "Jakarta", fontWeight: 700 }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 12 }}>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                {phone}
              </div>
            )}
            <div style={{ display: "flex", color: "rgba(255,255,255,0.75)", fontWeight: 500 }}>{host}</div>
          </div>
        </div>
      </div>
    ),
    { width: W, height: H, fonts: fontList },
  );

  const jpeg = await sharp(Buffer.from(await img.arrayBuffer())).jpeg({ quality: 80, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpeg), {
    headers: {
      "Content-Type": "image/jpeg",
      "Content-Length": String(jpeg.length),
      "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
    },
  });
}
