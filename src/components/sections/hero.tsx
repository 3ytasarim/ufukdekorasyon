import Link from "next/link";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { ArrowUpRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { ServiceIcon } from "@/components/ui/service-icon";
import { SplitWords } from "@/components/shared/split-words";
import { HeroRenderStage, HeroSlideControls, HeroSlidesProvider, type HeroSlide } from "@/components/sections/hero-slides";
import { media, sketchOf } from "@/content/media";
import { services } from "@/content/services";
import { neighbourhoodCount } from "@/lib/regions/data";

const SLIDES: HeroSlide[] = [
  { before: sketchOf(media.renderCove), asset: media.renderCove, label: "Gizli ışıklı asma tavan", href: "/hizmetler/led-gizli-isik-tavan" },
  { before: sketchOf(media.renderLinear), asset: media.renderLinear, label: "Lineer ışıklı alçıpan tavan", href: "/hizmetler/alcipan-asma-tavan" },
  { before: sketchOf(media.renderNiche), asset: media.renderNiche, label: "Işıklı niş ve asma tavan", href: "/hizmetler/asma-tavan-modelleri" },
  { before: sketchOf(media.renderTvWall), asset: media.renderTvWall, label: "TV duvarı ve lineer tavan", href: "/hizmetler/alcipan-tv-unitesi" },
];

const QUICK = ["alcipan-asma-tavan", "alcipan-bolme-duvar", "alcipan-tv-unitesi", "duvar-citalama", "gergi-tavan", "anahtar-teslim-tadilat"];

export function Hero({ whatsapp }: { whatsapp: string | null }) {
  const quick = QUICK.map((slug) => services.find((s) => s.slug === slug)).filter((s) => s !== undefined);
  return (
    <section className="container-page pt-4 sm:pt-6" aria-label="Giriş">
      <HeroSlidesProvider slides={SLIDES}>
        <div className="grid gap-8 lg:min-h-[calc(100svh-11rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-12">
          {/* Metin */}
          <div className="relative flex flex-col justify-center py-4 lg:py-10">
            <div aria-hidden="true" className="animate-drift pointer-events-none absolute -left-32 top-10 -z-10 size-[460px] rounded-full bg-[radial-gradient(circle,rgb(196_13_13/0.14),transparent_65%)] blur-2xl" />
            <p className="animate-rise mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface py-1.5 pl-1.5 pr-4 text-[0.8125rem] font-medium text-muted-foreground shadow-sm">
              <span className="rounded-full bg-ink px-2.5 py-0.5 text-[0.6875rem] font-bold uppercase tracking-wider text-white">İstanbul</span>
              Anadolu Yakası · 14 ilçe · {neighbourhoodCount()} mahalle
            </p>

            <h1 data-split className="is-visible text-[clamp(2.5rem,5.6vw,5.25rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-foreground">
              <SplitWords text="Önce tasarlarız," />
              <span className="text-accent">
                <SplitWords text="sonra milimetrik" offset={2} />
              </span>{" "}
              <SplitWords text="uygularız." offset={4} />
            </h1>

            <p className="animate-rise mt-6 max-w-xl text-lead text-muted-foreground [animation-delay:300ms]">
              Alçıpan asma tavan, gizli ışık, bölme duvar, TV ünitesi, duvar çıtası, gergi tavan ve anahtar teslim tadilat. Yerinde keşif, lazerle ölçü ve kalem kalem yazılı teklif.
            </p>

            <div className="animate-rise mt-8 flex flex-wrap gap-3 [animation-delay:420ms]">
              <ButtonLink href="/teklif-al" ring arrow>
                Ücretsiz Keşif İste
              </ButtonLink>
              {whatsapp ? (
                <ButtonLink href={whatsapp} variant="outline" external>
                  <WhatsAppIcon aria-hidden="true" className="size-4" /> WhatsApp&apos;tan yazın
                </ButtonLink>
              ) : (
                <ButtonLink href="/hizmetler" variant="outline">
                  Hizmetleri incele
                </ButtonLink>
              )}
            </div>

            <ul className="animate-rise mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground [animation-delay:520ms]">
              {["Ücretsiz keşif", "Yazılı teklif", "Temiz ve korumalı çalışma"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="grid size-5 place-items-center rounded-full bg-primary/10 text-primary">
                    <Check aria-hidden="true" className="size-3" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>

            <div className="animate-rise mt-6 [animation-delay:600ms]">
              <HeroSlideControls />
            </div>
          </div>

          {/* Render görsel kartı */}
          <div className="animate-rise relative [animation-delay:150ms]">
            <HeroRenderStage className="h-[min(72svh,560px)] rounded-[2rem] lg:h-full lg:min-h-[520px]" />
          </div>
        </div>
      </HeroSlidesProvider>

      {/* Hizmet kısayolları */}
      <nav aria-label="Öne çıkan hizmetler" className="mt-8">
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {quick.map((s, i) => (
            <li key={s.slug} className="animate-rise" style={{ animationDelay: `${650 + i * 60}ms` }}>
              <Link
                href={`/hizmetler/${s.slug}`}
                className="group flex min-h-16 items-center gap-3 rounded-2xl border border-border bg-surface px-3 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_16px_30px_-18px_rgb(196_13_13/0.5)]"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <ServiceIcon name={s.icon} className="size-5" />
                </span>
                <span className="text-sm font-semibold leading-tight">{s.shortTitle}</span>
                <ArrowUpRight aria-hidden="true" className="ml-auto size-4 shrink-0 text-muted-foreground/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary max-sm:hidden" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
