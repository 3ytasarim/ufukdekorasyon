// Logo üretimi: beyaz zeminli kaynak JPEG → şeffaf PNG (koyu + açık sürüm) + ikonlar.
// Kullanım: node scripts/make-logo.mjs <kaynak.jpg>
import sharp from "sharp";
const src = process.argv[2];
const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const dark = Buffer.alloc(W * H * 4);
const light = Buffer.alloc(W * H * 4);
for (let i = 0; i < W * H; i++) {
  const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
  // Beyazı alfa'ya çevir ("unscreen"): en açık kanal değil, en koyu kanal beyazdan uzaklığı verir
  let a = 255 - Math.min(r, g, b);
  if (a < 14) a = 0; // JPEG gürültüsü
  const un = (c) => (a ? Math.max(0, Math.min(255, Math.round(((c - (255 - a)) / a) * 255))) : 0);
  const R = un(r), G = un(g), B = un(b);
  dark.set([R, G, B, a], i * 4);
  // Açık sürüm: nötr (siyah/gri) pikselleri beyaza çevir, kırmızıyı koru
  const neutral = Math.max(R, G, B) - Math.min(R, G, B) < 70;
  light.set(neutral ? [255, 255, 255, a] : [R, G, B, a], i * 4);
}
const raw = { raw: { width: W, height: H, channels: 4 } };
const trimmed = await sharp(dark, raw).png().toBuffer();
const meta = await sharp(trimmed).trim({ threshold: 1 }).toBuffer({ resolveWithObject: true });
const { trimOffsetLeft: L, trimOffsetTop: T, width: tw, height: th } = meta.info;
const box = { left: -L, top: -T, width: tw, height: th };
const pad = 8;
for (const [buf, out] of [[dark, "public/images/brand/ufuk-logo.png"], [light, "public/images/brand/ufuk-logo-light.png"]]) {
  await sharp(buf, raw).extract(box).extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .resize({ width: 1400, withoutEnlargement: true }).png({ compressionLevel: 9, palette: true, quality: 95 }).toFile(out);
  console.log("ok", out);
}
// İkon: amblem (logonun sol bölümü)
const emblemW = Math.round(th * 1.04);
const emblem = await sharp(dark, raw).extract({ left: box.left, top: box.top, width: Math.min(emblemW, tw), height: th }).png().toBuffer();
const sq = Math.max(emblemW, th) + 40;
const icon = await sharp({ create: { width: sq, height: sq, channels: 4, background: "#ffffff" } })
  .composite([{ input: emblem, gravity: "center" }]).png().toBuffer();
await sharp(icon).resize(512, 512).png().toFile("public/images/brand/ufuk-icon.png");
await sharp(icon).resize(512, 512).png().toFile("src/app/icon.png");
await sharp(icon).resize(180, 180).png().toFile("src/app/apple-icon.png");
console.log("trim", box, "emblemW", emblemW);
