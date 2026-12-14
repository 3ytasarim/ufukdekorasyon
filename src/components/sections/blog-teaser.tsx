import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BlogCard } from "@/components/blog/blog-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { listPublishedPosts } from "@/server/blog";

/** Son yazılar — yayında yazı yoksa bölüm hiç gösterilmez. */
export async function BlogTeaser() {
  const posts = await listPublishedPosts({ limit: 3 });
  if (!posts.length) return null;
  return (
    <section className="container-page section-y" aria-label="Blog">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading eyebrow="Blog" title="Tadilat öncesi" accent="bilmeniz gerekenler." description="Model seçimi, malzeme farkları ve uygulama süreçleri hakkında sade, işe yarar rehberler." />
        <Link href="/blog" className="inline-flex min-h-11 shrink-0 items-center gap-1.5 font-semibold text-primary hover:underline">
          Tüm yazılar <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
      <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p, i) => (
          <BlogCard key={p.id} post={p} index={i} />
        ))}
      </div>
    </section>
  );
}
