import { NextResponse } from "next/server";
import { db, schema } from "@/db";
import { audit, getCurrentUser } from "@/lib/auth/session";
import { ALLOWED_IMAGE_TYPES, MAX_UPLOAD_BYTES, saveImage } from "@/lib/media/storage";
import { rateLimited } from "@/lib/security/rate-limit";

export const runtime = "nodejs";

/** Admin görsel yükleme: kapak ve editör içi görseller. multipart/form-data, alan adı "file". */
export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Oturum gerekli." }, { status: 401 });

  // CSRF: yalnız aynı kökenden gelen isteklere izin ver
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!origin || !host || new URL(origin).host !== host) return NextResponse.json({ error: "Geçersiz istek kaynağı." }, { status: 403 });

  if (rateLimited(`upload:${user.id}`, 60, 10 * 60_000)) return NextResponse.json({ error: "Çok fazla yükleme. Biraz sonra tekrar deneyin." }, { status: 429 });

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "Dosya okunamadı." }, { status: 400 });
  }
  const file = form.get("file");
  const alt = String(form.get("alt") ?? "").trim().slice(0, 200);
  if (!(file instanceof File) || file.size === 0) return NextResponse.json({ error: "Dosya seçilmedi." }, { status: 400 });
  if (!(ALLOWED_IMAGE_TYPES as readonly string[]).includes(file.type)) return NextResponse.json({ error: "Yalnız JPG, PNG, WebP, AVIF veya GIF yükleyebilirsiniz." }, { status: 415 });
  if (file.size > MAX_UPLOAD_BYTES) return NextResponse.json({ error: "Dosya en fazla 15 MB olabilir." }, { status: 413 });

  try {
    const saved = await saveImage(Buffer.from(await file.arrayBuffer()), file.name);
    const [row] = await db
      .insert(schema.mediaAssets)
      .values({ ...saved, alt, uploadedBy: user.id })
      .returning({ id: schema.mediaAssets.id, src: schema.mediaAssets.src, width: schema.mediaAssets.width, height: schema.mediaAssets.height, alt: schema.mediaAssets.alt });
    await audit(user.id, "upload", "media", row!.id, { fileName: saved.fileName, bytes: saved.sizeBytes });
    return NextResponse.json(row);
  } catch (e) {
    console.error("[upload]", (e as Error).message);
    return NextResponse.json({ error: "Görsel işlenemedi. Dosya bozuk veya desteklenmiyor olabilir." }, { status: 422 });
  }
}
