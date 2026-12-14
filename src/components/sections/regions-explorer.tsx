"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, Building2, Camera, MapPin, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface RegionItem {
  slug: string;
  name: string;
  about: string;
  count: number;
  buildings: number;
  /** [1980 öncesi, 1980–2000, 2000 sonrası] yüzde */
  agePct: [number, number, number];
  /** [1–4 kat, 5–9 kat, 10+ kat] yüzde */
  floorPct: [number, number, number];
  photo: { src: string; alt: string; credit: string; source: string } | null;
  top: { slug: string; name: string }[];
  services: { slug: string; title: string }[];
}

function Bars({ title, labels, values }: { title: string; labels: [string, string, string]; values: [number, number, number] }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50">{title}</p>
      <ul className="mt-3 space-y-2.5">
        {labels.map((l, i) => (
          <li key={l} className="grid grid-cols-[6.5rem_1fr_2.75rem] items-center gap-3 text-sm">
            <span className="text-white/70">{l}</span>
            <span className="h-2 overflow-hidden rounded-full bg-white/10">
              <span
                className="animate-bar-grow block h-full origin-left rounded-full bg-gradient-to-r from-[#c40d0d] to-[#ff5a4f]"
                style={{ width: `${values[i]}%`, animationDelay: `${i * 90}ms` }}
              />
            </span>
            <span className="text-right font-semibold tabular-nums">%{values[i]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Ana sayfa: ilçe seç → fotoğraf, yapı verisi, en yoğun mahalleler ve öne çıkan hizmetler. */
export function RegionsExplorer({ regions }: { regions: RegionItem[] }) {
  const [active, setActive] = useState(() => Math.max(0, regions.findIndex((r) => r.slug === "kadikoy")));
  const base = useId();
  const r = regions[active]!;
  const nf = new Intl.NumberFormat("tr-TR");
  const list = useRef<HTMLDivElement>(null);

  // Seçili ilçe düğmesini yatay şeritte görünür tut (sayfayı dikey kaydırmadan)
  useEffect(() => {
    const el = list.current;
    const btn = el?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!el || !btn || el.scrollWidth <= el.clientWidth) return;
    el.scrollTo({ left: btn.offsetLeft - el.clientWidth / 2 + btn.offsetWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <div>
      {/* İlçe seçici */}
      <div
        ref={list}
        role="tablist"
        aria-label="İlçe seçin"
        className="relative -mx-2 flex snap-x gap-2 overflow-x-auto px-2 pb-3 [scrollbar-width:thin] xl:flex-wrap xl:overflow-visible"
      >
        {regions.map((d, i) => {
          const on = i === active;
          return (
            <button
              key={d.slug}
              id={`${base}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`${base}-panel`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
                if (!step) return;
                e.preventDefault();
                const next = (i + step + regions.length) % regions.length;
                setActive(next);
                document.getElementById(`${base}-tab-${next}`)?.focus();
              }}
              className={cn(
                "flex min-h-12 shrink-0 snap-start items-center gap-2 rounded-full border px-5 text-[0.9375rem] font-semibold transition-all duration-300",
                on
                  ? "border-[#ff3b30] bg-[#c40d0d] text-white shadow-[0_12px_32px_-12px_rgb(196_13_13/0.8)]"
                  : "border-white/12 bg-white/[0.04] text-white/80 hover:border-white/30 hover:text-white",
              )}
            >
              {d.name}
              <span className={cn("rounded-full px-2 py-0.5 text-xs tabular-nums", on ? "bg-white/20 text-white" : "bg-white/[0.06] text-white/50")}>{d.count}</span>
            </button>
          );
        })}
      </div>

      <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${active}`} key={r.slug} className="animate-panel-swap mt-10">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-8">
          {/* Fotoğraf */}
          <figure className="relative isolate min-h-[340px] overflow-hidden rounded-[2rem] bg-white/5 sm:min-h-[460px] lg:min-h-[600px]">
            {r.photo && (
              <Image src={r.photo.src} alt={r.photo.alt} fill sizes="(min-width:1024px) 55vw, 100vw" className="animate-render-settle object-cover" />
            )}
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/10" />
            <div className="absolute inset-x-6 bottom-6 sm:inset-x-10 sm:bottom-10">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#ff8a80]">
                <MapPin aria-hidden="true" className="size-4" /> İstanbul · Anadolu Yakası
              </p>
              <h3 className="mt-2 font-display text-5xl font-extrabold tracking-[-0.04em] sm:text-6xl lg:text-7xl">{r.name}</h3>
              <p className="mt-3 max-w-md text-[0.9375rem] text-white/80">{r.count} mahallede alçıpan, asma tavan ve tadilat için yerinde keşif.</p>
            </div>
            {r.photo && (
              <figcaption className="absolute right-3 top-3 max-w-[75%] truncate rounded-full bg-black/50 px-3 py-1 text-[0.6875rem] text-white/85 backdrop-blur">
                <Camera aria-hidden="true" className="mr-1 inline size-3" />
                <a href={r.photo.source} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  Fotoğraf: {r.photo.credit}
                </a>
              </figcaption>
            )}
          </figure>

          {/* Detaylar */}
          <div className="flex flex-col rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl sm:p-10">
            <dl className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white/[0.05] p-5">
                <dt className="text-sm text-white/55">Mahalle</dt>
                <dd className="mt-1 font-display text-4xl font-bold tabular-nums">{r.count}</dd>
              </div>
              <div className="rounded-2xl bg-white/[0.05] p-5">
                <dt className="text-sm text-white/55">Bina sayısı</dt>
                <dd className="mt-1 font-display text-4xl font-bold tabular-nums">{nf.format(r.buildings)}</dd>
              </div>
            </dl>

            <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <Bars title="Bina yaşı" labels={["1980 öncesi", "1980–2000", "2000 sonrası"]} values={r.agePct} />
              <Bars title="Kat yüksekliği" labels={["1–4 kat", "5–9 kat", "10+ kat"]} values={r.floorPct} />
            </div>
            <p className="mt-3 text-xs text-white/40">Kaynak: İBB Açık Veri Portalı (2017 bina verisi)</p>

            <p className="mt-7 text-[0.9375rem] leading-relaxed text-white/72">{r.about}</p>

            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              <Link href={`/hizmet-bolgeleri/${r.slug}`} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 font-semibold text-ink hover:bg-white/90">
                {r.name} bölge sayfası <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
              <Link href={`/teklif-al?ilce=${r.slug}`} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/20 px-6 font-semibold text-white hover:bg-white/10">
                Bu ilçe için keşif iste
              </Link>
            </div>
          </div>
        </div>

        {/* Mahalleler + hizmetler */}
        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-8">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-7 sm:p-10">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/55">
              <Building2 aria-hidden="true" className="size-4" /> En yoğun mahalleler
            </p>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {r.top.map((m, i) => (
                <li key={m.slug} className="animate-chip-in" style={{ animationDelay: `${i * 35}ms` }}>
                  <Link
                    href={`/hizmet-bolgeleri/${r.slug}/${m.slug}`}
                    className="inline-flex min-h-11 items-center rounded-full border border-white/12 bg-white/[0.05] px-4 text-sm text-white/85 transition-colors hover:border-white hover:bg-white hover:text-ink"
                  >
                    {m.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={`/hizmet-bolgeleri/${r.slug}`} className="inline-flex min-h-11 items-center gap-1 rounded-full px-4 text-sm font-semibold text-[#ff8a80] hover:text-white">
                  Tüm {r.count} mahalle <ArrowUpRight aria-hidden="true" className="size-4" />
                </Link>
              </li>
            </ul>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-7 sm:p-10">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/55">
              <Sparkles aria-hidden="true" className="size-4" /> Bu ilçede sık istenenler
            </p>
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {r.services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/hizmetler/${s.slug}`}
                    className="group flex min-h-14 items-center justify-between gap-3 rounded-2xl border border-white/8 bg-white/[0.04] px-4 text-sm font-medium transition-colors hover:border-white/25 hover:bg-white/[0.09]"
                  >
                    {s.title}
                    <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-white/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
