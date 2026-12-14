import { notFound } from "next/navigation";
import { BlogIndex } from "@/components/blog/blog-index";
import { PageHero } from "@/components/shared/page-hero";
import { media } from "@/content/media";
import { buildMetadata } from "@/lib/seo/metadata";
import { listCategoriesWithCount, listPublishedPosts, listTags } from "@/server/blog";

export const revalidate = 300;

export async function generateMetadata({ params }: PageProps<"/blog/kategori/[kategori]">) {
  const slug = (await params).kategori;
  const cat = (await listCategoriesWithCount()).find((c) => c.slug === slug);
  if (!cat) return {};
  return buildMetadata({ title: [`${cat.title} Yazıları`, cat.title], description: cat.description || `${cat.title} kategorisindeki tüm blog yazıları.`, path: `/blog/kategori/${slug}`, noindex: cat.count === 0 });
}

export default async function CategoryPage({ params }: PageProps<"/blog/kategori/[kategori]">) {
  const slug = (await params).kategori;
  const [categories, tags] = await Promise.all([listCategoriesWithCount(), listTags()]);
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) notFound();
  const posts = await listPublishedPosts({ categorySlug: slug });
  return (
    <>
      <PageHero crumbs={[{ name: "Blog", path: "/blog" }, { name: cat.title, path: `/blog/kategori/${slug}` }]} eyebrow="Kategori" title={cat.title} lead={cat.description ?? undefined} image={media.planning} />
      <BlogIndex posts={posts} categories={categories} tags={tags} activeCategory={slug} emptyText="Bu kategoride henüz yazı yok." />
    </>
  );
}
