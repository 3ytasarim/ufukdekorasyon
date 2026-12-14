import Link from "next/link";
import { and, desc, eq, ilike, or, sql, type SQL } from "drizzle-orm";
import { EyeOff, FilePlus2, ImageOff, Search } from "lucide-react";
import { db, schema } from "@/db";
import { requireUser } from "@/lib/auth/session";
import { fmtDate } from "@/lib/admin/leads";
import { cn } from "@/lib/utils";

export const metadata = { title: "Blog yazıları" };

const STATUS = {
  draft: { label: "Taslak", cls: "bg-stone text-foreground/75" },
  published: { label: "Yayında", cls: "bg-emerald-600/12 text-emerald-800 dark:text-emerald-300" },
  archived: { label: "Arşiv", cls: "bg-amber-500/15 text-amber-800 dark:text-amber-300" },
} as const;

export default async function AdminBlogPage({ searchParams }: PageProps<"/admin/blog">) {
  await requireUser(["admin", "editor"]);
  const sp = await searchParams;
  const durum = typeof sp.durum === "string" && sp.durum in STATUS ? (sp.durum as keyof typeof STATUS) : undefined;
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 80) : "";
  const p = schema.blogPosts;
  const where: SQL[] = [];
  if (durum) where.push(eq(p.status, durum));
  if (q) where.push(or(ilike(p.title, `%${q}%`), ilike(p.slug, `%${q}%`))!);

  const [rows, counts] = await Promise.all([
    db
      .select({ id: p.id, title: p.title, slug: p.slug, status: p.status, publishedAt: p.publishedAt, updatedAt: p.updatedAt, noindex: p.noindex, tags: p.tags, cover: schema.mediaAssets.src, category: schema.blogCategories.title, seoTitle: p.seoTitle, seoDescription: p.seoDescription, scheduled: sql<boolean>`coalesce(${p.publishedAt} > now(), false)` })
      .from(p)
      .leftJoin(schema.mediaAssets, eq(schema.mediaAssets.id, p.coverMediaId))
      .leftJoin(schema.blogCategories, eq(schema.blogCategories.id, p.categoryId))
      .where(where.length ? and(...where) : undefined)
      .orderBy(desc(p.updatedAt))
      .limit(200),
    db.select({ status: p.status, n: sql<number>`count(*)::int` }).from(p).groupBy(p.status),
  ]);
  const total = counts.reduce((a, c) => a + c.n, 0);
  const tabs = [{ k: undefined, label: "Tümü", n: total }, ...(Object.keys(STATUS) as (keyof typeof STATUS)[]).map((k) => ({ k, label: STATUS[k].label, n: counts.find((c) => c.status === k)?.n ?? 0 }))];

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold">Blog yazıları</h1>
          <p className="mt-1 text-muted">Yazı ekleyin, düzenleyin, SEO alanlarını yönetin.</p>
        </div>
        <Link href="/admin/blog/yeni" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 font-semibold text-primary-foreground hover:bg-primary-strong">
          <FilePlus2 aria-hidden="true" className="size-4" /> Yeni yazı
        </Link>
      </div>
      {sp.silindi === "1" && <p role="status" className="mt-4 rounded-xl bg-emerald-600/10 px-4 py-2.5 text-sm text-emerald-800 dark:text-emerald-300">Yazı silindi.</p>}

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {tabs.map((t) => (
          <Link key={t.label} href={t.k ? `/admin/blog?durum=${t.k}` : "/admin/blog"} aria-current={durum === t.k ? "page" : undefined} className={cn("inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium", durum === t.k ? "border-foreground bg-foreground text-background" : "border-border bg-surface hover:bg-stone")}>
            {t.label} <span className="text-xs opacity-60">{t.n}</span>
          </Link>
        ))}
        <form className="relative ml-auto w-full sm:w-72" role="search">
          {durum && <input type="hidden" name="durum" value={durum} />}
          <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <label htmlFor="q" className="sr-only">Yazı ara</label>
          <input id="q" name="q" defaultValue={q} placeholder="Başlık veya adres ara" className="field rounded-full pl-10" />
        </form>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
        {rows.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <p className="font-display text-lg font-bold">{q || durum ? "Sonuç yok" : "Henüz yazı yok"}</p>
            <p className="mt-1 text-muted">{q || durum ? "Filtreyi değiştirip tekrar deneyin." : "İlk yazınızı ekleyerek başlayın."}</p>
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {rows.map((r) => {
              const scheduled = r.status === "published" && r.scheduled;
              const seoMissing = !r.seoTitle || !r.seoDescription;
              return (
                <li key={r.id}>
                  <Link href={`/admin/blog/${r.id}`} className="flex items-center gap-4 px-4 py-3 hover:bg-cream sm:px-5">
                    <span className="relative hidden h-14 w-24 shrink-0 overflow-hidden rounded-lg bg-stone sm:block">
                      {r.cover ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={r.cover} alt="" className="size-full object-cover" loading="lazy" />
                      ) : (
                        <ImageOff aria-label="Kapak yok" className="absolute inset-0 m-auto size-5 text-muted" />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold">{r.title}</span>
                      <span className="mt-0.5 block truncate text-xs text-muted">/blog/{r.slug}{r.category ? ` · ${r.category}` : ""}{r.tags.length ? ` · ${r.tags.length} etiket` : ""}</span>
                    </span>
                    <span className="hidden flex-col items-end gap-1 md:flex">
                      {seoMissing && <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[0.6875rem] font-semibold text-amber-800 dark:text-amber-300">SEO eksik</span>}
                      {r.noindex && <span className="inline-flex items-center gap-1 text-[0.6875rem] text-muted"><EyeOff aria-hidden="true" className="size-3" />noindex</span>}
                    </span>
                    <span className="flex shrink-0 flex-col items-end gap-1">
                      <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-semibold", STATUS[r.status].cls)}>{scheduled ? "Zamanlandı" : STATUS[r.status].label}</span>
                      <span className="text-xs text-muted">{fmtDate(r.publishedAt ?? r.updatedAt)}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </>
  );
}
