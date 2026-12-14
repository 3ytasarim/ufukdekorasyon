/** Doğrulanmamış işletme bilgisi yayınlanmaz; arayüz `verified` alanına bakar. */
export interface VerifiedValue<T> {
  value: T | null;
  verified: boolean;
}

export interface SiteSettings {
  businessName: string;
  legalName: VerifiedValue<string>;
  tagline: string;
  phone: VerifiedValue<string>;
  /** E.164 biçimi, + olmadan (wa.me için). */
  whatsapp: VerifiedValue<string>;
  email: VerifiedValue<string>;
  address: VerifiedValue<string>;
  workingHours: VerifiedValue<string>;
  serviceAreaSummary: VerifiedValue<string>;
  social: { label: string; href: string }[];
}

export type ServiceCategory = "alcipan" | "tavan" | "duvar" | "tadilat";

export type IconKey =
  | "wall"
  | "ceiling"
  | "layers"
  | "tv"
  | "slats"
  | "acoustic"
  | "stretch"
  | "paint"
  | "key"
  | "crown"
  | "light"
  | "arch"
  | "grid"
  | "panel";

export interface ServiceStep {
  title: string;
  text: string;
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  category: ServiceCategory;
  icon: IconKey;
  /** Kart ve menü özeti (1 cümle) */
  excerpt: string;
  /** Hizmet sayfası H1 altı giriş */
  lead: string;
  imageKey: string;
  featured?: boolean;
  /** SEO */
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  /** İçerik blokları */
  intro: string[];
  uses: string[];
  models?: { title: string; text: string }[];
  advantages: { title: string; text: string }[];
  process: ServiceStep[];
  priceFactors: string[];
  faq: ServiceFaq[];
  related: string[];
}

export interface District {
  slug: string;
  name: string;
  /** Bölge sayfası için ilçeye özgü kısa tanım (yapı stoku, karakter) */
  about: string;
  /** Komşu ilçeler (slug) */
  neighbours: string[];
  /** Öne çıkan hizmetler (slug) — ilçenin yapı stokuna göre */
  focus: string[];
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: "services" | "regions";
}
