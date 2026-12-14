import "server-only";

import { and, arrayContains, desc, eq, lte, ne, sql } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import { db, schema } from "@/db";
import { slugify } from "@/lib/slug";

export const BLOG_TAG = "blog";

const { blogPosts: p, blogCategories: c, mediaAssets: m } = schema;

const listFields = {
  id: p.id,
  slug: p.slug,
  title: p.title,
  excerpt: p.excerpt,
  tags: p.tags,
  readingMinutes: p.readingMinutes,
  publishedAt: p.publishedAt,
  updatedAt: p.updatedAt,
  coverSrc: m.src,
  coverWidth: m.width,
  coverHeight: m.height,
  coverAlt: p.coverAlt,
  categorySlug: c.slug,
  categoryTitle: c.title,
};

export type BlogListItem = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  tags: string[];
  readingMinutes: number;
  publishedAt: Date | null;
  updatedAt: Date;
  coverSrc: string | null;
  coverWidth: number | null;
  coverHeight: number | null;
  coverAlt: string | null;
  categorySlug: string | null;
  categoryTitle: string | null;
};

/** Yayında = status published ve yayın tarihi geçmiş. */
const live = () => and(eq(p.status, "published"), lte(p.publishedAt, sql`now()`));

/** unstable_cache sonucu JSON'dan geçer; tarih alanlarını yeniden Date yapar. */
function revive<T extends { publishedAt?: Date | string | null; updatedAt?: Date | string }>(row: T): T {
  return {
    ...row,
    ...("publishedAt" in row ? { publishedAt: row.publishedAt ? new Date(row.publishedAt) : null } : {}),
    ...("updatedAt" in row && row.updatedAt ? { updatedAt: new Date(row.updatedAt) } : {}),
  };
}

async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch (e) {
    console.error("[blog] DB okunamadı:", (e as Error).message);
    return fallback;
  }
}

const listPublishedPostsCached = unstable_cache(
  async (opts: { limit?: number; categorySlug?: string; tag?: string } = {}): Promise<BlogListItem[]> =>
    safe(async () => {
      const where = [live()];
      if (opts.categorySlug) where.push(eq(c.slug, opts.categorySlug));
      if (opts.tag) where.push(arrayContains(p.tags, [opts.tag]));
      const q = db
        .select(listFields)
        .from(p)
        .leftJoin(m, eq(m.id, p.coverMediaId))
        .leftJoin(c, eq(c.id, p.categoryId))
        .where(and(...where))
        .orderBy(desc(p.publishedAt));
      return opts.limit ? q.limit(opts.limit) : q;
    }, []),
  ["blog-list"],
  { tags: [BLOG_TAG], revalidate: 300 },
);

const getPublishedPostCached = unstable_cache(
  async (slug: string) =>
    safe(async () => {
      const rows = await db
        .select({
          ...listFields,
          bodyHtml: p.bodyHtml,
          seoTitle: p.seoTitle,
          seoDescription: p.seoDescription,
          focusKeyword: p.focusKeyword,
          keywords: p.keywords,
          canonicalUrl: p.canonicalUrl,
          noindex: p.noindex,
          authorName: p.authorName,
          relatedServices: p.relatedServices,
          categoryId: p.categoryId,
        })
        .from(p)
        .leftJoin(m, eq(m.id, p.coverMediaId))
        .leftJoin(c, eq(c.id, p.categoryId))
        .where(and(eq(p.slug, slug), live()))
        .limit(1);
      return rows[0] ?? null;
    }, null),
  ["blog-post"],
  { tags: [BLOG_TAG], revalidate: 300 },
);

const listRelatedPostsCached = unstable_cache(
  async (postId: string, categoryId: string | null, limit = 3) =>
    safe(async () => {
      const rows = await db
        .select(listFields)
        .from(p)
        .leftJoin(m, eq(m.id, p.coverMediaId))
        .leftJoin(c, eq(c.id, p.categoryId))
        .where(and(live(), ne(p.id, postId)))
        .orderBy(categoryId ? sql`(${p.categoryId} = ${categoryId}) desc` : desc(p.publishedAt), desc(p.publishedAt))
        .limit(limit);
      return rows;
    }, [] as BlogListItem[]),
  ["blog-related"],
  { tags: [BLOG_TAG], revalidate: 300 },
);

export const listCategoriesWithCount = unstable_cache(
  async () =>
    safe(
      async () =>
        db
          .select({ slug: c.slug, title: c.title, description: c.description, count: sql<number>`count(${p.id})::int` })
          .from(c)
          .leftJoin(p, and(eq(p.categoryId, c.id), live()))
          .groupBy(c.id)
          .orderBy(c.sortOrder, c.title),
      [] as { slug: string; title: string; description: string | null; count: number }[],
    ),
  ["blog-categories"],
  { tags: [BLOG_TAG], revalidate: 300 },
);

/** Etiket bulutu: { name, slug, count } — slug, görünen addan türetilir. */
export const listTags = unstable_cache(
  async () =>
    safe(async () => {
      const rows = await db.execute<{ tag: string; n: number }>(
        sql`select unnest(${p.tags}) as tag, count(*)::int as n from ${p} where ${live()} group by 1 order by 2 desc, 1 asc`,
      );
      const map = new Map<string, { name: string; slug: string; count: number }>();
      for (const r of rows.rows) {
        const slug = slugify(r.tag);
        if (!slug) continue;
        const prev = map.get(slug);
        map.set(slug, { name: prev?.name ?? r.tag, slug, count: (prev?.count ?? 0) + Number(r.n) });
      }
      return [...map.values()];
    }, [] as { name: string; slug: string; count: number }[]),
  ["blog-tags"],
  { tags: [BLOG_TAG], revalidate: 300 },
);

/** Etiket slug'ından görünen adı ve yazıları bulur. */
export async function getTagPosts(tagSlug: string) {
  const tags = await listTags();
  const tag = tags.find((t) => t.slug === tagSlug);
  if (!tag) return null;
  const all = await listPublishedPosts();
  return { tag, posts: all.filter((x) => x.tags.some((t) => slugify(t) === tagSlug)) };
}

const listSitemapPostsCached = unstable_cache(
  async () =>
    safe(
      async () =>
        db
          .select({ slug: p.slug, updatedAt: p.updatedAt, canonicalUrl: p.canonicalUrl, noindex: p.noindex, tags: p.tags, coverSrc: m.src })
          .from(p)
          .leftJoin(m, eq(m.id, p.coverMediaId))
          .where(live()),
      [] as { slug: string; updatedAt: Date; canonicalUrl: string | null; noindex: boolean; tags: string[]; coverSrc: string | null }[],
    ),
  ["blog-sitemap-v2"],
  { tags: [BLOG_TAG], revalidate: 600 },
);

export async function listPublishedPosts(opts: { limit?: number; categorySlug?: string; tag?: string } = {}) {
  return (await listPublishedPostsCached(opts)).map(revive);
}
export async function getPublishedPost(slug: string) {
  const row = await getPublishedPostCached(slug);
  return row ? revive(row) : null;
}
export async function listRelatedPosts(postId: string, categoryId: string | null, limit = 3) {
  return (await listRelatedPostsCached(postId, categoryId, limit)).map(revive);
}
export async function listSitemapPosts() {
  return (await listSitemapPostsCached()).map(revive);
}
