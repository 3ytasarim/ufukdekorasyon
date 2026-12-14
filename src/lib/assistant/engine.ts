import "server-only";
import { detectDistrict, detectService, norm, type Kb } from "./knowledge";
import type { AssistantReply, ChatTurn } from "./types";

/**
 * Kural tabanlı yedek motor — OpenAI anahtarı yoksa veya hata/zaman aşımı olursa devreye girer.
 * Aynı akışı (hizmet → ilçe → iletişim → WhatsApp) basit anahtar kelimelerle yürütür.
 */
export function ruleAnswer(message: string, history: ChatTurn[], kb: Kb): Omit<AssistantReply, "whatsappHref"> {
  const all = [...history.map((h) => h.text), message].join(" \n ");
  const t = norm(message);
  const service = detectService(all, kb);
  const district = detectDistrict(all, kb);
  const serviceTitle = kb.services.find((s) => s.slug === service)?.title;
  const districtName = kb.districts.find((d) => d.slug === district)?.name;
  const base = { ai: false, quick: [] as string[], links: [] as AssistantReply["links"], whatsappText: null };

  if (/7\s*\/?\s*24|gece|hafta sonu|pazar|calisma saat|kacta|acik mi/.test(t)) {
    const h = kb.facts.workingHours;
    return {
      ...base,
      stage: "chat",
      text: h
        ? `Çalışma saatlerimiz: ${h}. Keşif için uygun günü birlikte planlarız.`
        : "Çalışma saatlerimiz ve keşif günleri için ekibimiz size net bilgi verecek. Talebinizi iletirseniz en kısa sürede dönüş yapılır.",
      quick: ["Teklif almak istiyorum"],
    };
  }
  if (/fiyat|ucret|kac para|ne kadar|metrekare|m2/.test(t)) {
    const s = kb.services.find((x) => x.slug === service);
    return {
      ...base,
      stage: "chat",
      text: s
        ? `${s.title} fiyatını en çok şunlar belirler: ${s.factors.slice(0, 3).join("; ").toLocaleLowerCase("tr")}. Bu yüzden yerinde ölçü ve keşiften sonra kalem kalem yazılı teklif hazırlıyoruz.`
        : "Fiyat; ölçüye, seçilen malzeme ve modele ve işin kapsamına göre değişir. Yerinde ölçü ve keşiften sonra kalem kalem yazılı teklif hazırlıyoruz.",
      quick: ["Teklif almak istiyorum"],
      links: [{ label: "Teklif formu", href: "/teklif-al" }],
    };
  }

  const lastBot = norm([...history].reverse().find((h) => h.role === "assistant")?.text ?? "");
  const looksLikeContact = /[a-zçğıöşü]{2,}\s+[a-zçğıöşü]{2,}/i.test(message) && lastBot.includes("adiniz");

  if (looksLikeContact || (lastBot.includes("adiniz") && message.trim().length > 2)) {
    const text = buildWhatsappText(kb, serviceTitle, districtName, message.trim());
    return {
      ...base,
      stage: "handoff",
      text: "Teşekkürler! Mesajınızı hazırladım. Aşağıdaki butonla gönderebilirsiniz; ekibimiz keşif için en kısa sürede dönüş yapacak.",
      whatsappText: text,
    };
  }

  if (service && !district) {
    const s = kb.services.find((x) => x.slug === service);
    return {
      ...base,
      stage: "ask_location",
      text: `${s?.excerpt ?? ""} Doğru model ve malzeme için yerinde ölçü alıyoruz. İş hangi ilçede?`,
      links: s ? [{ label: s.title, href: `/hizmetler/${s.slug}` }] : [],
      quick: ["Kadıköy", "Ataşehir", "Maltepe", "Pendik"],
    };
  }
  if (district) {
    return {
      ...base,
      stage: "ask_contact",
      text: `${districtName} hizmet bölgemizde. Keşif için size dönüş yapabilmemiz adına adınızı ve soyadınızı yazar mısınız?`,
      links: [{ label: `${districtName} bölge sayfası`, href: `/hizmet-bolgeleri/${district}` }],
    };
  }
  return {
    ...base,
    stage: "chat",
    text: "Size nasıl yardımcı olabilirim? Yaptırmak istediğiniz işi (ör. asma tavan, bölme duvar, TV ünitesi, boya) ve ilçenizi yazarsanız yönlendireyim.",
    quick: ["Salona asma tavan", "Odayı alçıpanla bölmek", "TV ünitesi modelleri", "Fiyat nasıl belirleniyor?"],
  };
}

export function buildWhatsappText(kb: Kb, service?: string, district?: string, contact?: string) {
  return [
    `Merhaba, ${kb.settings.businessName} web sitesi üzerinden yazıyorum.`,
    service && `Hizmet: ${service}.`,
    district && `Bölge: ${district}.`,
    contact && `İletişim: ${contact}.`,
    "Bilgi ve teklif almak istiyorum.",
  ]
    .filter(Boolean)
    .join(" ");
}
