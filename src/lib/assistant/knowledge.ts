import "server-only";
import { generalFaq } from "@/content/faq";
import { districts } from "@/content/regions";
import { services } from "@/content/services";
import { verified } from "@/lib/contact";
import { getSiteSettings } from "@/server/settings";

/** Türkçe duyarlı sadeleştirme (ı/İ, aksanlar) — eşleştirme için. */
export const norm = (s: string) =>
  s.toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFKD").replace(/[̀-ͯ]/g, "");

export type Kb = Awaited<ReturnType<typeof loadKnowledge>>;

/** Asistanın dayanabileceği TEK bilgi kaynağı: sitenin kendi içeriği + yalnız doğrulanmış işletme bilgisi. */
export async function loadKnowledge() {
  const settings = await getSiteSettings();
  return {
    settings,
    services: services.map((s) => ({ slug: s.slug, title: s.title, excerpt: s.excerpt, factors: s.priceFactors.slice(0, 4) })),
    districts: districts.map((d) => ({ slug: d.slug, name: d.name })),
    faq: generalFaq,
    facts: {
      phone: verified(settings.phone),
      whatsapp: verified(settings.whatsapp),
      email: verified(settings.email),
      workingHours: verified(settings.workingHours),
      address: verified(settings.address),
    },
  };
}

export function kbContext(kb: Kb): string {
  const f = kb.facts;
  const unknown = "DOĞRULANMADI — kesin bilgi verme, ekibin teyit edeceğini söyle";
  return [
    `FİRMA: ${kb.settings.businessName} — İstanbul Anadolu Yakası'nda alçıpan, asma tavan, dekoratif duvar, sıva-boya ve anahtar teslim tadilat. Yaklaşım: yerinde ölçü ve keşif, kalem kalem yazılı teklif, tek ekip ile uygulama, temiz teslim.`,
    `HİZMET BÖLGESİ: yalnız İstanbul Anadolu Yakası ilçeleri (aşağıdaki liste). Avrupa Yakası için kesin söz verme; ekibin değerlendireceğini söyle.`,
    `ÇALIŞMA SAATLERİ: ${f.workingHours ?? unknown}`,
    `TELEFON: ${f.phone ?? unknown} | E-POSTA: ${f.email ?? unknown} | ADRES: ${f.address ?? "fiziksel adres bilgisi paylaşılmadı"}`,
    `FİYAT: Sabit fiyat ve m² fiyatı verilmez; ölçü, malzeme, model ve iş kapsamına göre keşif sonrası yazılı teklif hazırlanır.`,
    `HİZMETLER (slug | ad | özet | fiyatı etkileyenler):\n${kb.services.map((s) => `- ${s.slug} | ${s.title} | ${s.excerpt} | ${s.factors.join("; ")}`).join("\n")}`,
    `İLÇELER (slug | ad): ${kb.districts.map((d) => `${d.slug}|${d.name}`).join(", ")}`,
    `SSS:\n${kb.faq.map((q) => `S: ${q.q} C: ${q.a}`).join("\n")}`,
    `SAYFALAR: /hizmetler, /hizmetler/<slug>, /hizmet-bolgeleri, /hizmet-bolgeleri/<ilce-slug>, /teklif-al, /iletisim, /sik-sorulan-sorular, /blog`,
  ].join("\n\n");
}

const SERVICE_KEYWORDS: [string, string[]][] = [
  ["gergi-tavan", ["gergi", "barisol", "germe tavan"]],
  ["tasyunu-asma-tavan", ["tasyunu", "tas yunu", "akustik tavan", "ofis tavan", "60x60", "taşyünü"]],
  ["metal-baffle-asma-tavan", ["baffle", "metal tavan", "lineer metal"]],
  ["led-gizli-isik-tavan", ["gizli isik", "led", "spot", "isikli tavan"]],
  ["asma-tavan-modelleri", ["tavan modeli", "tavan modelleri", "kartonpiyerli tavan", "kasetli"]],
  ["alcipan-asma-tavan", ["asma tavan", "tavan", "kot farki", "kotlu tavan"]],
  ["alcipan-tv-unitesi", ["tv unitesi", "tv duvari", "televizyon", "tv unite"]],
  ["duvar-citalama", ["citalama", "cita", "lambri", "duvar paneli", "boiserie"]],
  ["pvc-mermer-duvar-paneli", ["mermer panel", "pvc panel", "mermer gorunum"]],
  ["stropiyer-kartonpiyer", ["stropiyer", "kartonpiyer", "kornis", "tavan supurgeligi"]],
  ["alcipan-nis-ve-kemer", ["nis", "kemer", "raf bosluk"]],
  ["alcipan-bolme-duvar", ["bolme", "ara duvar", "oda yapmak", "odayi bolmek", "alcipan duvar", "alcipan"]],
  ["alci-siva-ve-boya", ["boya", "siva", "macun", "badana", "catlak"]],
  ["anahtar-teslim-tadilat", ["anahtar teslim", "komple", "tadilat", "renovasyon", "tamirat", "yenileme"]],
];

export function detectService(text: string, kb: Kb): string | null {
  const t = norm(text);
  for (const [slug, words] of SERVICE_KEYWORDS) {
    if (words.some((w) => t.includes(norm(w))) && kb.services.some((s) => s.slug === slug)) return slug;
  }
  return null;
}

export function detectDistrict(text: string, kb: Kb): string | null {
  const t = ` ${norm(text).replace(/[^a-z0-9 ]/g, " ")} `;
  const sorted = [...kb.districts].sort((a, b) => b.name.length - a.name.length);
  for (const d of sorted) {
    if (t.includes(` ${norm(d.name)}`)) return d.slug;
  }
  return null;
}
