import { ServiceCard } from "@/components/shared/service-card";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBand } from "@/components/shared/cta-band";
import { JsonLd } from "@/components/shared/json-ld";
import { SectionHeading } from "@/components/ui/section-heading";
import { media } from "@/content/media";
import { serviceCategories, services } from "@/content/services";
import { buildMetadata } from "@/lib/seo/metadata";
import { serviceListJsonLd } from "@/lib/seo/jsonld";
import type { ServiceCategory } from "@/types/content";

export const metadata = buildMetadata({
  title: ["Hizmetlerimiz: Alçıpan, Asma Tavan ve Tadilat", "Hizmetlerimiz"],
  description: "Alçıpan bölme duvar, asma tavan modelleri, TV ünitesi, duvar çıtalama, taşyünü ve gergi tavan, alçı-boya ve anahtar teslim tadilat hizmetlerimizin tamamı.",
  path: "/hizmetler",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={serviceListJsonLd(services.map((s) => ({ name: s.title, path: `/hizmetler/${s.slug}` })))} />
      <PageHero
        crumbs={[{ name: "Hizmetler", path: "/hizmetler" }]}
        eyebrow={`${services.length} uygulama · 4 uzmanlık alanı`}
        title="İç mekânınız için"
        accent="tüm çözümler."
        lead="Alçıpan ve tavan sistemlerinden dekoratif duvar kaplamalarına, boya ve anahtar teslim yenilemeye kadar her işi tek ekip ve tek iş programıyla yürütüyoruz."
        image={media.linearCeiling}
      />
      {(Object.keys(serviceCategories) as ServiceCategory[]).map((key, ci) => {
        const items = services.filter((s) => s.category === key);
        return (
          <section key={key} id={key} className={ci % 2 ? "section-y bg-cream" : "section-y"} aria-label={serviceCategories[key].title}>
            <div className="container-page">
              <SectionHeading eyebrow={`0${ci + 1} / ${serviceCategories[key].title}`} title={serviceCategories[key].title} description={serviceCategories[key].description} />
              <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {items.map((s, i) => (
                  <ServiceCard key={s.slug} service={s} index={i} />
                ))}
              </div>
            </div>
          </section>
        );
      })}
      <CtaBand />
    </>
  );
}
