import Link from "next/link";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { notFound } from "next/navigation";
import { ArrowUpRight, Building2, MapPin } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBand } from "@/components/shared/cta-band";
import { FaqList } from "@/components/shared/faq-list";
import { JsonLd } from "@/components/shared/json-ld";
import { ServiceCard } from "@/components/shared/service-card";
import { StatBars } from "@/components/shared/stat-bars";
import { ButtonLink } from "@/components/ui/button";
import { districtPhotoAsset } from "@/content/district-photos";
import { media } from "@/content/media";
import { districts, getDistrictBySlug } from "@/content/regions";
import { services } from "@/content/services";
import { whatsappHref } from "@/lib/contact";
import { DATA_SOURCE, districtStats, listNeighbourhoods } from "@/lib/regions/data";
import { districtStatsText, loc } from "@/lib/regions/content";
import { districtDecorBlocks, districtFaq, districtServiceBlocks } from "@/lib/regions/district-content";
import { phoneLink } from "@/lib/contact";
import { BookOpen } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { getSiteSettings } from "@/server/settings";
import { SITE_URL } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => districts.map((d) => ({ ilce: d.slug }));

export async function generateMetadata({ params }: PageProps<"/hizmet-bolgeleri/[ilce]">) {
  const d = getDistrictBySlug((await params).ilce);
  if (!d) return {};
  const phone = phoneLink(await getSiteSettings());
  return buildMetadata({
    title: [`${d.name} Dekorasyon ve Alçıpan Ustası`, `${d.name} Dekorasyon ve Alçıpan`],
    description: `${d.name} dekorasyon ve alçıpan ustası: asma tavan, bölme duvar, TV ünitesi, boya ve anahtar teslim tadilat. Ücretsiz keşif, yazılı teklif.${phone ? ` ☎ ${phone.label}` : ""}`,
    path: `/hizmet-bolgeleri/${d.slug}`,
    image: media.anadoluCoast,
    keywords: [`${d.name} dekorasyon`, `${d.name} alçıpan`, `${d.name} alçıpan ustası`, `${d.name} alçıpancı`, `${d.name} asma tavan`, `${d.name} asma tavan ustası`, `${d.name} bölme duvar`, `${d.name} tv ünitesi`, `${d.name} tadilat`],
  });
}

