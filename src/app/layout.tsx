import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { JsonLd } from "@/components/shared/json-ld";
import { SITE_INDEXABLE, SITE_URL, absoluteUrl } from "@/lib/site";
import { BRAND, BRAND_LONG, DEFAULT_OG_IMAGE, LOCALE } from "@/lib/seo/metadata";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo/jsonld";
import { getSiteSettings } from "@/server/settings";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-jakarta", display: "swap", weight: ["600", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `Alçıpan, Asma Tavan ve Tadilat | ${BRAND}`, template: `%s | ${BRAND}` },
  description: "İstanbul Anadolu Yakası'nda alçıpan bölme duvar, asma tavan, TV ünitesi, gergi tavan, alçı-boya ve anahtar teslim tadilat. Ücretsiz keşif ve yazılı teklif.",
  applicationName: BRAND_LONG,
  robots: SITE_INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
  verification: { google: "nRLbj0VaPdE3B_iY9ONr352fpZDaOMk5uiHOGH-4eE4" },
  openGraph: {
    type: "website",
    locale: LOCALE,
    siteName: BRAND_LONG,
    images: [{ url: absoluteUrl("/og"), alt: DEFAULT_OG_IMAGE.alt, width: 1200, height: 630, type: "image/jpeg" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf7" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0f10" },
  ],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();
  return (
    <html lang="tr" className={`${inter.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <head>
        {/* Kaydırma animasyonları yalnız JS varken etkin; JS yoksa içerik görünür kalır */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <JsonLd data={[organizationJsonLd(settings), websiteJsonLd()]} />
        {children}
      </body>
    </html>
  );
}
