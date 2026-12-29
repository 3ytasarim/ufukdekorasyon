import Link from "next/link";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { notFound } from "next/navigation";
import { ArrowUpRight, Building2, Lightbulb, MapPin } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBand } from "@/components/shared/cta-band";
import { FaqList } from "@/components/shared/faq-list";
import { JsonLd } from "@/components/shared/json-ld";
import { SITE_URL } from "@/lib/site";
import { ServiceCard } from "@/components/shared/service-card";
import { StatBars } from "@/components/shared/stat-bars";
import { ButtonLink } from "@/components/ui/button";
import { districtPhotoAsset } from "@/content/district-photos";
import { media } from "@/content/media";
import { getDistrictBySlug } from "@/content/regions";
import { services } from "@/content/services";
import { whatsappHref } from "@/lib/contact";
import { DATA_SOURCE, allNeighbourhoodParams, districtStats, getNeighbourhood, listNeighbourhoods, recommendedServices } from "@/lib/regions/data";
import { loc, mahalleLabel, neighbourhoodAdvice, neighbourhoodComparison, neighbourhoodFaq, neighbourhoodIntro } from "@/lib/regions/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { getSiteSettings } from "@/server/settings";

export const dynamicParams = false;
export const generateStaticParams = () => allNeighbourhoodParams();

export async function generateMetadata({ params }: PageProps<"/hizmet-bolgeleri/[ilce]/[mahalle]">) {
  const { ilce, mahalle } = await params;
  const d = getDistrictBySlug(ilce);
  const m = d && getNeighbourhood(ilce, mahalle);
  if (!d || !m) return {};
  return buildMetadata({
    title: [`${mahalleLabel(m.name)} Alçıpan ve Tadilat, ${d.name}`, `${mahalleLabel(m.name)} Alçıpan ve Tadilat`, `${m.name} Alçıpan ve Tadilat`],
    description: `${mahalleLabel(m.name)} (${d.name}) için alçıpan, asma tavan, TV ünitesi, alçı-boya ve tadilat. Mahallenin yapı stokuna göre öneriler, ücretsiz keşif.`,
    path: `/hizmet-bolgeleri/${d.slug}/${m.slug}`,
    image: media.anadoluCoast,
  });
}

