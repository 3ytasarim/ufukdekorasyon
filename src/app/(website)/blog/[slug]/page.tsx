import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CalendarDays, Clock3, Hash, RefreshCw } from "lucide-react";
import { BlogCard, formatDate } from "@/components/blog/blog-card";
import { Breadcrumbs } from "@/components/shared/page-hero";
import { CtaBand } from "@/components/shared/cta-band";
import { JsonLd } from "@/components/shared/json-ld";
import { ServiceCard } from "@/components/shared/service-card";
import { services } from "@/content/services";
import { extractFaq, extractToc } from "@/lib/blog/html";
import { slugify } from "@/lib/slug";
import { buildMetadata } from "@/lib/seo/metadata";
import { articleJsonLd, faqJsonLd } from "@/lib/seo/jsonld";
import { getPublishedPost, listRelatedPosts, listTags } from "@/server/blog";

export const revalidate = 300;

/** Odak kelime + anahtar kelimeler, büyük/küçük harf duyarsız tekrarsız. */
function postKeywords(post: { focusKeyword: string | null; keywords: string[] }) {
  const seen = new Set<string>();
  return [post.focusKeyword, ...post.keywords].filter((k): k is string => {
    const key = k?.trim().toLocaleLowerCase("tr");
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const post = await getPublishedPost((await params).slug);
  if (!post) return {};
  return buildMetadata({
    title: post.seoTitle?.trim() ? [post.seoTitle.trim()] : [post.title],
    absoluteTitle: Boolean(post.seoTitle?.trim()),
    description: post.seoDescription?.trim() || post.excerpt,
    path: `/blog/${post.slug}`,
    canonical: post.canonicalUrl,
    type: "article",
    image: post.coverSrc ? { src: post.coverSrc, alt: post.coverAlt || post.title, width: post.coverWidth ?? undefined, height: post.coverHeight ?? undefined } : undefined,
    publishedTime: post.publishedAt?.toISOString(),
    modifiedTime: post.updatedAt.toISOString(),
    keywords: postKeywords(post),
    tags: post.tags,
    noindex: post.noindex,
  });
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = await getPublishedPost((await params).slug);
  if (!post) notFound();
  const toc = extractToc(post.bodyHtml);
  const faq = extractFaq(post.bodyHtml);
  const related = await listRelatedPosts(post.id, post.categoryId, 3);
  // Tek yazılı etiket sayfaları noindex: bağlantı verilmez, düz etiket olarak görünür
  const linkedTags = new Set((await listTags()).filter((t) => t.count >= 2).map((t) => t.slug));
  const relSvc = post.relatedServices.map((s) => services.find((x) => x.slug === s)).filter((x) => !!x);
  const path = `/blog/${post.slug}`;
  const updated = post.publishedAt && post.updatedAt.getTime() - post.publishedAt.getTime() > 86_400_000;

  return (
    <>
      <JsonLd
        data={articleJsonLd({
          title: post.title,
          description: post.seoDescription || post.excerpt,
          path,
          image: post.coverSrc,
          publishedAt: post.publishedAt,
          updatedAt: post.updatedAt,
          authorName: post.authorName,
          keywords: postKeywords(post),
          section: post.categoryTitle,
          imageAlt: post.coverAlt,
          wordCount: post.bodyHtml.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length,
          about: post.relatedServices.map((slug) => services.find((sv) => sv.slug === slug)?.title).filter((t): t is string => !!t),
        })}
      />
      {faq.length > 0 && <JsonLd data={faqJsonLd(faq)} />}
      <article>
        <header className="container-page pt-8">
          <Breadcrumbs items={[{ name: "Blog", path: "/blog" }, ...(post.categorySlug ? [{ name: post.categoryTitle!, path: `/blog/kategori/${post.categorySlug}` }] : []), { name: post.title, path }]} />
          <div className="mx-auto mt-10 max-w-4xl text-center">
            {post.categoryTitle && (
              <Link href={`/blog/kategori/${post.categorySlug}`} className="inline-flex min-h-9 items-center rounded-full bg-primary-soft px-4 text-sm font-semibold text-primary">{post.categoryTitle}</Link>
            )}
            <h1 className="mt-5 text-page font-extrabold">{post.title}</h1>
            {post.excerpt && <p className="mx-auto mt-6 max-w-2xl text-lead text-muted">{post.excerpt}</p>}
            <p className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted">
              {post.authorName && <span className="font-medium text-foreground">{post.authorName}</span>}
              <span className="inline-flex items-center gap-1.5"><CalendarDays aria-hidden="true" className="size-4" /><time dateTime={post.publishedAt?.toISOString()}>{formatDate(post.publishedAt)}</time></span>
              {updated && <span className="inline-flex items-center gap-1.5"><RefreshCw aria-hidden="true" className="size-4" />Güncellendi: <time dateTime={post.updatedAt.toISOString()}>{formatDate(post.updatedAt)}</time></span>}
              <span className="inline-flex items-center gap-1.5"><Clock3 aria-hidden="true" className="size-4" />{post.readingMinutes} dk okuma</span>
            </p>
          </div>
          {post.coverSrc && (
            <div className="relative mx-auto mt-12 aspect-[16/8] max-w-6xl overflow-hidden rounded-[var(--radius-panel)] bg-stone">
              <Image src={post.coverSrc} alt={post.coverAlt || post.title} fill priority sizes="(min-width:1280px) 1152px, 100vw" className="object-cover" />
            </div>
          )}
        </header>

        <div className="container-page grid gap-12 py-16 lg:grid-cols-[240px_minmax(0,1fr)_240px] lg:py-20">
          <aside className="hidden lg:block">
            {toc.length > 1 && (
              <nav aria-label="İçindekiler" className="sticky top-[calc(var(--header-h)+1.5rem)]">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">İçindekiler</p>
                <ol className="space-y-1 border-l border-border">
                  {toc.map((t) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`} className={`-ml-px block border-l-2 border-transparent py-1.5 text-sm leading-snug text-muted hover:border-primary hover:text-foreground ${t.level === 3 ? "pl-7" : "pl-4"}`}>{t.text}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
          </aside>
          <div className="min-w-0">
            <div className="prose-ufuk mx-auto max-w-[72ch]" dangerouslySetInnerHTML={{ __html: post.bodyHtml }} />
            {post.tags.length > 0 && (
              <ul aria-label="Etiketler" className="mx-auto mt-14 flex max-w-[72ch] flex-wrap gap-2 border-t border-border pt-8">
                {post.tags.map((t) => (
                  <li key={t}>
                    {linkedTags.has(slugify(t)) ? (
                      <Link href={`/blog/etiket/${slugify(t)}`} rel="tag" className="inline-flex min-h-10 items-center gap-1 rounded-full border border-border bg-surface px-3.5 text-sm hover:border-primary hover:text-primary"><Hash aria-hidden="true" className="size-3.5 opacity-60" />{t}</Link>
                    ) : (
                      <span className="inline-flex min-h-10 items-center gap-1 rounded-full border border-border px-3.5 text-sm text-muted"><Hash aria-hidden="true" className="size-3.5 opacity-60" />{t}</span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <aside className="hidden lg:block">
            <div className="on-dark sticky top-[calc(var(--header-h)+1.5rem)] rounded-[var(--radius-card)] bg-ink p-5 text-white">
              <p className="font-display text-lg font-bold">Ücretsiz keşif</p>
              <p className="mt-1.5 text-sm text-white/65">Yazıdaki uygulamayı evinizde planlayalım.</p>
              <Link href="/teklif-al" className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full bg-primary text-sm font-semibold">Teklif al <ArrowUpRight aria-hidden="true" className="size-4" /></Link>
            </div>
          </aside>
        </div>
      </article>

      {relSvc.length > 0 && (
        <section className="section-y bg-cream" aria-label="İlgili hizmetler">
          <div className="container-page">
            <h2 className="text-h2 font-extrabold">İlgili <span className="text-accent">hizmetler</span></h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{relSvc.map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}</div>
          </div>
        </section>
      )}
      {related.length > 0 && (
        <section className="container-page section-y" aria-label="Diğer yazılar">
          <h2 className="text-h2 font-extrabold">Diğer <span className="text-accent">yazılar</span></h2>
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{related.map((p, i) => <BlogCard key={p.id} post={p} index={i} />)}</div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
