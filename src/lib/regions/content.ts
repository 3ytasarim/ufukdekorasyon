import { heightProfile, stockProfile, type BuildingStats, type Neighbourhood } from "./data";

/**
 * Mahalle/ilçe sayfaları için VERİYE DAYALI metin üretimi.
 * Her cümle İBB 2017 bina verisinden türetilir; uydurma proje / müşteri / yorum yoktur.
 */

const lastVowel = (w: string) => {
  const m = w.toLocaleLowerCase("tr").match(/[aeıioöuü](?=[^aeıioöuü]*$)/);
  return m?.[0] ?? "e";
};
const hardEnd = (w: string) => /[çfhkpsşt]$/i.test(w);

/** "Kadıköy" → "Kadıköy'de", "Tuzla" → "Tuzla'da", "Kartal" → "Kartal'da" */
export function loc(name: string) {
  const v = lastVowel(name);
  const back = "aıou".includes(v);
  const d = hardEnd(name) ? "t" : "d";
  return `${name}'${d}${back ? "a" : "e"}`;
}

/** Mahalle adına "Mahallesi" ekler (zaten ekli adlar hariç). */
export function mahalleLabel(name: string) {
  return /mahalle/i.test(name) ? name : `${name} Mahallesi`;
}

export const AGE_LABEL = ["1980 öncesi", "1980–2000", "2000 sonrası"] as const;
export const FLOOR_LABEL = ["1–4 katlı", "5–9 katlı", "10 kat ve üzeri"] as const;

const fmt = (n: number) => n.toLocaleString("tr-TR");

export function districtStatsText(name: string, s: BuildingStats & { count: number }) {
  return `İBB'nin 2017 mahalle bazlı bina verisine göre ${loc(name)} ${s.count} mahallede toplam ${fmt(s.total)} bina bulunuyor. Binaların %${s.agePct[0]}'i 1980 öncesinde, %${s.agePct[1]}'i 1980–2000 arasında, %${s.agePct[2]}'i 2000 sonrasında yapılmış; %${s.floorPct[0]}'i 1–4 katlı, %${s.floorPct[1]}'i 5–9 katlı.`;
}

export function neighbourhoodIntro(m: Neighbourhood, districtName: string) {
  const sp = stockProfile(m);
  const tone =
    sp === "eski"
      ? "yapı stokunun belirgin bir bölümü 1980 öncesine ait"
      : sp === "yeni"
        ? "binaların çoğunluğu 2000 sonrasında yapılmış"
        : "eski ve yeni binalar bir arada bulunuyor";
  return `${mahalleLabel(m.name)}, ${districtName} ilçesinde yer alıyor ve İBB 2017 verisine göre ${fmt(m.total)} binaya ev sahipliği yapıyor; ${tone}. Bu sayfada mahallenin yapı özelliklerine göre en çok ihtiyaç duyulan alçıpan, asma tavan ve tadilat uygulamalarını derledik.`;
}

export function neighbourhoodComparison(m: Neighbourhood, d: BuildingStats & { count: number }, districtName: string) {
  const parts: string[] = [];
  const diffOld = m.agePct[0] - d.agePct[0];
  if (Math.abs(diffOld) >= 8) {
    parts.push(
      diffOld > 0
        ? `1980 öncesi bina oranı (%${m.agePct[0]}) ${districtName} ortalamasının (%${d.agePct[0]}) üzerinde`
        : `1980 öncesi bina oranı (%${m.agePct[0]}) ${districtName} ortalamasının (%${d.agePct[0]}) altında`,
    );
  }
  const diffNew = m.agePct[2] - d.agePct[2];
  if (Math.abs(diffNew) >= 8) {
    parts.push(diffNew > 0 ? `2000 sonrası yapılaşma (%${m.agePct[2]}) ilçe geneline göre daha yoğun` : `2000 sonrası yapılaşma (%${m.agePct[2]}) ilçe geneline göre daha sınırlı`);
  }
  const diffHigh = m.floorPct[0] - d.floorPct[0];
  if (Math.abs(diffHigh) >= 10) {
    parts.push(diffHigh > 0 ? `az katlı (1–4 kat) bina oranı (%${m.floorPct[0]}) daha yüksek` : `orta ve yüksek katlı binaların payı ilçe ortalamasından fazla`);
  }
  if (!parts.length) return `Mahallenin bina yaşı ve kat dağılımı ${districtName} ortalamasına yakın.`;
  return `${districtName} geneliyle karşılaştırıldığında ${parts.join("; ")}.`;
}

