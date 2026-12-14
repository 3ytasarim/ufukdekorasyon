import { asc, eq, sql } from "drizzle-orm";
import { Trash2 } from "lucide-react";
import { db, schema } from "@/db";
import { ConfirmButton } from "@/components/admin/confirm-button";
import { requireUser } from "@/lib/auth/session";
import { deleteCategory } from "../actions";
import { CategoryForm } from "./category-form";

export const metadata = { title: "Blog kategorileri" };

export default async function CategoriesPage() {
  await requireUser(["admin", "editor"]);
  const c = schema.blogCategories;
  const rows = await db
    .select({ id: c.id, title: c.title, slug: c.slug, description: c.description, sortOrder: c.sortOrder, n: sql<number>`count(${schema.blogPosts.id})::int` })
    .from(c)
    .leftJoin(schema.blogPosts, eq(schema.blogPosts.categoryId, c.id))
    .groupBy(c.id)
    .orderBy(asc(c.sortOrder), asc(c.title));
  return (
    <>
      <h1 className="font-display text-2xl font-bold">Blog kategorileri</h1>
      <p className="mt-1 text-muted">Kategoriler /blog/kategori/&lt;adres&gt; sayfalarını oluşturur.</p>
      <section className="mt-6 rounded-2xl border border-border bg-surface p-5 shadow-xs sm:p-6">
        <h2 className="mb-4 font-display font-bold">Yeni kategori</h2>
        <CategoryForm />
      </section>
      <ul className="mt-6 space-y-4">
        {rows.map((r) => (
          <li key={r.id} className="rounded-2xl border border-border bg-surface p-5 shadow-xs sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="font-semibold">{r.title} <span className="text-sm font-normal text-muted">· {r.n} yazı</span></p>
              <form action={deleteCategory}>
                <input type="hidden" name="id" value={r.id} />
                <ConfirmButton message={`“${r.title}” kategorisi silinsin mi? Yazılar silinmez, kategorisiz kalır.`} className="inline-flex min-h-10 items-center gap-1.5 rounded-xl px-3 text-sm text-red-700 hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-950/40">
                  <Trash2 aria-hidden="true" className="size-4" /> Sil
                </ConfirmButton>
              </form>
            </div>
            <CategoryForm value={r} />
          </li>
        ))}
      </ul>
    </>
  );
}
