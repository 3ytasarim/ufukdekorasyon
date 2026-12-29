import type { Metadata } from "next";
import { media } from "@/content/media";
import { SITE_INDEXABLE, absoluteUrl } from "@/lib/site";

/** Tek marka adı — title, OG, JSON-LD ve llms.txt aynı yazımı kullanır (entity tutarlılığı). */
export const BRAND = "UFUK Tadilat";
export const BRAND_LONG = "UFUK Tadilat ve Dekorasyon";
export const TITLE_SEPARATOR = " | ";
export const TITLE_MAX = 60;
export const LOCALE = "tr_TR";

/** Statik içerik son güncelleme tarihi (sitemap lastModified). */
export const CONTENT_UPDATED_AT = "2026-12-14";
/** İlçe ve mahalle sayfalarının son içerik güncellemesi. */
export const REGIONS_UPDATED_AT = "2026-12-29";

export interface SeoImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export const DEFAULT_OG_IMAGE: SeoImage = { src: "/og-default.jpg", alt: "UFUK Tadilat ve Dekorasyon — alçıpan, asma tavan ve tadilat", width: 1200, height: 630 };

/** Sayfa yolundan OG görsel adresi: "/" → "/og", "/hizmetler/x" → "/og/hizmetler/x". */
export function ogImagePath(pagePath: string) {
  const clean = (pagePath.split(/[?#]/)[0] ?? "/").replace(/\/+$/, "");
  return clean ? `/og${clean}` : "/og";
}

/** Aday başlıklardan ilkini seçer; marka eklenmiş hâli sınırı aşmıyorsa markayı ekler. */
export function fitTitle(candidates: string[], max = TITLE_MAX): string {
  for (const c of candidates) {
    const branded = `${c}${TITLE_SEPARATOR}${BRAND}`;
    if (branded.length <= max) return branded;
  }
  for (const c of candidates) if (c.length <= max) return c;
  return candidates[0] ?? BRAND;
}

/** Açıklamaya, sınırı aşmayan ilk ek cümleyi ekler. */
export function withSuffix(text: string, suffix: string | string[], max = 160): string {
  for (const s of Array.isArray(suffix) ? suffix : [suffix]) {
    const joined = `${text.trim()} ${s.trim()}`;
    if (joined.length <= max) return joined;
  }
  return text.trim();
}

export interface BuildMetadataInput {
  title: string | string[];
  absoluteTitle?: boolean;
  description: string;
  /** Kök göreli yol — self canonical olur (canonical verilmezse). */
  path: string;
  /** Mutlak veya kök göreli farklı canonical (ör. blog yazısında admin'den girilen). */
  canonical?: string | null;
  image?: SeoImage;
  type?: "website" | "article";
  publishedTime?: string | null;
  modifiedTime?: string | null;
  keywords?: string[];
  tags?: string[];
  noindex?: boolean;
}

export function buildMetadata(input: BuildMetadataInput): Metadata {
  const candidates = Array.isArray(input.title) ? input.title : [input.title];
  const title = input.absoluteTitle ? candidates[0] ?? BRAND : fitTitle(candidates);
  const image = input.image ?? DEFAULT_OG_IMAGE;
  // Her sayfanın kendi OG görseli: /og/<sayfa yolu> (sayfanın fotoğrafı + başlık + logo + telefon, 1200×630 JPEG)
  const ogImage = {
    url: absoluteUrl(ogImagePath(input.path)),
    alt: image.alt,
    width: 1200,
    height: 630,
    type: "image/jpeg",
  };
  const url = absoluteUrl(input.path);
  const canonical = input.canonical?.trim() || input.path;

  return {
    title: { absolute: title },
    description: input.description,
    ...(input.keywords?.length ? { keywords: input.keywords } : {}),
    alternates: { canonical },
    openGraph: {
      type: input.type ?? "website",
      locale: LOCALE,
      siteName: BRAND_LONG,
      url,
      title,
      description: input.description,
      images: [ogImage],
      ...(input.type === "article" && input.publishedTime ? { publishedTime: input.publishedTime } : {}),
      ...(input.type === "article" && input.modifiedTime ? { modifiedTime: input.modifiedTime } : {}),
      ...(input.type === "article" && input.tags?.length ? { tags: input.tags } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: input.description,
      images: [ogImage.url],
    },
    ...(input.noindex ? { robots: SITE_INDEXABLE ? { index: false, follow: true } : { index: false, follow: false } } : {}),
  };
}

export { media };
