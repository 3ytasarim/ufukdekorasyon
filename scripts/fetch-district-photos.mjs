// İlçe fotoğrafları — Wikimedia Commons (CC BY / CC BY-SA / CC0). Atıf bilgisi src/content/district-photos.ts'e yazılır.
// Kullanım: node scripts/fetch-district-photos.mjs  (aday listesi .tmp/commons.json — scripts dışı araştırma çıktısı)
import fs from "node:fs";
import sharp from "sharp";

const j = JSON.parse(fs.readFileSync(".tmp/commons.json", "utf8"));
const pick = { adalar: 3, atasehir: 8, beykoz: 5, cekmekoy: 2, kadikoy: 1, kartal: 0, maltepe: 0, pendik: 2, sancaktepe: 2, sultanbeyli: 1, sile: 1, tuzla: 1, umraniye: 7, uskudar: 6 };
const OUT = "public/images/districts";
fs.mkdirSync(OUT, { recursive: true });
const credits = {};
for (const [slug, n] of Object.entries(pick)) {
  const c = j[slug][n];
  const url = c.thumb.replace(/\/\d+px-/, "/1280px-");
  let buf;
  for (let t = 0; t < 5 && !buf; t++) {
    const r = await fetch(url, { headers: { "User-Agent": "UfukSiteImageResearch/1.0" } });
    if (r.ok) buf = Buffer.from(await r.arrayBuffer());
    else await new Promise((s) => setTimeout(s, 6000 * (t + 1)));
  }
  if (!buf) { console.log("ATLANDI", slug); continue; }
  const info = await sharp(buf).rotate().resize({ width: 1280, withoutEnlargement: true }).webp({ quality: 78 }).toFile(`${OUT}/${slug}.webp`);
  credits[slug] = {
    width: info.width, height: info.height,
    title: c.title.replace(/^File:/, "").replace(/\.[a-z]+$/i, ""),
    author: c.artist.replace(/\s+/g, " ").slice(0, 80),
    license: c.license,
    source: c.page,
  };
  console.log("ok", slug, info.width + "x" + info.height, c.license);
  await new Promise((s) => setTimeout(s, 1500));
}
const ts = `/** İlçe fotoğrafları — Wikimedia Commons, özgür lisanslı. scripts/fetch-district-photos.mjs ile üretildi. Atıf zorunludur. */
export interface DistrictPhoto { width: number; height: number; title: string; author: string; license: string; source: string }
export const districtPhotos: Record<string, DistrictPhoto> = ${JSON.stringify(credits, null, 2)};
`;
fs.writeFileSync("src/content/district-photos.ts", ts);