export default async function NeighbourhoodPage({ params }: PageProps<"/hizmet-bolgeleri/[ilce]/[mahalle]">) {
  const { ilce, mahalle } = await params;
  const d = getDistrictBySlug(ilce);
  const m = d && getNeighbourhood(ilce, mahalle);
  const ds = d && districtStats(ilce);
  if (!d || !m || !ds) notFound();
  const settings = await getSiteSettings();
  const wa = whatsappHref(settings, { region: `${m.name}, ${d.name}` });
  const rec = recommendedServices(m).map((r) => services.find((s) => s.slug === r)).filter((x) => !!x).slice(0, 4);
  const others = listNeighbourhoods(d.slug).filter((x) => x.slug !== m.slug);
  const label = mahalleLabel(m.name);
  const path = `/hizmet-bolgeleri/${d.slug}/${m.slug}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `${m.name} (${d.name}) Alçıpan, Asma Tavan ve Tadilat`,
          serviceType: "Alçıpan, asma tavan ve tadilat",
          url: `${SITE_URL}${path}`,
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: {
            "@type": "Place",
            name: `${mahalleLabel(m.name)}, ${d.name}, İstanbul`,
            containedInPlace: { "@type": "AdministrativeArea", name: `${d.name}, İstanbul` },
          },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${m.name} hizmetleri`,
            itemListElement: rec.map((r) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: r.title, url: `${SITE_URL}/hizmetler/${r.slug}` },
            })),
          },
        }}
      />
      <PageHero
        crumbs={[{ name: "Hizmet Bölgeleri", path: "/hizmet-bolgeleri" }, { name: d.name, path: `/hizmet-bolgeleri/${d.slug}` }, { name: m.name, path }]}
        eyebrow={`${d.name} · İstanbul Anadolu Yakası`}
        title={`${m.name} alçıpan, asma tavan`}
        accent="ve tadilat."
        lead={neighbourhoodIntro(m, d.name)}
        image={districtPhotoAsset(d.slug, d.name)?.image ?? media.anadoluCoast}
        credit={districtPhotoAsset(d.slug, d.name)?.credit}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={`/teklif-al?ilce=${d.slug}&mahalle=${m.slug}`} ring arrow>Keşif iste</ButtonLink>
          {wa && <ButtonLink href={wa} variant="light" external><WhatsAppIcon aria-hidden="true" className="size-4" /> WhatsApp</ButtonLink>}
        </div>
      </PageHero>

      <section className="container-page section-y" aria-label={`${label} yapı bilgisi`}>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-h2 font-extrabold">{label} için <span className="text-accent">uygulama önerileri</span></h2>
            <p className="mt-5 leading-relaxed text-muted">{neighbourhoodComparison(m, ds, d.name)}</p>
            <ul className="mt-8 space-y-3">
              {neighbourhoodAdvice(m).map((a, i) => (
                <li key={a.title} data-reveal style={{ "--reveal-i": i } as React.CSSProperties} className="flex gap-4 rounded-[var(--radius-card)] border border-border bg-surface p-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary"><Lightbulb aria-hidden="true" className="size-5" /></span>
                  <div>
                    <h3 className="font-semibold">{a.title}</h3>
                    <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted">{a.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[var(--radius-panel)] border border-border bg-surface p-6 sm:p-8 lg:self-start">
            <p className="flex items-center gap-2 font-display text-lg font-bold"><Building2 aria-hidden="true" className="size-5 text-primary" /> {m.name} yapı stoku</p>
            <p className="mt-1 text-sm text-muted">{m.total.toLocaleString("tr-TR")} bina · {d.name} içinde bina sayısına göre {m.rank}. sırada</p>
            <StatBars title="Yapım yılı" labels={["1980 öncesi", "1980–2000", "2000 sonrası"]} values={m.agePct} compare={ds.agePct} compareLabel={`${d.name} ort.`} />
            <StatBars title="Kat sayısı" labels={["1–4 kat", "5–9 kat", "10+ kat"]} values={m.floorPct} compare={ds.floorPct} compareLabel={`${d.name} ort.`} />
            <p className="mt-6 text-xs text-muted">Kaynak: <a href={DATA_SOURCE.url} target="_blank" rel="noopener noreferrer" className="underline">{DATA_SOURCE.label}</a></p>
          </div>
        </div>
      </section>

      <section className="section-y bg-cream" aria-label="Önerilen hizmetler">
        <div className="container-page">
          <h2 className="text-h2 font-extrabold">{m.name} için <span className="text-accent">önerilen hizmetler</span></h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {rec.map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}
          </div>
        </div>
      </section>

      <section className="container-page section-y" aria-label="Sık sorulan sorular">
        <h2 className="text-h2 font-extrabold">Sık sorulan <span className="text-accent">sorular</span></h2>
        <div className="mt-8"><FaqList items={neighbourhoodFaq(m, d.name)} /></div>

        <div className="mt-14">
          <h2 className="font-display text-2xl font-extrabold tracking-[-0.03em]">{loc(d.name)} diğer mahalleler</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {others.map((o) => (
              <li key={o.slug}><Link href={`/hizmet-bolgeleri/${d.slug}/${o.slug}`} className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 text-sm hover:border-primary hover:text-primary"><MapPin aria-hidden="true" className="size-3 text-primary" />{o.name}</Link></li>
            ))}
          </ul>
          <Link href={`/hizmet-bolgeleri/${d.slug}`} className="mt-6 inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary hover:underline">{d.name} dekorasyon ve alçıpan <ArrowUpRight aria-hidden="true" className="size-4" /></Link>
        </div>
      </section>
      <CtaBand title={`${m.name} için`} accent="ücretsiz keşif." context={{ region: `${m.name}, ${d.name}` }} />
    </>
  );
}
