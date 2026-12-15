"use client";

import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import { CheckCircle2, ExternalLink, Eye, Hash, Loader2, Save, Search, TriangleAlert, X } from "lucide-react";
import { savePost, type PostFormState } from "@/app/admin/(panel)/blog/actions";
import { slugify } from "@/lib/slug";
import { cn } from "@/lib/utils";
import { CoverPicker } from "./cover-picker";
import { RichEditor } from "./rich-editor";

export type PostEditorValue = {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  bodyHtml: string;
  categoryId: string;
  cover: { id: string; src: string } | null;
  coverAlt: string;
  authorName: string;
  tags: string[];
  keywords: string[];
  focusKeyword: string;
  seoTitle: string;
  seoDescription: string;
  canonicalUrl: string;
  noindex: boolean;
  relatedServices: string[];
  status: "draft" | "published" | "archived";
  publishedAt: string; // datetime-local, İstanbul saati
};

const SITE_HOST = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ufukdecoration.com").replace(/^https?:\/\//, "").replace(/\/$/, "");

export function PostEditor({
  value,
  categories,
  services,
  justSaved,
}: {
  value: PostEditorValue;
  categories: { id: string; title: string }[];
  services: { slug: string; title: string }[];
  justSaved?: boolean;
}) {
  const [state, action, pending] = useActionState<PostFormState, FormData>(savePost, justSaved ? { ok: true, message: "Yazı oluşturuldu." } : {});
  const [title, setTitle] = useState(value.title);
  const [slug, setSlug] = useState(value.slug);
  const [slugTouched, setSlugTouched] = useState(Boolean(value.id));
  const [excerpt, setExcerpt] = useState(value.excerpt);
  const [seoTitle, setSeoTitle] = useState(value.seoTitle);
  const [seoDesc, setSeoDesc] = useState(value.seoDescription);
  const [focus, setFocus] = useState(value.focusKeyword);
  const [status, setStatus] = useState(value.status);
  // Değişiklik sayacı: son başarılı kayıttan sonra değişiklik varsa "kaydedilmemiş" sayılır
  const [changes, setChanges] = useState(0);
  const [submitted, setSubmitted] = useState(0);
  const dirty = state.ok ? changes > submitted : changes > 0;
  const e = state.errors ?? {};

  useEffect(() => {
    if (!dirty) return;
    const h = (ev: BeforeUnloadEvent) => ev.preventDefault();
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const effSlug = slugTouched ? slug : slugify(title).slice(0, 100);
  const effTitle = seoTitle || (title ? `${title} | UFUK Tadilat` : "");
  const effDesc = seoDesc || excerpt;
  const publicUrl = `/blog/${effSlug}`;

  return (
    <form action={action} onChange={() => setChanges((n) => n + 1)} onSubmit={() => setSubmitted(changes)} className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
      {value.id && <input type="hidden" name="id" value={value.id} />}

      <div className="min-w-0 space-y-6">
        <Card>
          <Field label="Başlık" htmlFor="title" error={e.title} required>
            <input id="title" name="title" value={title} onChange={(ev) => setTitle(ev.target.value)} required maxLength={160} className="field font-display text-lg font-bold" placeholder="Ör. Alçıpan asma tavan modelleri ve seçim rehberi" aria-invalid={e.title ? true : undefined} />
          </Field>
          <Field label="Adres (slug)" htmlFor="slug" error={e.slug} hint={`${SITE_HOST}/blog/${effSlug || "…"}`}>
            <input
              id="slug"
              name="slug"
              value={effSlug}
              onChange={(ev) => { setSlugTouched(true); setSlug(ev.target.value); }}
              onBlur={() => setSlug(slugify(effSlug))}
              maxLength={120}
              className="field font-mono text-sm"
              aria-invalid={e.slug ? true : undefined}
            />
          </Field>
          <Field label="Kısa özet" htmlFor="excerpt" error={e.excerpt} hint={<Counter n={excerpt.length} min={110} max={300} />}>
            <textarea id="excerpt" name="excerpt" value={excerpt} onChange={(ev) => setExcerpt(ev.target.value)} rows={3} maxLength={400} className="field" placeholder="Listede ve yazının başında görünen 1–2 cümlelik özet." aria-invalid={e.excerpt ? true : undefined} />
          </Field>
        </Card>

        <div>
          <p className="mb-2 text-sm font-semibold">İçerik {e.bodyHtml && <span className="font-normal text-red-700 dark:text-red-300">— {e.bodyHtml}</span>}</p>
          <RichEditor name="bodyHtml" initialHtml={value.bodyHtml} invalid={Boolean(e.bodyHtml)} />
        </div>

        <Card title="SEO ayarları" icon={<Search aria-hidden="true" className="size-4" />}>
          <div className="rounded-xl border border-border bg-background p-4">
            <p className="text-xs font-medium text-muted">Google önizlemesi</p>
            <p className="mt-2 truncate text-xs text-[#4d5156] dark:text-[#bdc1c6]">{SITE_HOST} › blog › {effSlug || "…"}</p>
            <p className="mt-0.5 line-clamp-1 text-lg leading-snug text-[#1a0dab] dark:text-[#8ab4f8]">{effTitle || "Başlık"}</p>
            <p className="mt-1 line-clamp-2 text-sm text-[#4d5156] dark:text-[#bdc1c6]">{effDesc || "Açıklama girilmedi; özet kullanılacak."}</p>
          </div>
          <Field label="SEO başlığı (title)" htmlFor="seoTitle" error={e.seoTitle} hint={<Counter n={effTitle.length} min={35} max={60} note={seoTitle ? undefined : "boşsa: başlık + marka"} />}>
            <input id="seoTitle" name="seoTitle" value={seoTitle} onChange={(ev) => setSeoTitle(ev.target.value)} maxLength={70} className="field" placeholder={title ? `${title} | UFUK Tadilat` : "Arama sonucunda görünen başlık"} aria-invalid={e.seoTitle ? true : undefined} />
          </Field>
          <Field label="SEO açıklaması (meta description)" htmlFor="seoDescription" error={e.seoDescription} hint={<Counter n={effDesc.length} min={120} max={160} note={seoDesc ? undefined : "boşsa: kısa özet"} />}>
            <textarea id="seoDescription" name="seoDescription" value={seoDesc} onChange={(ev) => setSeoDesc(ev.target.value)} rows={3} maxLength={170} className="field" placeholder="Arama sonucunda başlığın altında görünen açıklama." aria-invalid={e.seoDescription ? true : undefined} />
          </Field>
          <Field label="Odak anahtar kelime" htmlFor="focusKeyword" error={e.focusKeyword}>
            <input id="focusKeyword" name="focusKeyword" value={focus} onChange={(ev) => setFocus(ev.target.value)} maxLength={80} className="field" placeholder="Ör. alçıpan asma tavan" />
          </Field>
          {focus && <FocusChecks keyword={focus} title={effTitle} desc={effDesc} slug={effSlug} />}
          <Field label="Anahtar kelimeler (keywords)" htmlFor="keywords" error={e.keywords} hint="Virgülle ayırın · en fazla 20">
            <ChipInput id="keywords" name="keywords" initial={value.keywords} placeholder="asma tavan fiyatları, tavan modelleri…" />
          </Field>
          <Field label="Canonical URL" htmlFor="canonicalUrl" error={e.canonicalUrl} hint="Boş bırakın: yazının kendi adresi kullanılır. Yalnız içerik başka bir adreste de yayınlandıysa doldurun.">
            <input id="canonicalUrl" name="canonicalUrl" defaultValue={value.canonicalUrl} maxLength={300} className="field font-mono text-sm" placeholder={`https://${SITE_HOST}${publicUrl}`} aria-invalid={e.canonicalUrl ? true : undefined} />
          </Field>
          <label className="flex items-start gap-3 rounded-xl border border-border p-3">
            <input type="checkbox" name="noindex" defaultChecked={value.noindex} className="mt-1 size-4 accent-[var(--primary)]" />
            <span className="text-sm"><span className="font-semibold">Arama motorlarında gösterme (noindex)</span><br /><span className="text-muted">Yazı sitede görünür ama Google dizinine girmez ve site haritasına eklenmez.</span></span>
          </label>
        </Card>
      </div>

      <aside className="space-y-6 xl:sticky xl:top-6 xl:self-start">
        <Card>
          <Field label="Durum" htmlFor="status">
            <select id="status" name="status" value={status} onChange={(ev) => setStatus(ev.target.value as PostEditorValue["status"])} className="field">
              <option value="draft">Taslak</option>
              <option value="published">Yayında</option>
              <option value="archived">Arşiv (gizli)</option>
            </select>
          </Field>
          <Field label="Yayın tarihi" htmlFor="publishedAt" error={e.publishedAt} hint="İleri bir tarih seçerseniz yazı o saatte görünür. Boşsa yayınlama anı.">
            <input id="publishedAt" name="publishedAt" type="datetime-local" defaultValue={value.publishedAt} className="field" />
          </Field>
          <div aria-live="polite">
            {state.message && (
              <p className={cn("flex items-start gap-2 rounded-xl px-3 py-2.5 text-sm", state.ok ? "bg-emerald-600/10 text-emerald-800 dark:text-emerald-300" : "bg-red-600/10 text-red-800 dark:text-red-300")}>
                {state.ok ? <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0" /> : <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />}
                {state.message}
              </p>
            )}
          </div>
          <button type="submit" disabled={pending} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 font-semibold text-primary-foreground hover:bg-primary-strong disabled:opacity-60">
            {pending ? <Loader2 aria-hidden="true" className="size-4 animate-spin" /> : <Save aria-hidden="true" className="size-4" />}
            {status === "published" ? "Kaydet ve yayınla" : "Kaydet"}
          </button>
          {value.id && value.status === "published" && (
            <Link href={`/blog/${value.slug}`} target="_blank" className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-border text-sm font-semibold hover:bg-stone">
              <Eye aria-hidden="true" className="size-4" /> Sitede görüntüle <ExternalLink aria-hidden="true" className="size-3.5" />
            </Link>
          )}
          {dirty && !pending && <p className="text-center text-xs text-muted">Kaydedilmemiş değişiklikler var.</p>}
        </Card>

        <Card title="Kapak görseli">
          <CoverPicker initial={value.cover} initialAlt={value.coverAlt} altError={e.coverAlt} />
        </Card>

        <Card>
          <Field label="Kategori" htmlFor="categoryId" hint={categories.length ? undefined : <Link href="/admin/blog/kategoriler" className="text-primary underline">Önce kategori ekleyin</Link>}>
            <select id="categoryId" name="categoryId" defaultValue={value.categoryId} className="field">
              <option value="">— Kategorisiz —</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
            </select>
          </Field>
          <Field label="Etiketler" htmlFor="tags" error={e.tags} hint="Enter veya virgül ile ekleyin · en fazla 15">
            <ChipInput id="tags" name="tags" initial={value.tags} placeholder="asma tavan, salon…" hash />
          </Field>
          <Field label="Yazar" htmlFor="authorName" error={e.authorName}>
            <input id="authorName" name="authorName" defaultValue={value.authorName} maxLength={80} className="field" placeholder="Ör. UFUK Tadilat Ekibi" />
          </Field>
        </Card>

        <Card title="İlgili hizmetler">
          <p className="-mt-2 text-xs text-muted">Yazının altında hizmet kartı olarak gösterilir (en fazla 6).</p>
          <ul className="max-h-64 space-y-1 overflow-y-auto pr-1">
            {services.map((s) => (
              <li key={s.slug}>
                <label className="flex min-h-9 items-center gap-2.5 rounded-lg px-2 text-sm hover:bg-stone">
                  <input type="checkbox" name="relatedServices" value={s.slug} defaultChecked={value.relatedServices.includes(s.slug)} className="size-4 accent-[var(--primary)]" />
                  {s.title}
                </label>
              </li>
            ))}
          </ul>
        </Card>
      </aside>
    </form>
  );
}

function Card({ title, icon, children }: { title?: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="space-y-5 rounded-2xl border border-border bg-surface p-5 shadow-xs sm:p-6">
      {title && <h2 className="flex items-center gap-2 font-display font-bold">{icon}{title}</h2>}
      {children}
    </section>
  );
}

function Field({ label, htmlFor, error, hint, required, children }: { label: string; htmlFor: string; error?: string; hint?: React.ReactNode; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold">{label}{required && <span className="text-primary"> *</span>}</label>
      {children}
      {error ? <p role="alert" className="mt-1.5 text-sm text-red-700 dark:text-red-300">{error}</p> : hint ? <div className="mt-1.5 text-xs text-muted">{hint}</div> : null}
    </div>
  );
}

function Counter({ n, min, max, note }: { n: number; min: number; max: number; note?: string }) {
  const tone = n === 0 ? "text-muted" : n < min ? "text-amber-700 dark:text-amber-300" : n > max ? "text-red-700 dark:text-red-300" : "text-emerald-700 dark:text-emerald-300";
  return (
    <span className="flex items-center gap-2">
      <span className={cn("font-semibold tabular-nums", tone)}>{n} karakter</span>
      <span>· önerilen {min}–{max}</span>
      {note && <span>· {note}</span>}
    </span>
  );
}

function FocusChecks({ keyword, title, desc, slug }: { keyword: string; title: string; desc: string; slug: string }) {
  const k = keyword.toLocaleLowerCase("tr").trim();
  const checks = [
    { ok: title.toLocaleLowerCase("tr").includes(k), label: "SEO başlığında geçiyor" },
    { ok: desc.toLocaleLowerCase("tr").includes(k), label: "Açıklamada geçiyor" },
    { ok: slug.includes(slugify(k)), label: "Adreste (slug) geçiyor" },
  ];
  return (
    <ul className="-mt-2 flex flex-wrap gap-2">
      {checks.map((c) => (
        <li key={c.label} className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium", c.ok ? "bg-emerald-600/10 text-emerald-800 dark:text-emerald-300" : "bg-amber-500/15 text-amber-800 dark:text-amber-300")}>
          {c.ok ? <CheckCircle2 aria-hidden="true" className="size-3.5" /> : <TriangleAlert aria-hidden="true" className="size-3.5" />}{c.label}
        </li>
      ))}
    </ul>
  );
}

/** Virgül/Enter ile çip ekleyen liste alanı; değer gizli input'ta virgülle birleşir. */
function ChipInput({ id, name, initial, placeholder, hash }: { id: string; name: string; initial: string[]; placeholder?: string; hash?: boolean }) {
  const [items, setItems] = useState(initial);
  const [draft, setDraft] = useState("");
  const add = (raw: string) => {
    const parts = raw.split(",").map((s) => s.trim().replace(/^#/, "")).filter(Boolean);
    if (!parts.length) return;
    setItems((prev) => {
      const next = [...prev];
      for (const p of parts) if (!next.some((x) => x.toLocaleLowerCase("tr") === p.toLocaleLowerCase("tr"))) next.push(p.slice(0, 60));
      return next;
    });
    setDraft("");
  };
  return (
    <div className="flex min-h-11 flex-wrap items-center gap-1.5 rounded-xl border border-border bg-surface p-1.5 focus-within:border-primary focus-within:ring-3 focus-within:ring-primary-soft">
      <input type="hidden" name={name} value={[...items, ...(draft.trim() ? [draft.trim()] : [])].join(", ")} />
      {items.map((t) => (
        <span key={t} className="inline-flex items-center gap-1 rounded-lg bg-stone py-1 pl-2.5 pr-1 text-sm">
          {hash && <Hash aria-hidden="true" className="size-3 opacity-50" />}{t}
          <button type="button" aria-label={`${t} kaldır`} onClick={() => setItems((p) => p.filter((x) => x !== t))} className="grid size-6 place-items-center rounded-md hover:bg-background">
            <X aria-hidden="true" className="size-3.5" />
          </button>
        </span>
      ))}
      <input
        id={id}
        value={draft}
        onChange={(ev) => (ev.target.value.includes(",") ? add(ev.target.value) : setDraft(ev.target.value))}
        onKeyDown={(ev) => {
          if (ev.key === "Enter") { ev.preventDefault(); add(draft); }
          if (ev.key === "Backspace" && !draft && items.length) setItems((p) => p.slice(0, -1));
        }}
        onBlur={() => add(draft)}
        placeholder={items.length ? "" : placeholder}
        className="min-w-32 flex-1 bg-transparent px-2 py-1 text-sm outline-none"
      />
    </div>
  );
}
