import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBand } from "@/components/shared/cta-band";
import { media } from "@/content/media";
import { districts } from "@/content/regions";
import { DATA_SOURCE, districtStats, listNeighbourhoods, neighbourhoodCount } from "@/lib/regions/data";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: ["Hizmet Bölgeleri: Anadolu Yakası İlçe ve Mahalleler", "Hizmet Bölgeleri"],
  description: "Kadıköy, Üsküdar, Ataşehir, Maltepe, Kartal, Pendik, Tuzla ve Anadolu Yakası'nın 14 ilçesinde alçıpan, asma tavan ve tadilat hizmeti. Tüm mahalle listesi.",
  path: "/hizmet-bolgeleri",
});

export default function RegionsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Hizmet Bölgeleri", path: "/hizmet-bolgeleri" }]}
        eyebrow={`14 ilçe · ${neighbourhoodCount()} mahalle`}
        title="İstanbul Anadolu Yakası"
        accent="hizmet bölgelerimiz."
        lead="Adalar'dan Şile'ye, Anadolu Yakası'nın tüm ilçe ve mahallelerinde keşif ve uygulama yapıyoruz. İlçenizi seçerek bölgenize özel bilgileri inceleyin."
        image={media.anadoluCoast}
      />
      <section className="container-page section-y" aria-label="İlçeler">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {districts.map((d, i) => {
            const st = districtStats(d.slug);
            const top = listNeighbourhoods(d.slug).sort((a, b) => a.rank - b.rank).slice(0, 4);
            return (
              <article key={d.slug} data-reveal style={{ "--reveal-i": i % 3 } as React.CSSProperties} className="spotlight group relative flex flex-col rounded-[var(--radius-card)] border border-border bg-surface p-6 transition-shadow hover:shadow-md">
                <div className="relative z-10 flex items-start justify-between gap-4">
                  <h2 className="font-display text-2xl font-extrabold tracking-[-0.03em]">
                    <Link href={`/hizmet-bolgeleri/${d.slug}`} className="after:absolute after:inset-0">{d.name}</Link>
                  </h2>
                  <span className="grid size-10 place-items-center rounded-full bg-primary-soft text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </span>
                </div>
                {st && <p className="relative z-10 mt-1 text-sm text-muted">{st.count} mahalle · {st.total.toLocaleString("tr-TR")} bina</p>}
                <p className="relative z-10 mt-4 line-clamp-3 flex-1 text-[0.9375rem] leading-relaxed text-muted">{d.about}</p>
                <p className="relative z-10 mt-5 flex flex-wrap gap-1.5">
                  {top.map((m) => (
                    <span key={m.slug} className="inline-flex items-center gap-1 rounded-full bg-cream px-2.5 py-1 text-xs text-foreground/80"><MapPin aria-hidden="true" className="size-3 text-primary" />{m.name}</span>
                  ))}
                </p>
              </article>
            );
          })}
        </div>
        <p className="mt-10 text-sm text-muted">
          Mahalle ve bina verileri: <a href={DATA_SOURCE.url} target="_blank" rel="noopener noreferrer" className="underline">{DATA_SOURCE.label}</a>.
        </p>
      </section>
      <CtaBand />
    </>
  );
}
