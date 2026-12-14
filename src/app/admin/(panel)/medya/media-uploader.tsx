"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { ImageUp, Loader2 } from "lucide-react";
import { uploadImage } from "@/components/admin/upload";

export function MediaUploader() {
  const router = useRouter();
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const onFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    setBusy(true);
    setMsg(null);
    let ok = 0;
    const errs: string[] = [];
    for (const f of Array.from(files).slice(0, 20)) {
      try { await uploadImage(f); ok++; } catch (e) { errs.push(`${f.name}: ${(e as Error).message}`); }
    }
    setBusy(false);
    setMsg([ok ? `${ok} görsel yüklendi.` : "", ...errs].filter(Boolean).join(" "));
    router.refresh();
  };
  return (
    <div>
      <button type="button" onClick={() => ref.current?.click()} disabled={busy} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 font-semibold text-primary-foreground hover:bg-primary-strong disabled:opacity-60">
        {busy ? <Loader2 aria-hidden="true" className="size-4 animate-spin" /> : <ImageUp aria-hidden="true" className="size-4" />} Bilgisayardan görsel yükle
      </button>
      <input ref={ref} type="file" multiple accept="image/jpeg,image/png,image/webp,image/avif,image/gif" className="sr-only" tabIndex={-1} onChange={(e) => { void onFiles(e.target.files); e.target.value = ""; }} />
      {msg && <p role="status" className="mt-2 text-sm text-muted">{msg}</p>}
    </div>
  );
}
