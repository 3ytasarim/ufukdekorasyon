import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServicesShowcase } from "@/components/sections/services-showcase";
import { mediaByKey, sketchOf } from "@/content/media";
import { services } from "@/content/services";

/** Hizmetlerimiz: tüm hizmetler etkileşimli vitrinde (öne çıkanlar başta). */
export function ServicesBento() {
  const ordered = [...services.filter((s) => s.featured), ...services.filter((s) => !s.featured)];
  const items = ordered.map((s) => ({
    slug: s.slug,
    title: s.title,
    shortTitle: s.shortTitle,
    excerpt: s.excerpt,
    icon: s.icon,
    image: mediaByKey(s.imageKey),
    sketch: sketchOf(mediaByKey(s.imageKey)),
  }));
  return (
    <section className="container-page section-y" aria-label="Hizmetlerimiz" id="hizmetler">
      <div className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow={`Hizmetlerimiz · ${services.length} uygulama`}
          title="Duvardan tavana, tek ekip"
          accent="tek muhatap."
          description="Alçıpan ve tavan sistemlerinden boya ve anahtar teslim tadilata kadar tüm iç mekân işlerini planlı, ölçülü ve temiz şekilde yürütüyoruz."
        />
        <Link href="/hizmetler" className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full border border-border-strong px-6 font-semibold hover:border-foreground/40">
          Tüm hizmetler <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
      <ServicesShowcase items={items} />
    </section>
  );
}
