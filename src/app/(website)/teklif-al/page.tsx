import { CalendarCheck, ClipboardList, Clock, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/page-hero";
import { Photo } from "@/components/ui/photo";
import { featuredServices, services } from "@/content/services";
import { districts } from "@/content/regions";
import { media, mediaByKey } from "@/content/media";
import { getNeighbourhood, listNeighbourhoods } from "@/lib/regions/data";
import { buildMetadata } from "@/lib/seo/metadata";
import { QuoteForm } from "./quote-form";

export const metadata = buildMetadata({
  title: ["Ücretsiz Keşif ve Teklif Al", "Teklif Al"],
  description: "Alçıpan, asma tavan, duvar çıtalama, boya ve anahtar teslim tadilat için ücretsiz keşif isteyin. Formu 1 dakikada doldurun, sizi arayalım.",
  path: "/teklif-al",
});

export default async function QuotePage({ searchParams }: PageProps<"/teklif-al">) {
  const sp = await searchParams;
  const str = (v: string | string[] | undefined) => (typeof v === "string" ? v : undefined);
  const hizmet = str(sp.hizmet);
  const ilce = str(sp.ilce);
  const mahalle = str(sp.mahalle);
  // Mahalle adı slug'dan tahmin edilmez; gerçek veriden alınır
  const hood = ilce && mahalle ? getNeighbourhood(ilce, mahalle)?.name : undefined;

  return (
    <section className="container-page pb-20 pt-3">
      <div className="on-dark relative isolate overflow-hidden rounded-[var(--radius-panel)] bg-ink px-5 pb-10 pt-8 text-white sm:px-10 lg:px-14 lg:pb-14 lg:pt-10">
        <div className="absolute inset-0 -z-10">
          <Photo asset={media.planning} sizes="100vw" priority decorative className="opacity-30" />
          <div className="absolute inset-0 bg-[linear-gradient(100deg,rgb(14_14_14/0.96)_0%,rgb(14_14_14/0.85)_50%,rgb(14_14_14/0.7)_100%)]" />
        </div>
        <div aria-hidden="true" className="absolute -left-40 -top-40 -z-10 size-[520px] rounded-full bg-[radial-gradient(circle,rgb(196_13_13/0.35),transparent_65%)] blur-2xl" />
        <Breadcrumbs items={[{ name: "Teklif Al", path: "/teklif-al" }]} dark />
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div className="lg:pt-6">
            <p className="animate-rise inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
              <span aria-hidden="true" className="h-0.5 w-6 bg-primary" /> Ücretsiz keşif
            </p>
            <h1 className="animate-rise mt-5 text-page font-extrabold">
              İşinizi anlatın, <span className="text-accent">keşfe gelelim.</span>
            </h1>
            <p className="animate-rise mt-5 max-w-lg text-lead text-white/75 [animation-delay:120ms]">
              Üç kısa adımda bilgilerinizi paylaşın. Yerinde ölçü ve keşiften sonra malzeme ve iş kalemlerini ayrı ayrı gösteren yazılı teklif hazırlıyoruz.
            </p>
            <ul className="mt-10 space-y-4">
              {[
                { icon: CalendarCheck, t: "Yerinde ölçü ve keşif", d: "Uygun gün ve saatte adresinize geliyoruz." },
                { icon: ClipboardList, t: "Kalem kalem yazılı teklif", d: "Malzeme, işçilik ve süre ayrı ayrı belirtilir." },
                { icon: ShieldCheck, t: "Bilgileriniz güvende", d: "Yalnızca talebinizi yanıtlamak için kullanılır." },
                { icon: Clock, t: "Yaklaşık 1 dakika", d: "Formu doldurmak kısa sürer." },
              ].map(({ icon: Icon, t, d }) => (
                <li key={t} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/[0.08] text-[#ff7a6e] ring-1 ring-white/10">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span>
                    <span className="block font-semibold">{t}</span>
                    <span className="block text-sm text-white/65">{d}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative rounded-[1.75rem] bg-surface p-5 text-foreground shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] sm:p-9">
            <QuoteForm
              featured={featuredServices.slice(0, 6).map((s) => ({ slug: s.slug, title: s.shortTitle, image: mediaByKey(s.imageKey).src }))}
              services={services.map((s) => ({ slug: s.slug, title: s.title }))}
              districts={districts.map((d) => ({ slug: d.slug, name: d.name, hoods: listNeighbourhoods(d.slug).map((n) => n.name) }))}
              initial={{
                hizmet: services.some((s) => s.slug === hizmet) ? hizmet : undefined,
                ilce: districts.some((d) => d.slug === ilce) ? ilce : undefined,
                mahalle: hood,
                kaynak: "/teklif-al",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
