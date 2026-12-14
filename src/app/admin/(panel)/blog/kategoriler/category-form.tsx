"use client";

import { useActionState } from "react";
import { Loader2, Save } from "lucide-react";
import { saveCategory, type CategoryState } from "../actions";
import { cn } from "@/lib/utils";

export function CategoryForm({ value }: { value?: { id: string; title: string; slug: string; description: string | null; sortOrder: number } }) {
  const [state, action, pending] = useActionState<CategoryState, FormData>(saveCategory, {});
  const k = value?.id ?? "new";
  return (
    <form action={action} className="grid gap-3 sm:grid-cols-[1fr_1fr_90px] sm:items-end">
      {value && <input type="hidden" name="id" value={value.id} />}
      <div>
        <label htmlFor={`t-${k}`} className="mb-1 block text-xs font-semibold">Ad</label>
        <input id={`t-${k}`} name="title" defaultValue={value?.title} required maxLength={60} className="field" placeholder="Ör. Asma tavan" />
      </div>
      <div>
        <label htmlFor={`s-${k}`} className="mb-1 block text-xs font-semibold">Adres (boşsa addan)</label>
        <input id={`s-${k}`} name="slug" defaultValue={value?.slug} maxLength={60} className="field font-mono text-sm" placeholder="asma-tavan" />
      </div>
      <div>
        <label htmlFor={`o-${k}`} className="mb-1 block text-xs font-semibold">Sıra</label>
        <input id={`o-${k}`} name="sortOrder" type="number" min={0} max={999} defaultValue={value?.sortOrder ?? 0} className="field" />
      </div>
      <div className="sm:col-span-3">
        <label htmlFor={`d-${k}`} className="mb-1 block text-xs font-semibold">Açıklama (kategori sayfasında ve meta açıklamada)</label>
        <textarea id={`d-${k}`} name="description" defaultValue={value?.description ?? ""} maxLength={300} rows={2} className="field" />
      </div>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-3">
        <button disabled={pending} className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-strong disabled:opacity-60">
          {pending ? <Loader2 aria-hidden="true" className="size-4 animate-spin" /> : <Save aria-hidden="true" className="size-4" />}
          {value ? "Güncelle" : "Kategori ekle"}
        </button>
        {state.message && <p role="status" className={cn("text-sm", state.ok ? "text-emerald-700 dark:text-emerald-300" : "text-red-700 dark:text-red-300")}>{state.message}</p>}
      </div>
    </form>
  );
}
