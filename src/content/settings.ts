import type { NavItem, SiteSettings } from "@/types/content";

/**
 * Site ayarları — gerçek değerler admin paneli > Site ayarları'ndan girilir.
 * `verified: false` olan alanlar arayüzde gösterilmez.
 * Yedek: .env (SITE_PHONE, WHATSAPP_NUMBER), o da yoksa işletmenin sabit numarası.
 */
export const siteSettings: SiteSettings = {
  businessName: "UFUK Tadilat ve Dekorasyon",
  legalName: { value: null, verified: false },
  tagline: "Alçıpan, asma tavan ve anahtar teslim tadilat",
  phone: { value: process.env.SITE_PHONE?.trim() || "+90 552 343 33 66", verified: true },
  whatsapp: { value: process.env.WHATSAPP_NUMBER?.trim() || "905523433366", verified: true },
  email: { value: null, verified: false },
  address: { value: null, verified: false },
  workingHours: { value: null, verified: false },
  serviceAreaSummary: { value: "İstanbul Anadolu Yakası", verified: true },
  social: [{ label: "Instagram", href: "https://www.instagram.com/ufuk_decoration/" }],
};

export const mainNav: NavItem[] = [
  { label: "Hizmetler", href: "/hizmetler", children: "services" },
  { label: "Hizmet Bölgeleri", href: "/hizmet-bolgeleri", children: "regions" },
  { label: "Hakkımızda", href: "/hakkimizda" },
  { label: "Blog", href: "/blog" },
  { label: "SSS", href: "/sik-sorulan-sorular" },
  { label: "İletişim", href: "/iletisim" },
];

export const legalNav: NavItem[] = [
  { label: "KVKK Aydınlatma Metni", href: "/kvkk-aydinlatma-metni" },
  { label: "Gizlilik Politikası", href: "/gizlilik-politikasi" },
  { label: "Çerez Politikası", href: "/cerez-politikasi" },
];
