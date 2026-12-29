import Link from "next/link";
import { Hash } from "lucide-react";
import { BlogCard } from "@/components/blog/blog-card";
import { cn } from "@/lib/utils";
import type { BlogListItem } from "@/server/blog";

/** Blog listesi + kategori / etiket gezinmesi (liste, kategori ve etiket sayfalarında ortak). */
export function BlogIndex({
  posts,
  categories,
  tags,
  activeCategory,
  activeTag,
  emptyText = "Henüz yayınlanmış yazı yok. Çok yakında burada olacak.",
}: {
  posts: BlogListItem[];
  categories: { slug: string; title: string; count: number }[];
  tags: { name: string; slug: string; count: number }[];
  activeCategory?: string;
  activeTag?: string;
  emptyText?: string;
}) {
  const chip = (active: boolean) =>
    cn("inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-colors", active ? "border-foreground bg-foreground text-background" : "border-border bg-surface text-foreground/80 hover:border-foreground/40");
  return (
    <section className="container-page section-y" aria-label="Yazılar">
      {categories.some((c) => c.count > 0) && (
        <nav aria-label="Kategoriler" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
          <Link href="/blog" className={chip(!activeCategory && !activeTag)} aria-current={!activeCategory && !activeTag ? "page" : undefined}>Tümü</Link>
          {categories.filter((c) => c.count > 0).map((c) => (
            <Link key={c.slug} href={`/blog/kategori/${c.slug}`} className={chip(activeCategory === c.slug)} aria-current={activeCategory === c.slug ? "page" : undefined}>
              {c.title} <span className="text-xs opacity-60">{c.count}</span>
            </Link>
          ))}
        </nav>
      )}

      {posts.length ? (
        <div className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <BlogCard key={p.id} post={p} index={i} featured={i === 0 && !activeTag && !activeCategory && posts.length > 2} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-[var(--radius-panel)] border border-dashed border-border-strong bg-cream p-12 text-center">
          <p className="font-display text-xl font-bold">Yazı bulunamadı</p>
          <p className="mt-2 text-muted">{emptyText}</p>
        </div>
      )}

      {tags.length > 0 && (
        <div className="mt-20 border-t border-border pt-10">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Etiketler</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {tags.filter((t) => t.count >= 2 || t.slug === activeTag).map((t) => (
              <li key={t.slug}>
                <Link href={`/blog/etiket/${t.slug}`} className={chip(activeTag === t.slug)} aria-current={activeTag === t.slug ? "page" : undefined}>
                  <Hash aria-hidden="true" className="size-3.5 opacity-60" />{t.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
