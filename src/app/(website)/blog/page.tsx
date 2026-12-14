import { BlogIndex } from "@/components/blog/blog-index";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBand } from "@/components/shared/cta-band";
import { media } from "@/content/media";
import { buildMetadata } from "@/lib/seo/metadata";
import { listCategoriesWithCount, listPublishedPosts, listTags } from "@/server/blog";

export const revalidate = 300;

export const metadata = buildMetadata({
  title: ["Blog: Alçıpan, Asma Tavan ve Tadilat Rehberi", "Blog"],
  description: "Asma tavan modelleri, alçıpan bölme duvar, gergi tavan, boya ve tadilat süreçleri hakkında pratik rehberler ve uygulama ipuçları.",
  path: "/blog",
});

export default async function BlogPage() {
  const [posts, categories, tags] = await Promise.all([listPublishedPosts(), listCategoriesWithCount(), listTags()]);
  return (
    <>
      <PageHero crumbs={[{ name: "Blog", path: "/blog" }]} eyebrow="Rehber ve ipuçları" title="Tadilat öncesi" accent="bilmeniz gerekenler." lead="Model seçimi, malzeme farkları, bütçe planlama ve uygulama süreçleri hakkında sade ve işe yarar yazılar." image={media.planning} />
      <BlogIndex posts={posts} categories={categories} tags={tags} />
      <CtaBand />
    </>
  );
}
