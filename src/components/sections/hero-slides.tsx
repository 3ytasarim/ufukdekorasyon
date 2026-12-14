"use client";

import Link from "next/link";
import { createContext, useContext, useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/photo";
import type { MediaAsset } from "@/content/media";
import { cn } from "@/lib/utils";

export interface HeroSlide {
  /** Öncesi: aynı mekânın çizim hâli */
  before: MediaAsset;
  /** Bitmiş hâl */
  asset: MediaAsset;
  label: string;
  href: string;
}

const DURATION = 7000;

interface Ctx {
  slides: HeroSlide[];
  active: number;
  go: (i: number) => void;
  still: boolean;
}
const SlidesCtx = createContext<Ctx | null>(null);

function useSlides() {
  const ctx = useContext(SlidesCtx);
  if (!ctx) throw new Error("HeroSlides bağlamı yok");
  return ctx;
}

/** Slayt durumunu tutar; otomatik geçiş hareket azaltmada ve gizli sekmede durur. */
export function HeroSlidesProvider({ slides, children }: { slides: HeroSlide[]; children: React.ReactNode }) {
  const [active, setActive] = useState(0);
  const [hidden, setHidden] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const vis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => document.removeEventListener("visibilitychange", vis);
  }, []);

  useEffect(() => {
    if (reduced || hidden) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % slides.length), DURATION);
    return () => window.clearTimeout(t);
  }, [active, reduced, hidden, slides.length]);

  return <SlidesCtx.Provider value={{ slides, active, go: setActive, still: reduced || hidden }}>{children}</SlidesCtx.Provider>;
}

/**
 * Görsel kartı (öncesi/sonrası): her slayt önce aynı mekânın çizimiyle açılır; kırmızı çizgi
 * soldan sağa geçerken bitmiş hâl ortaya çıkar. Görseller temsilidir.
 */
export function HeroRenderStage({ className }: { className?: string }) {
  const { slides, active, still } = useSlides();
  const current = slides[active]!;
  return (
    <div className={cn("relative isolate overflow-hidden bg-[#e9e4dc]", className)}>
      {slides.map((s, i) => {
        const on = i === active;
        return (
          <div
            key={s.asset.src}
            aria-hidden={!on}
            className={cn("absolute inset-0 transition-opacity duration-700", on ? "z-10 opacity-100" : "z-0 opacity-0")}
          >
            <div className={cn("absolute inset-0", on && !still && "animate-render-settle")}>
              <Photo asset={s.asset} sizes="(min-width:1024px) 55vw, 100vw" priority={i === 0} />
            </div>
            {/* Öncesi (çizim) katmanı — çizgi geçerken silinir ve bitmiş hâl ortaya çıkar */}
            <div
              key={on && !still ? `before-${active}` : "before-idle"}
              aria-hidden="true"
              className={cn("absolute inset-0", on && !still ? "render-clay render-before" : "invisible")}
            >
              <Photo asset={s.before} sizes="(min-width:1024px) 55vw, 100vw" priority={i === 0} decorative />
            </div>
            {on && !still && (
              <span key={`line-${active}`} aria-hidden="true" className="render-scan">
                <span className="scan-tag scan-tag-left">Sonrası</span>
                <span className="scan-tag scan-tag-right">Çizim</span>
              </span>
            )}
          </div>
        );
      })}

      {/* Üst etiket */}
      <div className="absolute left-4 top-4 z-20 flex items-center gap-2 rounded-full bg-white/80 py-1.5 pl-2 pr-3.5 text-xs font-semibold text-ink shadow-sm backdrop-blur-md sm:left-5 sm:top-5">
        <span className="relative grid size-4 place-items-center">
          <span className="animate-pulse-ring absolute inset-0 rounded-full bg-primary/50" />
          <span className="relative size-1.5 rounded-full bg-primary" />
        </span>
        {still ? (
          "Sonrası"
        ) : (
          <span key={`ba-${active}`} className="ba-label relative inline-grid">
            <span className="ba-before col-start-1 row-start-1">Öncesi · Çizim</span>
            <span className="ba-after col-start-1 row-start-1">Sonrası</span>
          </span>
        )}
      </div>

      {/* Alt bilgi kartı */}
      <Link
        key={current.href}
        href={current.href}
        className="animate-caption-in group absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between gap-3 rounded-2xl bg-white/85 p-3 pl-4 text-ink shadow-[0_20px_40px_-20px_rgb(0_0_0/0.45)] backdrop-blur-xl sm:bottom-5 sm:left-5 sm:right-auto sm:min-w-72"
      >
        <span>
          <span className="block text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Temsili tasarım</span>
          <span className="block font-display text-base font-bold">{current.label}</span>
        </span>
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform group-hover:rotate-45">
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </span>
      </Link>
    </div>
  );
}

/** Slayt ilerleme çubukları. */
export function HeroSlideControls() {
  const { slides, active, go, still } = useSlides();
  return (
    <div className="flex items-center gap-1.5" role="group" aria-label="Hero görselleri">
      {slides.map((s, i) => (
        <button
          key={s.label}
          type="button"
          onClick={() => go(i)}
          aria-label={`${i + 1}. görsel: ${s.label}`}
          aria-current={i === active ? "true" : undefined}
          className="grid min-h-11 place-items-center px-0.5"
        >
          <span className="relative block h-1 w-9 overflow-hidden rounded-full bg-foreground/15 sm:w-12">
            <span
              key={i === active ? `on-${active}` : "off"}
              className={cn(
                "absolute inset-y-0 left-0 rounded-full bg-primary",
                i === active ? (still ? "w-full" : "animate-progress") : i < active ? "w-full opacity-40" : "w-0",
              )}
              style={i === active ? ({ "--progress-ms": `${DURATION}ms` } as React.CSSProperties) : undefined}
            />
          </span>
        </button>
      ))}
      <span className="ml-2 text-sm tabular-nums text-muted-foreground">
        {String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
      </span>
    </div>
  );
}