/** Yapı profiline göre somut tadilat önerileri (hangi iş, neden). */
export function neighbourhoodAdvice(m: Neighbourhood): { title: string; text: string }[] {
  const sp = stockProfile(m);
  const hp = heightProfile(m);
  const out: { title: string; text: string }[] = [];
  if (sp === "eski") {
    out.push(
      { title: "Eğri tavanlara asma tavan", text: "Eski binalarda zamanla oluşan tavan çatlakları ve eğrilikler, yeniden sıva yerine alçıpan asma tavanla hızlı ve temiz biçimde giderilebilir." },
      { title: "Alçı sıva ile duvar düzeltme", text: "Kabaran boya, rötuşlu ve dalgalı duvarlarda boyadan önce alçı ve saten alçı ile düzlem kazandırmak boyanın ömrünü uzatır." },
      { title: "Tesisatı gizleyen kaplamalar", text: "Sonradan eklenen kablo ve boru hatları, alçıpan kaplama duvar ve tavanlarla gizlenebilir." },
    );
  } else if (sp === "yeni") {
    out.push(
      { title: "Teslim sonrası kişiselleştirme", text: "Yeni dairelerde gizli ışıklı tavan, TV ünitesi ve duvar çıtası gibi uygulamalarla standart teslim yüzeylere karakter kazandırılır." },
      { title: "Gizli ışık ve spot planı", text: "Mobilya yerleşimine göre planlanan spot ve LED bantlar, yeni dairelerde tavan boşluğu kullanılarak kolayca uygulanır." },
      { title: "Odayı yeniden bölmek", text: "Geniş salonları alçıpan bölme duvarla çalışma odası veya giyinme odasına dönüştürmek mümkündür." },
    );
  } else {
    out.push(
      { title: "Salon tavanı yenileme", text: "Kademeli veya gizli ışıklı asma tavanlar, farklı dönemlerden kalma dairelerde salonu tek hamlede yeniler." },
      { title: "TV duvarı ve depolama", text: "Alçıpan TV ünitesi kablo karmaşasını çözer, nişleriyle ek depolama sağlar." },
      { title: "Boya öncesi yüzey hazırlığı", text: "Doğru kazıma, tamir ve astar ile yapılan boya, yıllarca ilk günkü görünümünü korur." },
    );
  }
  if (hp === "yuksek") {
    out.push({ title: "Yüksek binalarda planlama", text: "Çok katlı binalarda malzeme taşıma, asansör kullanımı ve çalışma saatleri yönetimle önceden planlanır." });
  } else if (hp === "alcak") {
    out.push({ title: "Müstakil ve az katlı yapılar", text: "Az katlı binalarda çatı altı ve yüksek tavanlı alanlarda kartonpiyer, kasetli tavan gibi detaylar daha kolay uygulanır." });
  }
  return out;
}

export function neighbourhoodFaq(m: Neighbourhood, districtName: string) {
  const label = mahalleLabel(m.name);
  return [
    {
      q: `${label}'nde alçıpan ve asma tavan hizmeti veriyor musunuz?`,
      a: `Evet. ${districtName} ilçesine bağlı ${label} dahil Anadolu Yakası'nın 14 ilçesinde keşif ve uygulama yapıyoruz. Talebinizi teklif formundan veya WhatsApp'tan iletebilirsiniz.`,
    },
    {
      q: `${label}'nde tadilat fiyatı nasıl belirlenir?`,
      a: "Fiyat; uygulamanın metrekaresine, seçilen model ve malzemeye, aydınlatma ve ek detaylara, ayrıca binanın kat ve erişim koşullarına göre belirlenir. Keşif sonrası yazılı teklif hazırlanır.",
    },
    {
      q: "Eşyalı dairede çalışabiliyor musunuz?",
      a: "Evet. Eşyalar toplanıp örtülür, zeminler korunur ve oda oda ilerlenir; her gün sonunda çalışma alanı temizlenir.",
    },
  ];
}
