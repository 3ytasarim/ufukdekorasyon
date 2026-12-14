import { districts } from "@/content/regions";
import { verified } from "@/lib/contact";
import { SITE_URL, absoluteUrl } from "@/lib/site";
import type { Service, ServiceFaq, SiteSettings } from "@/types/content";
import { BRAND, BRAND_LONG } from "./metadata";

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;

const areaServed = () => [
  { "@type": "City", name: "İstanbul" },
  ...districts.map((d) => ({ "@type": "AdministrativeArea", name: `${d.name}, İstanbul` })),
];

/** Organization + HomeAndConstructionBusiness — yalnız doğrulanmış iletişim alanları yazılır. */
export function organizationJsonLd(settings: SiteSettings) {
  const phone = verified(settings.phone);
  const email = verified(settings.email);
  const address = verified(settings.address);
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "HomeAndConstructionBusiness"],
    "@id": ORG_ID,
    name: BRAND_LONG,
    alternateName: BRAND,
    url: SITE_URL,
    logo: absoluteUrl("/images/brand/ufuk-logo.png"),
    image: absoluteUrl("/og-default.jpg"),
    description: "İstanbul Anadolu Yakası'nda alçıpan bölme duvar, asma tavan, TV ünitesi, duvar çıtalama, gergi tavan, alçı-boya ve anahtar teslim tadilat hizmetleri.",
    areaServed: areaServed(),
    knowsAbout: ["Alçıpan", "Asma tavan", "Gergi tavan", "Taşyünü tavan", "Duvar çıtalama", "Alçı sıva", "Boya badana", "Tadilat", "Dekorasyon"],
    ...(phone ? { telephone: phone } : {}),
    ...(email ? { email } : {}),
    ...(address ? { address: { "@type": "PostalAddress", streetAddress: address, addressLocality: "İstanbul", addressCountry: "TR" } } : {}),
    ...(settings.social.length ? { sameAs: settings.social.map((s) => s.href) } : {}),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID,
    url: SITE_URL,
    name: BRAND_LONG,
    inLanguage: "tr-TR",
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
  };
}

export function faqJsonLd(items: ServiceFaq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function serviceJsonLd(service: Service, opts: { path: string; area?: string; image?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.area ? `${opts.area} ${service.title}` : service.title,
    serviceType: service.title,
    description: service.seoDescription,
    url: absoluteUrl(opts.path),
    ...(opts.image ? { image: absoluteUrl(opts.image) } : {}),
    provider: { "@id": ORG_ID },
    areaServed: opts.area ? { "@type": "AdministrativeArea", name: `${opts.area}, İstanbul` } : areaServed(),
  };
}

export function serviceListJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, url: absoluteUrl(it.path) })),
  };
}

export function articleJsonLd(post: {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  publishedAt: Date | null;
  updatedAt: Date;
  authorName?: string | null;
  keywords?: string[];
  section?: string | null;
  imageAlt?: string | null;
  wordCount?: number;
  about?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(post.path) },
    url: absoluteUrl(post.path),
    ...(post.image
      ? { image: { "@type": "ImageObject", url: absoluteUrl(post.image), ...(post.imageAlt ? { caption: post.imageAlt } : {}) } }
      : {}),
    datePublished: post.publishedAt?.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    author: post.authorName ? { "@type": "Person", name: post.authorName } : { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    inLanguage: "tr-TR",
    ...(post.keywords?.length ? { keywords: post.keywords.join(", ") } : {}),
    ...(post.section ? { articleSection: post.section } : {}),
    ...(post.wordCount ? { wordCount: post.wordCount } : {}),
    ...(post.about?.length ? { about: post.about.map((name) => ({ "@type": "Service", name, provider: { "@id": ORG_ID } })) } : {}),
    isPartOf: { "@id": SITE_ID },
  };
}
