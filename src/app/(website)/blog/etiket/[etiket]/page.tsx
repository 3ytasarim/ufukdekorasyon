import { notFound } from "next/navigation";
import { BlogIndex } from "@/components/blog/blog-index";
import { PageHero } from "@/components/shared/page-hero";
import { media } from "@/content/media";
import { buildMetadata } from "@/lib/seo/metadata";
import { getTagPosts, listCategoriesWithCount, listTags } from "@/server/blog";

export const revalidate = 300;

export async function generateMetadata({ params }: PageProps<"/blog/etiket/[etiket]">) {
  const slug = (await params).etiket;
  const res = await getTagPosts(slug);
  if (!res) return {};
  // Tek yazılı etiket sayfaları ince içeriktir → noindex, follow
  return buildMetadata({ title: [`#${res.tag.name} Etiketli Yazılar`, `#${res.tag.name}`], description: `“${res.tag.name}” etiketiyle yayınlanan tadilat ve dekorasyon yazıları.`, path: `/blog/etiket/${slug}`, noindex: res.posts.length < 2 });
}

export default async function TagPage({ params }: PageProps<"/blog/etiket/[etiket]">) {
  const slug = (await params).etiket;
  const [res, categories, tags] = await Promise.all([getTagPosts(slug), listCategoriesWithCount(), listTags()]);
  if (!res) notFound();
  return (
    <>
      <PageHero crumbs={[{ name: "Blog", path: "/blog" }, { name: `#${res.tag.name}`, path: `/blog/etiket/${slug}` }]} eyebrow="Etiket" title={`#${res.tag.name}`} lead={`Bu etiketle yayınlanan ${res.posts.length} yazı.`} image={media.planning} />
      <BlogIndex posts={res.posts} categories={categories} tags={tags} activeTag={slug} />
    </>
  );
}
