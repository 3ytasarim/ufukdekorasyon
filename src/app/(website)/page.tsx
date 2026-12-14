import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/sections/marquee";
import { ServicesBento } from "@/components/sections/services-bento";
import { RoomShowcase } from "@/components/sections/room-showcase";
import { ROOMS } from "@/components/sections/rooms";
import { Commitments } from "@/components/sections/commitments";
import { Process } from "@/components/sections/process";
import { RegionsSection } from "@/components/sections/regions-section";
import { BlogTeaser } from "@/components/sections/blog-teaser";
import { CtaBand } from "@/components/shared/cta-band";
import { FaqList } from "@/components/shared/faq-list";
import { JsonLd } from "@/components/shared/json-ld";
import { SectionHeading } from "@/components/ui/section-heading";
import { generalFaq } from "@/content/faq";
import { services } from "@/content/services";
import { whatsappHref } from "@/lib/contact";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqJsonLd, serviceListJsonLd } from "@/lib/seo/jsonld";
import { getSiteSettings } from "@/server/settings";

export const revalidate = 300;

export const metadata = buildMetadata({
  title: "Alçıpan, Asma Tavan ve Tadilat | Anadolu Yakası | UFUK",
  absoluteTitle: true,
  description: "İstanbul Anadolu Yakası'nda alçıpan bölme duvar, asma tavan, TV ünitesi, duvar çıtalama, gergi tavan, alçı-boya ve anahtar teslim tadilat. Ücretsiz keşif, yazılı teklif.",
  path: "/",
  keywords: ["alçıpan", "asma tavan", "alçıpan tv ünitesi", "duvar çıtalama", "gergi tavan", "tadilat", "anadolu yakası tadilat"],
});

export default async function HomePage() {
  const settings = await getSiteSettings();
  return (
    <>
      <JsonLd data={serviceListJsonLd(services.map((s) => ({ name: s.title, path: `/hizmetler/${s.slug}` })))} />
      <JsonLd data={faqJsonLd(generalFaq.slice(0, 5))} />
      <Hero whatsapp={whatsappHref(settings)} />
      <div className="mt-12"><Marquee /></div>
      <ServicesBento />
      <RegionsSection />

      <section className="section-y border-t border-border bg-surface" aria-label="Mekâna göre uygulamalar">
        <div className="container-page">
          <SectionHeading eyebrow="Mekâna göre çözümler" title="Hangi odayı" accent="yeniliyorsunuz?" description="Her mekânın ihtiyacı farklıdır. Odanızı seçin, o alanda en çok tercih edilen uygulamaları ve ustamızın notunu görün." />
          <div className="mt-12">
            <RoomShowcase rooms={ROOMS} />
          </div>
        </div>
      </section>

      <Commitments />
      <Process />
      <BlogTeaser />

      <section className="container-page section-y" aria-label="Sık sorulan sorular">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="Sık sorulan sorular" title="Aklınızdaki" accent="sorular." description="Keşif, fiyatlandırma ve uygulama süreci hakkında en çok sorulanlar." />
            <Link href="/sik-sorulan-sorular" className="mt-8 inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary hover:underline">
              Tüm sorular <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <FaqList items={generalFaq.slice(0, 5)} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
