"use client";

import Link from "next/link";
import { useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/photo";
import { ServiceIcon } from "@/components/ui/service-icon";
import type { MediaAsset } from "@/content/media";
import type { IconKey } from "@/types/content";
import { cn } from "@/lib/utils";

export interface ShowcaseItem {
  slug: string;
  title: string;
  shortTitle: string;
  excerpt: string;
  icon: IconKey;
  image: MediaAsset;
  /** Çizim hâli (öncesi) */
  sketch: MediaAsset;
}

/**
 * Hizmet vitrini. Masaüstü: solda numaralı liste, sağda yapışkan görsel; satırın üzerine gelince
 * görsel önce çizim hâliyle gelir, tarama çizgisi geçerken bitmiş hâle döner. Mobil: yatay kaydırmalı görsel kartlar.
 */
export function ServicesShowcase({ items }: { items: ShowcaseItem[] }) {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const cur = items[active]!;

  return (
    <>
      {/* Masaüstü */}
      <div className="hidden gap-12 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <ol className="border-t border-border">
          {items.map((s, i) => {
            const on = i === active;
            return (
              <li key={s.slug} className="border-b border-border">
                <Link
                  href={`/hizmetler/${s.slug}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group relative flex items-start gap-5 py-5 pr-2 outline-offset-4"
                >
                  <span aria-hidden="true" className={cn("absolute inset-y-0 left-0 w-0.5 origin-top bg-primary transition-transform duration-500", on ? "scale-y-100" : "scale-y-0")} />
                  <span className={cn("w-8 pl-3 pt-1.5 font-mono text-xs tabular-nums transition-colors", on ? "text-primary" : "text-muted-foreground")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={cn(
                        "block font-display text-[1.65rem] font-bold leading-tight tracking-[-0.03em] transition-all duration-500",
                        on ? "translate-x-1 text-foreground" : "text-foreground/45 group-hover:text-foreground/70",
                      )}
                    >
                      {s.title}
                    </span>
                    <span
                      className={cn(
                        "grid transition-all duration-500 ease-[var(--ease-out)]",
                        on ? "mt-2 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <span className="overflow-hidden text-[0.9375rem] leading-relaxed text-muted-foreground">{s.excerpt}</span>
                    </span>
                  </span>
                  <span
                    className={cn(
                      "mt-1 grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-500",
                      on ? "rotate-0 border-primary bg-primary text-white" : "-rotate-45 border-border text-muted-foreground",
                    )}
                  >
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>

        <div className="relative">
          <div className="sticky top-28">
            <div className="relative isolate aspect-[4/5] max-h-[calc(100svh-9rem)] w-full overflow-hidden rounded-[2rem] bg-[#e9e4dc]">
              {items.map((s, i) => {
                const on = i === active;
                return (
                  <div key={s.slug} aria-hidden="true" className={cn("absolute inset-0 transition-opacity duration-500", on ? "z-10 opacity-100" : "z-0 opacity-0")}>
                    <div className={cn("absolute inset-0", on && !reduced && "animate-render-settle")}>
                      <Photo asset={s.image} sizes="(min-width:1024px) 46vw, 100vw" decorative />
                    </div>
                    <div
                      key={on && !reduced ? `c-${active}` : "c-idle"}
                      className={cn("absolute inset-0", on && !reduced ? "render-clay render-before render-fast" : "invisible")}
                    >
                      <Photo asset={s.sketch} sizes="(min-width:1024px) 46vw, 100vw" decorative />
                    </div>
                    {on && !reduced && (
                      <>
                        <span key={`l-${active}`} className="render-scan render-fast">
                          <span className="scan-tag scan-tag-left">Uygulama</span>
                          <span className="scan-tag scan-tag-right">Çizim</span>
                        </span>
                      </>
                    )}
                  </div>
                );
              })}
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-10 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
              <div key={cur.slug} className="animate-caption-in absolute inset-x-6 bottom-6 z-20 flex items-end justify-between gap-4 text-white">
                <div>
                  <span className="mb-3 grid size-11 place-items-center rounded-xl bg-white/15 backdrop-blur-md">
                    <ServiceIcon name={cur.icon} className="size-5" />
                  </span>
                  <p className="font-display text-2xl font-bold tracking-[-0.02em]">{cur.title}</p>
                </div>
                <span className="font-mono text-sm text-white/70 tabular-nums">
                  {String(active + 1).padStart(2, "0")}/{String(items.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobil / tablet: yatay kaydırma */}
      <ul className="-mx-[clamp(1rem,0.2rem+3.2vw,3.5rem)] flex snap-x snap-mandatory gap-3 overflow-x-auto px-[clamp(1rem,0.2rem+3.2vw,3.5rem)] scroll-px-[clamp(1rem,0.2rem+3.2vw,3.5rem)] pb-4 [scrollbar-width:none] lg:hidden">
        {items.map((s, i) => (
          <li key={s.slug} className="w-[78%] shrink-0 snap-start sm:w-[44%]">
            <Link href={`/hizmetler/${s.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-[#e9e4dc]">
              <Photo asset={s.image} sizes="(min-width:640px) 44vw, 78vw" decorative className="transition-transform duration-700 group-hover:scale-105" />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-white/85 px-2.5 py-1 font-mono text-xs font-semibold text-ink backdrop-blur">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="absolute inset-x-4 bottom-4 text-white">
                <span className="block font-display text-xl font-bold leading-tight">{s.title}</span>
                <span className="mt-1.5 line-clamp-2 block text-sm text-white/80">{s.excerpt}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
