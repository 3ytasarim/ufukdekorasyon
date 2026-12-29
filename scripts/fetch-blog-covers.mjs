// Blog kapakları — Unsplash License (ticari kullanım serbest, atıf zorunlu değil). Kullanım: node scripts/fetch-blog-covers.mjs
import { existsSync, mkdirSync } from "node:fs";
import sharp from "sharp";
const OUT = "public/images/blog";
mkdirSync(OUT, { recursive: true });
const COVERS = {
  "tuzla-ev-tadilati-dekorasyon-rehberi": "1665249934445-1de680641f50",
  "alcipan-m2-fiyati-nasil-hesaplanir": "1758574697284-8e84046a45ae",
  "anadolu-yakasi-alcipan-ustasi-secimi": "1482731215275-a1f151646268",
  "ev-tadilati-izin-gerekir-mi": "1721244654210-a505a99661e9",
  "sifir-daire-dekorasyonu": "1722650362309-2f2fdffbfbf1",
  "alcipan-levha-cesitleri": "1733431774078-692252a6605e",
};
for (const [name, id] of Object.entries(COVERS)) {
  const file = `${OUT}/${name}.webp`;
  if (existsSync(file)) continue;
  const res = await fetch(`https://images.unsplash.com/photo-${id}?w=1800&q=80&fm=jpg`);
  if (!res.ok) throw new Error(`${name}: ${res.status}`);
  const info = await sharp(Buffer.from(await res.arrayBuffer())).resize({ width: 1600, height: 1000, fit: "cover", withoutEnlargement: true }).webp({ quality: 78 }).toFile(file);
  console.log("ok", name, `${info.width}x${info.height}`, Math.round(info.size / 1024) + "KB");
}
