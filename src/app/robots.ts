import type { MetadataRoute } from "next";
import { SITE_INDEXABLE, SITE_URL, absoluteUrl } from "@/lib/site";

/**
 * Yayın öncesi (SITE_INDEXABLE !== "true") tüm tarayıcılara kapalı; sayfalardaki noindex ile birlikte çalışır.
 * Yayında: herkese açık, yalnız yönetim paneli ve API kapalı. AI tarayıcıları (GPTBot, ClaudeBot,
 * PerplexityBot, Google-Extended vb.) ayrıca engellenmez — GEO görünürlüğü için bilinçli tercih.
 */
export default function robots(): MetadataRoute.Robots {
  if (!SITE_INDEXABLE) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  // Parametreli form adresleri (/teklif-al?ilce=…) aynı sayfadır; taranmaları ilçe/hizmet sayfalarının sırasını geciktirir.
  const disallow = ["/admin", "/api", "/teklif-al?"];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      // Paylaşım görselleri WhatsApp/Facebook gibi botlara açık kalır; arama botları bunları sayfa gibi taramasın.
      { userAgent: ["Googlebot", "Bingbot"], allow: "/", disallow: [...disallow, "/og/"] },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: SITE_URL,
  };
}
