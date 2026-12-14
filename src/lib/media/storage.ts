import "server-only";
import { randomBytes } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { slugify } from "@/lib/slug";

/** Yüklenen dosyaların kökü (build dışı; /uploads/... route handler'ı bu klasörden sunar). */
export function uploadRoot() {
  return path.resolve(/*turbopackIgnore: true*/ process.cwd(), process.env.UPLOAD_DIR || "./storage/uploads");
}

export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"] as const;
export const MAX_UPLOAD_BYTES = 15 * 1024 * 1024;
const MAX_WIDTH = 2400;

/**
 * Görseli doğrular, EXIF yönünü uygular, en fazla 2400px genişliğe küçültür ve WebP'ye çevirir.
 * Meta veriler (konum vb.) atılır. Dönen `src` herkese açık yoldur.
 */
export async function saveImage(input: Buffer, originalName: string) {
  const img = sharp(input, { failOn: "error", limitInputPixels: 80_000_000 }).rotate();
  const meta = await img.metadata();
  if (!meta.width || !meta.height) throw new Error("Görsel okunamadı.");
  const { data, info } = await img
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: 82, effort: 5 })
    .toBuffer({ resolveWithObject: true });

  const now = new Date();
  const dir = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, "0")}`;
  const base = slugify(originalName.replace(/\.[a-z0-9]+$/i, "")).slice(0, 60) || "gorsel";
  const fileName = `${base}-${randomBytes(3).toString("hex")}.webp`;
  const absDir = path.join(uploadRoot(), dir);
  await mkdir(absDir, { recursive: true });
  await writeFile(path.join(absDir, fileName), data);
  return { src: `/uploads/${dir}/${fileName}`, fileName, mime: "image/webp", width: info.width, height: info.height, sizeBytes: info.size };
}
