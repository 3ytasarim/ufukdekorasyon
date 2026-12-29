import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { districts } from "@/content/regions";
import { media, mediaByKey } from "@/content/media";
import { allNeighbourhoodParams } from "@/lib/regions/data";
import { CONTENT_UPDATED_AT, REGIONS_UPDATED_AT } from "@/lib/seo/metadata";
import { absoluteUrl } from "@/lib/site";
import { slugify } from "@/lib/slug";
import { listCategoriesWithCount, listSitemapPosts, listTags } from "@/server/blog";

export const revalidate = 600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const updated = new Date(CONTENT_UPDATED_AT);
  const page = (path: string, priority: number, images?: string[]): MetadataRoute.Sitemap[number] => ({
    url: absoluteUrl(path),
    lastModified: path.startsWith("/hizmet-bolgeleri/") ? new Date(REGIONS_UPDATED_AT) : updated,
    priority,
    ...(images?.length ? { images: images.map((i) => absoluteUrl(i)) } : {}),
  });

  const [posts, categories, tags] = await Promise.all([listSitemapPosts(), listCategoriesWithCount(), listTags()]);
  // Canonical'ı başka adrese giden veya noindex yazılar site haritasına girmez
  const indexable = posts.filter((p) => !p.noindex && (!p.canonicalUrl || p.canonicalUrl === `/blog/${p.slug}` || p.canonicalUrl === absoluteUrl(`/blog/${p.slug}`)));
  const tagCounts = new Map<string, number>();
  for (const p of indexable) for (const t of p.tags) tagCounts.set(slugify(t), (tagCounts.get(slugify(t)) ?? 0) + 1);

  return [
    page("/", 1, [media.renderCove.src, media.renderLinear.src, media.renderNiche.src, media.renderTvWall.src]),
    page("/hizmetler", 0.9),
    ...services.map((s) => page(`/hizmetler/${s.slug}`, 0.9, [mediaByKey(s.imageKey).src])),
    page("/hizmet-bolgeleri", 0.8),
    ...districts.map((d) => page(`/hizmet-bolgeleri/${d.slug}`, 0.9)),
    ...allNeighbourhoodParams().map(({ ilce, mahalle }) => page(`/hizmet-bolgeleri/${ilce}/${mahalle}`, 0.5)),
    page("/hakkimizda", 0.6),
    page("/iletisim", 0.6),
    page("/sik-sorulan-sorular", 0.6),
    page("/teklif-al", 0.7),
    page("/blog", 0.7),
    ...indexable.map((p) => ({
      url: absoluteUrl(`/blog/${p.slug}`),
      lastModified: p.updatedAt,
      priority: 0.7,
      ...(p.coverSrc ? { images: [absoluteUrl(p.coverSrc)] } : {}),
    })),
    ...categories.filter((c) => c.count > 0).map((c) => page(`/blog/kategori/${c.slug}`, 0.4)),
    // Tek yazılı etiket sayfaları noindex olduğundan eklenmez
    ...tags.filter((t) => (tagCounts.get(t.slug) ?? 0) >= 2).map((t) => page(`/blog/etiket/${t.slug}`, 0.3)),
  ];
}
