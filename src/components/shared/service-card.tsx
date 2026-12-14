import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/photo";
import { ServiceIcon } from "@/components/ui/service-icon";
import { mediaByKey } from "@/content/media";
import { cn } from "@/lib/utils";
import type { Service } from "@/types/content";

/** Görselli hizmet kartı (hover'da görsel yakınlaşır, imleç ışığı). */
export function ServiceCard({ service, className, index = 0, href, large = false }: { service: Service; className?: string; index?: number; href?: string; large?: boolean }) {
  const img = mediaByKey(service.imageKey);
  return (
    <Link
      href={href ?? `/hizmetler/${service.slug}`}
      data-reveal
      style={{ "--reveal-i": index % 4 } as React.CSSProperties}
      className={cn(
        "spotlight group relative flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-border-strong hover:shadow-md",
        className,
      )}
    >
      <div className={cn("relative overflow-hidden bg-stone", large ? "aspect-[16/10]" : "aspect-[4/3]")}>
        <Photo asset={img} sizes={large ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1280px) 25vw, (min-width:640px) 50vw, 100vw"} className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]" />
        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
        <span className="absolute left-4 top-4 grid size-11 place-items-center rounded-xl bg-white/90 text-primary shadow-sm backdrop-blur">
          <ServiceIcon name={service.icon} className="size-5" />
        </span>
      </div>
      <div className="relative z-10 flex flex-1 flex-col p-6">
        <h3 className="font-display text-h3 font-bold text-foreground">{service.title}</h3>
        <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-muted">{service.excerpt}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
          Detayları incele
          <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
