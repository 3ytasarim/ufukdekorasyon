import { Hammer, Layers, MessageSquareText, Ruler } from "lucide-react";
import { Commitments } from "@/components/sections/commitments";
import { Process } from "@/components/sections/process";
import { RegionsSection } from "@/components/sections/regions-section";
import { CtaBand } from "@/components/shared/cta-band";
import { PageHero } from "@/components/shared/page-hero";
import { Photo } from "@/components/ui/photo";
import { SectionHeading } from "@/components/ui/section-heading";
import { media } from "@/content/media";
import { serviceCategories, services } from "@/content/services";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: ["Hakkımızda: Alçıpan ve Tadilat Ekibi", "Hakkımızda"],
  description: "UFUK Tadilat ve Dekorasyon; İstanbul Anadolu Yakası'nda alçıpan, asma tavan, duvar çıtalama, boya ve anahtar teslim tadilat işleri yapan uygulama ekibidir.",
  path: "/hakkimizda",
});

const PRINCIPLES = [
  { icon: Ruler, t: "Önce ölçü, sonra fiyat", d: "Telefonda tahmini rakam yerine yerinde ölçü alır, işi görerek fiyatlandırırız." },
  { icon: MessageSquareText, t: "Yazılı ve kalem kalem", d: "Malzeme markası, profil kalınlığı, işçilik ve süre teklifte ayrı ayrı yazar." },
  { icon: Layers, t: "Tek ekip, tek muhatap", d: "Alçıpan, tavan, sıva-boya ve tadilat işlerini aynı ekip planlar; işler birbirini beklemez." },
  { icon: Hammer, t: "Temiz şantiye", d: "Mobilya ve zemin korunur, gün sonunda alan toplanır; teslimde moloz bırakılmaz." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Hakkımızda", path: "/hakkimizda" }]}
        eyebrow="UFUK Tadilat ve Dekorasyon"
        title="Duvardan tavana,"
        accent="tek ekip."
        lead="İstanbul Anadolu Yakası'nda ev ve işyerleri için alçıpan, asma tavan, dekoratif duvar, sıva-boya ve anahtar teslim tadilat işleri yapıyoruz."
        image={media.renovation}
      />

      <section className="container-page section-y grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <SectionHeading eyebrow="Ne yapıyoruz" title="Mekânı baştan planlayan" accent="uygulama ekibi" />
          <div className="mt-6 space-y-4 text-lead text-muted" data-reveal>
            <p>
              Bir salonun tavanını yenilemek, açık ofisi bölmelere ayırmak ya da bir daireyi baştan sona yenilemek… Hepsi aynı soruyla başlar: mekân nasıl kullanılacak? Işık, ses, depolama ve bütçe bu sorunun cevabına göre planlanır.
            </p>
            <p>
              {services.length} farklı hizmeti {Object.keys(serviceCategories).length} ana başlıkta topluyoruz. Her işte malzemeyi, sistemi ve uygulama sırasını önceden netleştiriyor; sürprizleri işin başında konuşuyoruz.
            </p>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-panel)]" data-reveal>
          <Photo asset={media.drywallMount} sizes="(min-width:1024px) 45vw, 100vw" />
          <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-3 py-1 text-xs text-white backdrop-blur">Temsili görsel</span>
        </div>
      </section>

      <section className="bg-cream section-y">
        <div className="container-page">
          <SectionHeading eyebrow="Çalışma ilkelerimiz" title="Söz verdiğimiz" accent="dört şey" />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map(({ icon: Icon, t, d }, i) => (
              <li key={t} data-reveal style={{ "--reveal-i": i } as React.CSSProperties} className="spotlight rounded-[var(--radius-card)] border border-border bg-surface p-6">
                <span className="grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary"><Icon aria-hidden="true" className="size-6" /></span>
                <h3 className="mt-5 text-h3 font-bold">{t}</h3>
                <p className="mt-2 text-muted">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Process />
      <Commitments />
      <RegionsSection />
      <CtaBand />
    </>
  );
}
