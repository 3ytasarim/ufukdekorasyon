"use server";

import { and, eq, ne, sql } from "drizzle-orm";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db, schema } from "@/db";
import { services } from "@/content/services";
import { audit, requireUser } from "@/lib/auth/session";
import { parseList, sanitizeBody } from "@/lib/blog/html";
import { slugify } from "@/lib/slug";
import { BLOG_TAG } from "@/server/blog";

export type PostFormState = { ok?: boolean; message?: string; errors?: Record<string, string>; savedAt?: number };

const { blogPosts: p, blogCategories: c } = schema;
const SERVICE_SLUGS = new Set(services.map((s) => s.slug));

const optText = (max: number) => z.string().trim().max(max, `En fazla ${max} karakter.`);
const postInput = z.object({
  title: z.string().trim().min(3, "Başlık en az 3 karakter olmalı.").max(160, "Başlık en fazla 160 karakter."),
  slug: optText(120),
  excerpt: optText(400),
  bodyHtml: z.string().max(400_000, "İçerik çok uzun."),
  categoryId: z.union([z.literal(""), z.string().uuid()]),
  coverMediaId: z.union([z.literal(""), z.string().uuid()]),
  coverAlt: optText(200),
  authorName: optText(80),
  tags: z.string().max(1000),
  keywords: z.string().max(1000),
  focusKeyword: optText(80),
  seoTitle: optText(70),
  seoDescription: optText(170),
  canonicalUrl: z.union([
    z.literal(""),
    z.string().trim().max(300).refine((v) => v.startsWith("/") || /^https?:\/\/[^\s]+$/i.test(v), "Canonical, / ile başlayan bir yol veya https:// ile başlayan tam adres olmalı."),
  ]),
  noindex: z.boolean(),
  status: z.enum(["draft", "published", "archived"]),
  publishedAt: z.string().max(40),
});

function revalidateBlog(slugs: string[]) {
  updateTag(BLOG_TAG);
  revalidatePath("/blog");
  revalidatePath("/");
  revalidatePath("/sitemap.xml");
  for (const s of slugs) revalidatePath(`/blog/${s}`);
}

/** Yeni yazı oluşturur veya var olanı günceller (id formda varsa). */
export async function savePost(_prev: PostFormState, form: FormData): Promise<PostFormState> {
  const user = await requireUser(["admin", "editor"]);
  const id = String(form.get("id") ?? "");
  const raw = {
    title: String(form.get("title") ?? ""),
    slug: String(form.get("slug") ?? ""),
    excerpt: String(form.get("excerpt") ?? ""),
    bodyHtml: String(form.get("bodyHtml") ?? ""),
    categoryId: String(form.get("categoryId") ?? ""),
    coverMediaId: String(form.get("coverMediaId") ?? ""),
    coverAlt: String(form.get("coverAlt") ?? ""),
    authorName: String(form.get("authorName") ?? ""),
    tags: String(form.get("tags") ?? ""),
    keywords: String(form.get("keywords") ?? ""),
    focusKeyword: String(form.get("focusKeyword") ?? ""),
    seoTitle: String(form.get("seoTitle") ?? ""),
    seoDescription: String(form.get("seoDescription") ?? ""),
    canonicalUrl: String(form.get("canonicalUrl") ?? ""),
    noindex: form.get("noindex") === "on",
    status: String(form.get("status") ?? "draft"),
    publishedAt: String(form.get("publishedAt") ?? ""),
  };
  const parsed = postInput.safeParse(raw);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const i of parsed.error.issues) errors[String(i.path[0])] ??= i.message;
    return { ok: false, message: "Lütfen işaretli alanları düzeltin.", errors };
  }
  const d = parsed.data;
  const slug = slugify(d.slug || d.title).slice(0, 100);
  if (!slug) return { ok: false, message: "Geçerli bir adres (slug) üretilemedi.", errors: { slug: "Geçerli bir adres girin." } };

  const clash = await db.select({ id: p.id }).from(p).where(id ? and(eq(p.slug, slug), ne(p.id, id)) : eq(p.slug, slug)).limit(1);
  if (clash.length) return { ok: false, message: "Bu adres başka bir yazıda kullanılıyor.", errors: { slug: "Bu adres zaten kullanılıyor." } };

  const body = sanitizeBody(d.bodyHtml);
  if (d.status === "published") {
    const errs: Record<string, string> = {};
    if (body.words < 50) errs.bodyHtml = "Yayınlamak için içerik en az 50 kelime olmalı.";
    if (!d.excerpt) errs.excerpt = "Yayınlamak için kısa özet girin (liste ve arama sonuçlarında görünür).";
    if (Object.keys(errs).length) return { ok: false, message: "Yazı yayına hazır değil.", errors: errs };
  }

  let publishedAt: Date | null = null;
  if (d.publishedAt) {
    // datetime-local değeri İstanbul saatidir (UTC+3, yaz saati yok)
    const t = new Date(`${d.publishedAt}:00+03:00`);
    if (Number.isNaN(t.getTime())) return { ok: false, errors: { publishedAt: "Geçerli bir tarih girin." }, message: "Lütfen işaretli alanları düzeltin." };
    publishedAt = t;
  }
  if (d.status === "published" && !publishedAt) publishedAt = new Date();

  const relatedServices = form.getAll("relatedServices").map(String).filter((s) => SERVICE_SLUGS.has(s)).slice(0, 6);
  const values = {
    slug,
    title: d.title,
    excerpt: d.excerpt,
    bodyHtml: body.html,
    readingMinutes: body.readingMinutes,
    categoryId: d.categoryId || null,
    coverMediaId: d.coverMediaId || null,
    coverAlt: d.coverAlt || null,
    authorName: d.authorName || null,
    tags: parseList(d.tags, 15),
    keywords: parseList(d.keywords, 20),
    focusKeyword: d.focusKeyword || null,
    seoTitle: d.seoTitle || null,
    seoDescription: d.seoDescription || null,
    canonicalUrl: d.canonicalUrl || null,
    noindex: d.noindex,
    relatedServices,
    status: d.status,
    publishedAt,
    updatedAt: new Date(),
  };

  let postId = id;
  let oldSlug: string | undefined;
  if (id) {
    const prev = await db.select({ slug: p.slug }).from(p).where(eq(p.id, id)).limit(1);
    if (!prev[0]) return { ok: false, message: "Yazı bulunamadı (silinmiş olabilir)." };
    oldSlug = prev[0].slug;
    await db.update(p).set(values).where(eq(p.id, id));
    await audit(user.id, "update", "blog_post", id, { slug, status: d.status });
  } else {
    const [row] = await db.insert(p).values({ ...values, createdBy: user.id }).returning({ id: p.id });
    postId = row!.id;
    await audit(user.id, "create", "blog_post", postId, { slug, status: d.status });
  }
  revalidateBlog([slug, ...(oldSlug && oldSlug !== slug ? [oldSlug] : [])]);
  if (!id) redirect(`/admin/blog/${postId}?kaydedildi=1`);
  return { ok: true, message: d.status === "published" ? "Kaydedildi ve yayında." : "Kaydedildi.", savedAt: Date.now() };
}

