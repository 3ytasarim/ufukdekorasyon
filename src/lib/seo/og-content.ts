import "server-only";
import { districtPhotos } from "@/content/district-photos";
import { media, mediaByKey } from "@/content/media";
import { getDistrictBySlug } from "@/content/regions";
import { getServiceBySlug } from "@/content/services";
import { getNeighbourhood } from "@/lib/regions/data";
import { getPublishedPost } from "@/server/blog";

/** OG görselinde gösterilecek içerik. `image` kök göreli yoldur (/images/... veya /uploads/...). */
export interface OgContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
}

const HOME: OgContent = {
  eyebrow: "İstanbul · Anadolu Yakası",
  title: "Alçıpan, asma tavan ve anahtar teslim tadilat",
  subtitle: "Ücretsiz keşif · Yazılı teklif · 14 ilçe",
  image: media.renderCove.src,
};

const STATIC: Record<string, Omit<OgContent, "image"> & { image?: string }> = {
  hizmetler: { eyebrow: "Hizmetlerimiz", title: "Alçıpan, tavan ve dekorasyon hizmetleri", subtitle: "14 uygulama · Ücretsiz keşif", image: media.renderLinear.src },
  "hizmet-bolgeleri": { eyebrow: "Hizmet bölgeleri", title: "Anadolu Yakası'nın 14 ilçesinde", subtitle: "Tüm mahallelerde yerinde keşif", image: media.anadoluCoast.src },
  blog: { eyebrow: "Blog · Rehberler", title: "Alçıpan, asma tavan ve tadilat rehberleri", subtitle: "Model, süre ve fiyat etkenleri", image: media.renderNiche.src },
  hakkimizda: { eyebrow: "Hakkımızda", title: "Önce tasarlarız, sonra milimetrik uygularız", subtitle: "UFUK Tadilat ve Dekorasyon" },
  iletisim: { eyebrow: "İletişim", title: "Ücretsiz keşif için bize ulaşın", subtitle: "Telefon · WhatsApp · Teklif formu", image: media.renderTvWall.src },
  "teklif-al": { eyebrow: "Ücretsiz keşif", title: "Yerinde keşif ve yazılı teklif isteyin", subtitle: "Birkaç adımda talebinizi iletin", image: media.renderLinear.src },
  "sik-sorulan-sorular": { eyebrow: "Sık sorulan sorular", title: "Alçıpan ve tadilat hakkında merak edilenler", subtitle: "Süre, fiyat, malzeme ve süreç" },
  "gizlilik-politikasi": { eyebrow: "Yasal", title: "Gizlilik politikası", subtitle: "UFUK Tadilat ve Dekorasyon" },
  "cerez-politikasi": { eyebrow: "Yasal", title: "Çerez politikası", subtitle: "UFUK Tadilat ve Dekorasyon" },
  "kvkk-aydinlatma-metni": { eyebrow: "Yasal", title: "KVKK aydınlatma metni", subtitle: "UFUK Tadilat ve Dekorasyon" },
};

const districtImage = (slug: string) => (districtPhotos[slug] ? `/images/districts/${slug}.webp` : media.anadoluCoast.src);

/** Sayfa yolundan (ör. ["hizmet-bolgeleri","tuzla"]) OG içeriği üretir. Bilinmeyen yol → anasayfa içeriği. */
export async function ogContentFor(parts: string[]): Promise<OgContent> {
  const [a, b, c] = parts;
  if (!a) return HOME;

  if (a === "hizmetler" && b) {
    const s = getServiceBySlug(b);
    if (s) return { eyebrow: "Hizmet · Anadolu Yakası", title: s.title, subtitle: s.excerpt, image: mediaByKey(s.imageKey).src };
  }

  if (a === "hizmet-bolgeleri" && b) {
    const d = getDistrictBySlug(b);
    if (d && c) {
      const m = getNeighbourhood(d.slug, c);
      if (m) return { eyebrow: `${d.name} · İstanbul`, title: `${m.name} alçıpan, asma tavan ve tadilat`, subtitle: "Mahallenize ücretsiz keşif · Yazılı teklif", image: districtImage(d.slug) };
    }
    if (d) return { eyebrow: `${d.name} · İstanbul Anadolu Yakası`, title: `${d.name} alçıpan ustası, asma tavan ve tadilat`, subtitle: "Tüm mahallelerde ücretsiz keşif", image: districtImage(d.slug) };
  }

  if (a === "blog" && b && b !== "kategori" && b !== "etiket") {
    const post = await getPublishedPost(b).catch(() => null);
    if (post) return { eyebrow: "Rehber · UFUK Blog", title: post.title, subtitle: post.categoryTitle ?? "Alçıpan ve tadilat rehberi", image: post.coverSrc ?? media.renderNiche.src };
  }

  const st = STATIC[a];
  if (st) return { ...st, image: st.image ?? media.renderCove.src };
  return HOME;
}