export default async function DistrictPage({ params }: PageProps<"/hizmet-bolgeleri/[ilce]">) {
  const d = getDistrictBySlug((await params).ilce);
  if (!d) notFound();
  const st = districtStats(d.slug);
  const hoods = listNeighbourhoods(d.slug);
  const focus = d.focus.map((f) => services.find((s) => s.slug === f)).filter((x) => !!x);
  const settings = await getSiteSettings();
  const wa = whatsappHref(settings, { region: d.name });
  const path = `/hizmet-bolgeleri/${d.slug}`;
  const faq = st ? districtFaq(d.name, hoods.length, st) : [];
  const blocks = st ? districtServiceBlocks(d.name, st, hoods, focus) : [];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `${d.name} Dekorasyon, Alçıpan ve Tadilat Hizmetleri`,
          serviceType: "Dekorasyon, alçıpan, asma tavan ve tadilat",
          provider: { "@id": `${SITE_URL}/#organization` },
          url: `${SITE_URL}${path}`,
          areaServed: {
            "@type": "AdministrativeArea",
            name: `${d.name}, İstanbul`,
            containsPlace: hoods.map((m) => ({ "@type": "Place", name: `${m.name}, ${d.name}` })),
          },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${d.name} hizmetleri`,
            itemListElement: focus.map((f) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: `${d.name} ${f.title}`, url: `${SITE_URL}/hizmetler/${f.slug}` },
            })),
          },
        }}
      />
      <PageHero
        crumbs={[{ name: "Hizmet Bölgeleri", path: "/hizmet-bolgeleri" }, { name: d.name, path }]}
        eyebrow={`İstanbul Anadolu Yakası · ${hoods.length} mahalle`}
        title={`${d.name} dekorasyon,`}
        accent="alçıpan ve tadilat."
        lead={`${loc(d.name)} ev ve iş yerleri için alçıpan asma tavan, gizli ışıklı tavan, bölme duvar, TV ünitesi ve anahtar teslim yenileme. ${hoods.length} mahallenin tamamında ücretsiz keşif ve yazılı teklif.`}
        image={districtPhotoAsset(d.slug, d.name)?.image ?? media.anadoluCoast}
        credit={districtPhotoAsset(d.slug, d.name)?.credit}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={`/teklif-al?ilce=${d.slug}`} ring arrow>{d.name} için keşif iste</ButtonLink>
          {wa && <ButtonLink href={wa} variant="light" external><WhatsAppIcon aria-hidden="true" className="size-4" /> WhatsApp</ButtonLink>}
        </div>
      </PageHero>

      <section className="container-page section-y" aria-label={`${d.name} hakkında`}>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-h2 font-extrabold">{loc(d.name)} <span className="text-accent">tadilat ve dekorasyon</span></h2>
            <p className="mt-6 text-lg leading-relaxed text-foreground/85">{d.about}</p>
            {st && <p className="mt-5 leading-relaxed text-muted">{districtStatsText(d.name, st)}</p>}
            <p className="mt-5 leading-relaxed text-muted">
              Bu verilere göre ilçede hem eski binalarda yüzey ve tavan yenileme hem de yeni dairelerde dekoratif uygulamalar sık ihtiyaç duyulan işler arasında. Keşifte binanızın yaşını, tavan yüksekliğini ve kullanım ihtiyacını birlikte değerlendiriyoruz.
            </p>
          </div>
          {st && (
            <div className="rounded-[var(--radius-panel)] border border-border bg-surface p-6 sm:p-8">
              <p className="flex items-center gap-2 font-display text-lg font-bold"><Building2 aria-hidden="true" className="size-5 text-primary" /> {d.name} yapı stoku</p>
              <p className="mt-1 text-sm text-muted">{st.total.toLocaleString("tr-TR")} bina · {st.count} mahalle</p>
              <StatBars title="Yapım yılı" labels={["1980 öncesi", "1980–2000", "2000 sonrası"]} values={st.agePct} />
              <StatBars title="Kat sayısı" labels={["1–4 kat", "5–9 kat", "10+ kat"]} values={st.floorPct} />
              <p className="mt-6 text-xs text-muted">Kaynak: <a href={DATA_SOURCE.url} target="_blank" rel="noopener noreferrer" className="underline">{DATA_SOURCE.label}</a></p>
            </div>
          )}
        </div>
      </section>

      <section className="section-y bg-cream" aria-label="Öne çıkan hizmetler">
        <div className="container-page">
          <h2 className="text-h2 font-extrabold">{loc(d.name)} <span className="text-accent">öne çıkan hizmetler</span></h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {focus.map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}
          </div>
          <ul className="mt-8 flex flex-wrap gap-2">
            {services.filter((s) => !d.focus.includes(s.slug)).map((s) => (
              <li key={s.slug}><Link href={`/hizmetler/${s.slug}`} className="inline-flex min-h-10 items-center rounded-full border border-border bg-surface px-4 text-sm hover:border-primary hover:text-primary">{d.name} {s.shortTitle.toLocaleLowerCase("tr")}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      {st && (
        <section className="container-page section-y pb-0" aria-label={`${d.name} dekorasyon hizmetleri`}>
          <h2 className="text-h2 font-extrabold">{d.name} <span className="text-accent">dekorasyon hizmetleri</span></h2>
          <p className="mt-4 max-w-3xl text-muted">{loc(d.name)} ev, ofis ve mağazalar için tavan, duvar ve ışığı birlikte planlayan dekorasyon uygulamaları.</p>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {districtDecorBlocks(d.name, st).map((b) => (
              <article key={b.title} className="flex flex-col rounded-[var(--radius-panel)] border border-border bg-surface p-6 sm:p-8">
                <h3 className="font-display text-xl font-bold">{b.title}</h3>
                <p className="mt-3 leading-relaxed text-foreground/80">{b.text}</p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                  {b.links.map(([slug, label]) => (
                    <li key={slug}><Link href={`/hizmetler/${slug}`} className="inline-flex min-h-11 items-center rounded-full border border-border px-4 text-sm font-medium hover:border-primary hover:text-primary">{label}</Link></li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      )}

      {blocks.length > 0 && (
        <section className="container-page section-y" aria-label={`${d.name} alçıpan uygulamaları`}>
          <h2 className="text-h2 font-extrabold">{loc(d.name)} <span className="text-accent">alçıpan ve tavan uygulamaları</span></h2>
          <p className="mt-4 max-w-3xl text-muted">
            {d.name} ilçesinin yapı stokuna göre en çok ihtiyaç duyulan işler ve her birinde nasıl çalıştığımız. Tüm uygulamalarda keşif ücretsiz, teklif yazılıdır.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {blocks.map((b) => (
              <article key={b.slug} className="rounded-[var(--radius-panel)] border border-border bg-surface p-6 sm:p-8">
                <h3 className="font-display text-xl font-bold">{b.heading}</h3>
                <p className="mt-3 leading-relaxed text-foreground/80">{b.text}</p>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                  <Link href={`/hizmetler/${b.slug}`} className="inline-flex items-center gap-1 text-primary hover:underline">
                    Hizmet detayı <ArrowUpRight aria-hidden="true" className="size-4" />
                  </Link>
                  {b.guide && (
                    <Link href={`/blog/${b.guide.slug}`} className="inline-flex items-center gap-1.5 text-muted hover:text-primary">
                      <BookOpen aria-hidden="true" className="size-4" /> {b.guide.title}
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>

          <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Talep", "Formdan, telefonla ya da WhatsApp'tan işinizi kısaca anlatın."],
              ["Ücretsiz keşif", `${d.name} adresinizde ölçü alır, model ve malzemeyi birlikte seçeriz.`],
              ["Yazılı teklif", "Malzeme, işçilik ve süre kalem kalem yazılı olarak iletilir."],
              ["Uygulama ve teslim", "Korumalı ve temiz çalışma; kaba temizlikle teslim."],
            ].map(([t, x], i) => (
              <li key={t} className="rounded-2xl bg-cream p-6">
                <span className="font-display text-sm font-bold text-primary">0{i + 1}</span>
                <p className="mt-2 font-display text-lg font-bold">{t}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{x}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="container-page section-y" aria-label={`${d.name} mahalleleri`}>
        <h2 className="text-h2 font-extrabold">{d.name} <span className="text-accent">mahalleleri</span></h2>
        <p className="mt-4 max-w-2xl text-muted">{d.name} ilçesine bağlı {hoods.length} mahallenin tamamında hizmet veriyoruz. Mahallenizi seçerek yapı özelliklerine göre önerilerimizi görün.</p>
        <ul className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {hoods.map((m) => (
            <li key={m.slug}>
              <Link href={`${path}/${m.slug}`} className="group flex min-h-12 items-center justify-between gap-2 rounded-xl border border-border bg-surface px-3.5 text-[0.9375rem] transition-colors hover:border-primary">
                <span className="flex items-center gap-2"><MapPin aria-hidden="true" className="size-3.5 shrink-0 text-primary" />{m.name}</span>
                <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0 text-muted group-hover:text-primary" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page pb-8" aria-label="Sık sorulan sorular">
        <h2 className="text-h2 font-extrabold">{d.name} için <span className="text-accent">sık sorulanlar</span></h2>
        <div className="mt-8"><FaqList items={faq} /></div>
        <div className="mt-12">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">Komşu ilçeler</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {d.neighbours.map((n) => getDistrictBySlug(n)).filter((x) => !!x).map((n) => (
              <li key={n.slug}><Link href={`/hizmet-bolgeleri/${n.slug}`} className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border px-4 text-sm hover:border-primary hover:text-primary"><MapPin aria-hidden="true" className="size-3.5" />{n.name}</Link></li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title={`${d.name} için`} accent="ücretsiz keşif." context={{ region: d.name }} />
    </>
  );
}
