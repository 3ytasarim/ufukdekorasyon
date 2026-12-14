import Link from "next/link";
import { CtaBand } from "@/components/shared/cta-band";
import { FaqList } from "@/components/shared/faq-list";
import { PageHero } from "@/components/shared/page-hero";
import { generalFaq } from "@/content/faq";
import { services } from "@/content/services";
import { media } from "@/content/media";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: ["Sık Sorulan Sorular: Alçıpan, Asma Tavan, Tadilat", "Sık Sorulan Sorular"],
  description: "Alçıpan, asma tavan, gergi tavan, duvar çıtalama, boya ve tadilat hakkında en çok sorulan sorular: süre, fiyatı etkileyen etkenler, malzeme ve keşif süreci.",
  path: "/sik-sorulan-sorular",
});

export default function FaqPage() {
  // Genel sorular + her hizmetin ilk sorusu (tekrarsız)
  const seen = new Set(generalFaq.map((f) => f.q));
  const serviceFaq = services
    .map((s) => ({ s, f: s.faq[0] }))
    .filter((x): x is { s: (typeof services)[number]; f: NonNullable<(typeof x)["f"]> } => Boolean(x.f) && !seen.has(x.f!.q));
  return (
    <>
      <PageHero crumbs={[{ name: "Sık Sorulan Sorular", path: "/sik-sorulan-sorular" }]} eyebrow="SSS" title="Aklınızdaki" accent="sorular." lead="Keşif, süre, malzeme ve fiyatı etkileyen etkenler hakkında kısa ve net cevaplar." image={media.plastering} />
      <div className="container-page section-y grid gap-14 lg:grid-cols-[260px_minmax(0,1fr)]">
        <nav aria-label="Hizmete göre sorular" className="hidden lg:block">
          <div className="sticky top-[calc(var(--header-h)+1.5rem)]">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">Hizmete göre</p>
            <ul className="space-y-1 text-sm">
              {services.map((s) => (
                <li key={s.slug}><Link href={`/hizmetler/${s.slug}#sss`} className="block rounded-lg px-2 py-1.5 text-muted hover:bg-stone hover:text-foreground">{s.shortTitle}</Link></li>
              ))}
            </ul>
          </div>
        </nav>
        <div className="space-y-16">
          <section aria-labelledby="genel">
            <h2 id="genel" className="text-h2 font-extrabold">Genel <span className="text-accent">sorular</span></h2>
            <div className="mt-8"><FaqList items={[...generalFaq, ...serviceFaq.map((x) => x.f)]} /></div>
          </section>
          <p className="text-muted">
            Her hizmetin kendi sayfasında daha fazla soru var. Cevabını bulamadığınız bir soru için <Link href="/iletisim" className="font-semibold text-primary underline">bize yazın</Link>.
          </p>
        </div>
      </div>
      <CtaBand />
    </>
  );
}