export async function deletePost(form: FormData) {
  const user = await requireUser(["admin", "editor"]);
  const id = String(form.get("id") ?? "");
  if (!z.string().uuid().safeParse(id).success) return;
  const [row] = await db.delete(p).where(eq(p.id, id)).returning({ slug: p.slug });
  if (row) {
    await audit(user.id, "delete", "blog_post", id, { slug: row.slug });
    revalidateBlog([row.slug]);
  }
  redirect("/admin/blog?silindi=1");
}

/* ───────── Kategoriler ───────── */
export type CategoryState = { ok?: boolean; message?: string };

const catInput = z.object({
  title: z.string().trim().min(2, "Kategori adı en az 2 karakter.").max(60),
  slug: z.string().trim().max(60),
  description: z.string().trim().max(300),
  sortOrder: z.coerce.number().int().min(0).max(999),
});

export async function saveCategory(_prev: CategoryState, form: FormData): Promise<CategoryState> {
  const user = await requireUser(["admin", "editor"]);
  const id = String(form.get("id") ?? "");
  const parsed = catInput.safeParse({
    title: form.get("title") ?? "",
    slug: form.get("slug") ?? "",
    description: form.get("description") ?? "",
    sortOrder: form.get("sortOrder") || 0,
  });
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Geçersiz değer." };
  const slug = slugify(parsed.data.slug || parsed.data.title);
  const clash = await db.select({ id: c.id }).from(c).where(id ? and(eq(c.slug, slug), ne(c.id, id)) : eq(c.slug, slug)).limit(1);
  if (clash.length) return { ok: false, message: "Bu adreste bir kategori zaten var." };
  const values = { title: parsed.data.title, slug, description: parsed.data.description || null, sortOrder: parsed.data.sortOrder };
  if (id) await db.update(c).set(values).where(eq(c.id, id));
  else await db.insert(c).values(values);
  await audit(user.id, id ? "update" : "create", "blog_category", id || undefined, { slug });
  revalidateBlog([]);
  revalidatePath("/admin/blog/kategoriler");
  return { ok: true, message: id ? "Kategori güncellendi." : "Kategori eklendi." };
}

export async function deleteCategory(form: FormData) {
  const user = await requireUser(["admin", "editor"]);
  const id = String(form.get("id") ?? "");
  if (!z.string().uuid().safeParse(id).success) return;
  await db.delete(c).where(eq(c.id, id));
  await audit(user.id, "delete", "blog_category", id);
  revalidateBlog([]);
  revalidatePath("/admin/blog/kategoriler");
}

/** Medya: yazılarda kullanılmayan görseli siler (dosya diskte kalır; yalnız kayıt). */
export async function deleteMedia(form: FormData) {
  const user = await requireUser(["admin", "editor"]);
  const id = String(form.get("id") ?? "");
  if (!z.string().uuid().safeParse(id).success) return;
  const [asset] = await db.select({ src: schema.mediaAssets.src }).from(schema.mediaAssets).where(eq(schema.mediaAssets.id, id)).limit(1);
  if (!asset) return;
  const used = await db.select({ n: sql<number>`count(*)::int` }).from(p).where(sql`${p.coverMediaId} = ${id} or ${p.bodyHtml} like ${"%" + asset.src + "%"}`);
  if ((used[0]?.n ?? 0) > 0) redirect("/admin/medya?kullanimda=1");
  const { unlink } = await import("node:fs/promises");
  const path = await import("node:path");
  const { uploadRoot } = await import("@/lib/media/storage");
  await db.delete(schema.mediaAssets).where(eq(schema.mediaAssets.id, id));
  await unlink(path.join(/*turbopackIgnore: true*/ uploadRoot(), asset.src.replace(/^\/uploads\//, ""))).catch(() => {});
  await audit(user.id, "delete", "media", id, { src: asset.src });
  revalidatePath("/admin/medya");
}
