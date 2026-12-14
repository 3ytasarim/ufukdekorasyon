import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { media } from "@/content/media";
import { cn } from "@/lib/utils";
import type { BlogListItem } from "@/server/blog";

export const formatDate = (d: Date | string | null) =>
  d ? new Date(d).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Istanbul" }) : "";

export function BlogCard({ post, index = 0, featured = false }: { post: BlogListItem; index?: number; featured?: boolean }) {
  const src = post.coverSrc ?? media.linearCeiling.src;
  return (
    <article data-reveal style={{ "--reveal-i": index % 3 } as React.CSSProperties} className={cn("group relative flex flex-col", featured && "md:col-span-2 md:grid md:grid-cols-2 md:gap-8")}>
      <div className={cn("relative overflow-hidden rounded-[var(--radius-card)] bg-stone", featured ? "aspect-[16/10] md:aspect-auto md:min-h-[340px]" : "aspect-[16/10]")}>
        <Image src={src} alt={post.coverAlt || post.title} fill sizes={featured ? "(min-width:768px) 50vw, 100vw" : "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"} className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]" />
        {post.categoryTitle && <span className="glass absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold text-foreground">{post.categoryTitle}</span>}
      </div>
      <div className={cn("flex flex-1 flex-col pt-5", featured && "md:justify-center md:pt-0")}>
        <p className="flex items-center gap-3 text-sm text-muted">
          <time dateTime={post.publishedAt ? new Date(post.publishedAt).toISOString() : undefined}>{formatDate(post.publishedAt)}</time>
          <span aria-hidden="true" className="size-1 rounded-full bg-border-strong" />
          <span className="inline-flex items-center gap-1"><Clock3 aria-hidden="true" className="size-3.5" /> {post.readingMinutes} dk okuma</span>
        </p>
        <h3 className={cn("mt-3 font-display font-bold leading-snug tracking-[-0.02em] text-foreground", featured ? "text-[clamp(1.5rem,1.2rem+1vw,2.25rem)]" : "text-h3")}>
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 hover:text-primary">
            {post.title}
          </Link>
        </h3>
        {post.excerpt && <p className="mt-2.5 line-clamp-3 leading-relaxed text-muted">{post.excerpt}</p>}
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
          Yazıyı oku <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
