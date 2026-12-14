import { desc } from "drizzle-orm";
import { Trash2 } from "lucide-react";
import { db, schema } from "@/db";
import { ConfirmButton } from "@/components/admin/confirm-button";
import { requireUser } from "@/lib/auth/session";
import { deleteMedia } from "../blog/actions";
import { MediaUploader } from "./media-uploader";

export const metadata = { title: "Medya kütüphanesi" };

const kb = (n: number | null) => (n ? `${Math.round(n / 1024).toLocaleString("tr-TR")} KB` : "");

export default async function MediaPage({ searchParams }: PageProps<"/admin/medya">) {
  await requireUser(["admin", "editor"]);
  const sp = await searchParams;
  const rows = await db.select().from(schema.mediaAssets).orderBy(desc(schema.mediaAssets.createdAt)).limit(300);
  return (
    <>
      <h1 className="font-display text-2xl font-bold">Medya kütüphanesi</h1>
      <p className="mt-1 text-muted">Yüklenen görseller otomatik olarak WebP biçimine çevrilir ve en fazla 2400 px genişliğe küçültülür.</p>
      {sp.kullanimda === "1" && <p role="alert" className="mt-4 rounded-xl bg-amber-500/15 px-4 py-2.5 text-sm text-amber-900 dark:text-amber-200">Bu görsel bir yazıda kullanıldığı için silinemedi.</p>}
      <div className="mt-6"><MediaUploader /></div>
      {rows.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-border-strong p-10 text-center text-muted">Henüz görsel yüklenmedi.</p>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {rows.map((m) => (
            <li key={m.id} className="overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.src} alt={m.alt} loading="lazy" className="aspect-[4/3] w-full bg-stone object-cover" />
              <div className="space-y-1 p-3 text-xs">
                <p className="truncate font-mono" title={m.src}>{m.src}</p>
                <p className="text-muted">{m.width}×{m.height} · {kb(m.sizeBytes)}{m.alt ? ` · “${m.alt}”` : ""}</p>
                <form action={deleteMedia} className="pt-1">
                  <input type="hidden" name="id" value={m.id} />
                  <ConfirmButton message="Görsel silinsin mi? Bu işlem geri alınamaz." className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2 text-red-700 hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-950/40">
                    <Trash2 aria-hidden="true" className="size-3.5" /> Sil
                  </ConfirmButton>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
