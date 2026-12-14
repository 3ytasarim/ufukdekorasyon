// Hizmet görsellerinden "çizim" (karakalem/çizgi) versiyonları üretir → public/images/sketch/<ad>.webp
// Kullanım: node scripts/make-sketches.mjs <ad1> <ad2> ...
import { mkdirSync } from "node:fs";
import sharp from "sharp";

const OUT = "public/images/sketch";
mkdirSync(OUT, { recursive: true });
for (const name of process.argv.slice(2)) {
  const src = `public/images/stock/${name}.webp`;
  const base = sharp(src).resize({ width: 1200, withoutEnlargement: true }).greyscale();
  // Kenar algılama (Laplace) → ters çevir → kâğıt tonu ile çizim görünümü
  const edges = await base
    .clone()
    .blur(0.8)
    .convolve({ width: 3, height: 3, kernel: [-1, -1, -1, -1, 8, -1, -1, -1, -1], scale: 1, offset: 0 })
    .linear(3.2, 0)
    .negate()
    .toBuffer();
  const { width, height } = await sharp(edges).metadata();
  const paper = await sharp({ create: { width, height, channels: 3, background: "#f3efe8" } }).png().toBuffer();
  await sharp(paper)
    .composite([{ input: await sharp(edges).toColourspace("srgb").toBuffer(), blend: "multiply" }])
    .webp({ quality: 72 })
    .toFile(`${OUT}/${name}.webp`);
  console.log("ok", name, `${width}x${height}`);
}
