import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/photo";
import { SectionHeading } from "@/components/ui/section-heading";
import { RegionsExplorer, type RegionItem } from "@/components/sections/regions-explorer";
import { media } from "@/content/media";
import { districts } from "@/content/regions";
import { services } from "@/content/services";
import { districtPhotos } from "@/content/district-photos";
import { districtStats, listNeighbourhoods, neighbourhoodCount } from "@/lib/regions/data";

function regionItems(): RegionItem[] {
  return districts.map((d) => {
    const stats = districtStats(d.slug);
    const top = [...listNeighbourhoods(d.slug)].sort((a, b) => a.rank - b.rank).slice(0, 12);
    return {
      slug: d.slug,
      name: d.name,
      about: d.about,
      count: stats?.count ?? 0,
      buildings: stats?.total ?? 0,
      agePct: stats?.agePct ?? [0, 0, 0],
      floorPct: stats?.floorPct ?? [0, 0, 0],
      photo: districtPhotos[d.slug]
        ? {
            src: `/images/districts/${d.slug}.webp`,
            alt: `${d.name}, İstanbul — ${districtPhotos[d.slug]!.title}`,
            credit: `${districtPhotos[d.slug]!.author} · ${districtPhotos[d.slug]!.license} · Wikimedia Commons`,
            source: districtPhotos[d.slug]!.source,
          }
        : null,
      top: top.map((m) => ({ slug: m.slug, name: m.name })),
      services: d.focus
        .map((slug) => services.find((s) => s.slug === slug))
        .filter((s) => s !== undefined)
        .map((s) => ({ slug: s.slug, title: s.title })),
    };
  });
}

export function RegionsSection() {
  return (
    <section aria-label="Hizmet bölgeleri" id="hizmet-bolgeleri" className="on-dark relative isolate overflow-hidden bg-ink text-white">
      <div className="mx-auto w-full max-w-[1760px] px-[clamp(1rem,0.2rem+3.2vw,4.5rem)] py-[clamp(4.5rem,3rem+6vw,9rem)]">
        <div className="absolute inset-0 -z-10">
          <Photo asset={media.anadoluCoast} sizes="100vw" decorative className="animate-slow-pan opacity-15" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(14_14_14/0.75),rgb(14_14_14/0.96))]" />
        </div>

        <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            dark
            eyebrow="Hizmet bölgeleri"
            title="Anadolu Yakası'nın"
            accent="her mahallesinde."
            description={`14 ilçe ve ${neighbourhoodCount()} mahallede keşif ve uygulama yapıyoruz. İlçenizi seçin; bölgenin yapı özetini, en yoğun mahallelerini ve orada en çok istenen işleri görün.`}
          />
          <Link href="/hizmet-bolgeleri" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/20 px-6 font-semibold hover:bg-white/10">
            Tüm bölgeler <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <RegionsExplorer regions={regionItems()} />

        <nav aria-label="İlçe sayfaları" className="mt-12 border-t border-white/10 pt-8">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/55">
            {districts.map((d) => (
              <li key={d.slug}>
                <Link href={`/hizmet-bolgeleri/${d.slug}`} className="inline-flex min-h-8 items-center hover:text-white">
                  {d.name} alçıpan ve tadilat
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
