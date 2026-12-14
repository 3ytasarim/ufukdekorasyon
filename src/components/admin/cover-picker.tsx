"use client";

import { useRef, useState } from "react";
import { ImageUp, Loader2, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { uploadImage } from "./upload";

/** Kapak görseli: bilgisayardan seç / sürükle-bırak → yükle → önizle. */
export function CoverPicker({ initial, initialAlt, altError }: { initial: { id: string; src: string } | null; initialAlt: string; altError?: string }) {
  const [cover, setCover] = useState(initial);
  const [alt, setAlt] = useState(initialAlt);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [drag, setDrag] = useState(false);
  const ref = useRef<HTMLInputElement>(null);

  const upload = async (file?: File | null) => {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      const img = await uploadImage(file, alt);
      setCover({ id: img.id, src: img.src });
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <input type="hidden" name="coverMediaId" value={cover?.id ?? ""} />
      <div
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); void upload(e.dataTransfer.files[0]); }}
        className={cn("relative overflow-hidden rounded-2xl border-2 border-dashed transition-colors", drag ? "border-primary bg-primary-soft" : "border-border-strong bg-cream")}
      >
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover.src} alt="" className="aspect-[16/9] w-full object-cover" />
        ) : (
          <button type="button" onClick={() => ref.current?.click()} className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-2 p-6 text-center text-sm text-muted hover:text-foreground">
            <ImageUp aria-hidden="true" className="size-8" />
            <span className="font-semibold text-foreground">Bilgisayardan kapak görseli seçin</span>
            <span>veya buraya sürükleyip bırakın · JPG, PNG, WebP · en fazla 15 MB</span>
            <span className="text-xs">Önerilen: yatay, en az 1600×900 px</span>
          </button>
        )}
        {busy && (
          <div className="absolute inset-0 grid place-items-center bg-background/70">
            <Loader2 aria-label="Yükleniyor" className="size-8 animate-spin text-primary" />
          </div>
        )}
      </div>
      {cover && (
        <div className="mt-2 flex gap-2">
          <button type="button" onClick={() => ref.current?.click()} className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-border bg-surface px-3 text-sm font-medium hover:bg-stone">
            <ImageUp aria-hidden="true" className="size-4" /> Değiştir
          </button>
          <button type="button" onClick={() => setCover(null)} className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-border bg-surface px-3 text-sm font-medium text-red-700 hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-950/40">
            <Trash2 aria-hidden="true" className="size-4" /> Kaldır
          </button>
        </div>
      )}
      <input ref={ref} type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif" className="sr-only" tabIndex={-1} onChange={(e) => { void upload(e.target.files?.[0]); e.target.value = ""; }} />
      {error && <p role="alert" className="mt-2 text-sm text-red-700 dark:text-red-300">{error}</p>}
      <label className="mt-4 block text-sm font-medium" htmlFor="coverAlt">Kapak alt metni</label>
      <input id="coverAlt" name="coverAlt" value={alt} onChange={(e) => setAlt(e.target.value)} maxLength={200} placeholder="Ör. Salonda LED ışıklı alçıpan asma tavan" className="field mt-1.5" aria-invalid={altError ? true : undefined} />
      <p className="mt-1 text-xs text-muted">Görseli kısaca anlatın; boş kalırsa yazı başlığı kullanılır.</p>
    </div>
  );
}
