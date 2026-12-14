import "server-only";
import { asc, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { services } from "@/content/services";
import type { PostEditorValue } from "@/components/admin/post-editor";

export const toLocalInput = (d: Date | null) =>
  d ? new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).format(d).replace(" ", "T") : "";

export async function editorOptions() {
  const categories = await db.select({ id: schema.blogCategories.id, title: schema.blogCategories.title }).from(schema.blogCategories).orderBy(asc(schema.blogCategories.sortOrder), asc(schema.blogCategories.title));
  return { categories, services: services.map((s) => ({ slug: s.slug, title: s.title })) };
}

export async function loadPost(id: string): Promise<PostEditorValue | null> {
  const p = schema.blogPosts;
  const rows = await db
    .select({ post: p, coverSrc: schema.mediaAssets.src })
    .from(p)
    .leftJoin(schema.mediaAssets, eq(schema.mediaAssets.id, p.coverMediaId))
    .where(eq(p.id, id))
    .limit(1);
  const r = rows[0];
  if (!r) return null;
  const x = r.post;
  return {
    id: x.id,
    title: x.title,
    slug: x.slug,
    excerpt: x.excerpt,
    bodyHtml: x.bodyHtml,
    categoryId: x.categoryId ?? "",
    cover: x.coverMediaId && r.coverSrc ? { id: x.coverMediaId, src: r.coverSrc } : null,
    coverAlt: x.coverAlt ?? "",
    authorName: x.authorName ?? "",
    tags: x.tags,
    keywords: x.keywords,
    focusKeyword: x.focusKeyword ?? "",
    seoTitle: x.seoTitle ?? "",
    seoDescription: x.seoDescription ?? "",
    canonicalUrl: x.canonicalUrl ?? "",
    noindex: x.noindex,
    relatedServices: x.relatedServices,
    status: x.status,
    publishedAt: toLocalInput(x.publishedAt),
  };
}
