import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/shared/json-ld";
import { SplitWords } from "@/components/shared/split-words";
import { Photo } from "@/components/ui/photo";
import type { MediaAsset } from "@/content/media";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { cn } from "@/lib/utils";

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ items, dark = false }: { items: Crumb[]; dark?: boolean }) {
  const all = [{ name: "Ana Sayfa", path: "/" }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(all)} />
      <nav aria-label="Sayfa konumu">
        <ol className={cn("flex flex-wrap items-center gap-1 text-sm", dark ? "text-white/65" : "text-muted")}>
          {all.map((c, i) => (
            <li key={c.path} className="flex items-center gap-1">
              {i > 0 && <ChevronRight aria-hidden="true" className="size-3.5 opacity-60" />}
              {i === all.length - 1 ? (
                <span aria-current="page" className={dark ? "text-white" : "text-foreground"}>
                  {c.name}
                </span>
              ) : (
                <Link href={c.path} className="inline-flex min-h-8 items-center hover:underline">
                  {c.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

/** İç sayfa başlığı: koyu, görselli yuvarlatılmış panel. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  accent,
  lead,
  image,
  credit,
  children,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  accent?: string;
  lead?: React.ReactNode;
  image?: MediaAsset;
  /** Görsel atfı (ör. Wikimedia Commons lisansı) */
  credit?: { label: string; href: string };
  children?: React.ReactNode;
}) {
  return (
    <section className="container-page pt-3">
      <div className="on-dark relative isolate overflow-hidden rounded-[var(--radius-panel)] bg-ink px-6 pb-12 pt-8 text-white sm:px-10 sm:pb-16 lg:px-14 lg:pb-20 lg:pt-10">
        {image && (
          <div className="absolute inset-0 -z-10">
            <Photo asset={image} sizes="100vw" priority decorative className={credit ? "animate-hero-zoom opacity-60" : "animate-hero-zoom opacity-45"} />
            <div className="absolute inset-0 bg-[linear-gradient(100deg,rgb(14_14_14/0.95)_0%,rgb(14_14_14/0.75)_45%,rgb(14_14_14/0.35)_100%)]" />
          </div>
        )}
        <div aria-hidden="true" className="absolute -right-32 -top-32 -z-10 size-[480px] rounded-full bg-[radial-gradient(circle,rgb(196_13_13/0.35),transparent_65%)] blur-2xl" />
        <Breadcrumbs items={crumbs} dark />
        <div className="mt-10 max-w-4xl lg:mt-16">
          {eyebrow && (
            <p className="animate-rise mb-5 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
              <span aria-hidden="true" className="h-0.5 w-6 bg-[#ff3b30]" />
              {eyebrow}
            </p>
          )}
          <h1 data-split className="is-visible text-page font-extrabold">
            <SplitWords text={title} />
            {accent && (
              <span className="text-accent">
                <SplitWords text={accent} offset={title.split(" ").length} />
              </span>
            )}
          </h1>
          {lead && <p className="animate-rise mt-6 max-w-2xl text-lead text-white/75 [animation-delay:200ms]">{lead}</p>}
          {children && <div className="animate-rise mt-8 [animation-delay:300ms]">{children}</div>}
        </div>
        {credit && (
          <p className="absolute bottom-3 right-4 max-w-[80%] truncate text-[0.6875rem] text-white/55">
            Fotoğraf:{" "}
            <a href={credit.href} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:text-white hover:underline">
              {credit.label}
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
