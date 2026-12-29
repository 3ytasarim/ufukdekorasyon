import { heightProfile, stockProfile, type BuildingStats, type Neighbourhood } from "./data";
import { loc, pct } from "./content";

/**
 * İlçe sayfası için veriye dayalı, ilçeye özgü içerik blokları.
 * Cümleler İBB 2017 bina verisinden ve hizmet tanımlarından türetilir; uydurma proje, müşteri ya da yorum içermez.
 */

/** Hizmet → ilgili rehber (blog) yazısı. İç bağlantı için. */
export const SERVICE_GUIDE: Record<string, { slug: string; title: string }> = {
  "alcipan-asma-tavan": { slug: "alcipan-asma-tavan-nedir", title: "Alçıpan asma tavan nedir?" },
  "asma-tavan-modelleri": { slug: "asma-tavan-modelleri", title: "Asma tavan modelleri" },
  "led-gizli-isik-tavan": { slug: "gizli-isikli-asma-tavan-rehberi", title: "Gizli ışıklı asma tavan rehberi" },
  "alcipan-bolme-duvar": { slug: "alcipan-bolme-duvar-nasil-yapilir", title: "Alçıpan bölme duvar nasıl yapılır?" },
  "alcipan-tv-unitesi": { slug: "alcipan-tv-unitesi-modelleri", title: "Alçıpan TV ünitesi modelleri" },
  "duvar-citalama": { slug: "duvar-citalama-modelleri", title: "Duvar çıtalama modelleri" },
  "gergi-tavan": { slug: "gergi-tavan-barisol-nedir", title: "Gergi tavan (barisol) nedir?" },
  "tasyunu-asma-tavan": { slug: "tasyunu-asma-tavan-ofis", title: "Ofisler için taşyünü asma tavan" },
  "alci-siva-ve-boya": { slug: "alci-siva-saten-alci-farki", title: "Alçı sıva ile saten alçı farkı" },
  "anahtar-teslim-tadilat": { slug: "anahtar-teslim-daire-tadilati", title: "Anahtar teslim daire tadilatı" },
};

const join = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} ve ${xs.at(-1)}`);

/** Yapı stokuna göre hizmetin bu ilçede neden öne çıktığını anlatan cümle. */
function angle(slug: string, s: BuildingStats): string {
  const sp = stockProfile(s);
  const hp = heightProfile(s);
  const old = `${pct(s.agePct[0])} 1980 öncesine ait`;
  const fresh = `${pct(s.agePct[2])} 2000 sonrasında yapılmış`;
  switch (slug) {
    case "alcipan-asma-tavan":
    case "asma-tavan-modelleri":
      return sp === "eski"
        ? `Binaların ${old}; eski yapılarda eğri ya da çatlak tavanları düzeltmek ve tesisat geçişlerini gizlemek için asma tavan en temiz çözümdür.`
        : `Binaların ${fresh}; yeni dairelerde düz tavanı ışık bandı, kademe ya da nişle karakterli hâle getirmek için asma tavan sık tercih edilir.`;
    case "led-gizli-isik-tavan":
      return `Gizli ışık, tavanı alçaltmadan derinlik verir; ${hp === "yuksek" ? "yüksek katlı yeni konutların" : "ilçedeki"} salon ve yatak odalarında dolaylı aydınlatma için uygundur.`;
    case "alcipan-bolme-duvar":
      return `${hp === "alcak" ? "Az katlı binalarda" : "Apartman dairelerinde"} ek oda, giyinme odası ya da ofis bölmesi için birkaç günde biten, sonradan kolayca değiştirilebilen bir yöntemdir.`;
    case "alcipan-tv-unitesi":
      return sp === "yeni"
        ? `Binaların ${fresh}; yeni salonlarda kablo gizleyen, ışıklı nişli TV duvarı en çok istenen dekoratif işlerden biridir.`
        : `Salonu yenilerken kabloları gizleyen ışıklı TV duvarı, eski ve yeni binalarda aynı sistemle uygulanır.`;
    case "duvar-citalama":
      return `Çıtalama, sıva ve boya işine gerek bırakmadan duvara doku ve sıcaklık katar; kiracı değişiminde veya hızlı yenilemede tercih edilir.`;
    case "gergi-tavan":
      return `Gergi tavan kırıcı işçilik gerektirmez, tek günde takılır; ${sp === "eski" ? "eski binalarda kusurlu tavanları kapatmak" : "banyo ve mutfak gibi nemli alanlar"} için uygundur.`;
    case "tasyunu-asma-tavan":
      return `Ofis, mağaza ve depolarda taşyünü karo tavan; akustik konfor, kolay bakım ve tesisata erişim sağlar.`;
    case "alci-siva-ve-boya":
      return sp === "eski"
        ? `Binaların ${old}; eski duvarlarda kabaran boya ve çatlaklar için alçı sıva + saten alçı ile yüzeyi sıfırlamak kalıcı sonuç verir.`
        : `Yeni teslim dairelerde ve kiracı değişimlerinde saten alçı ve boya, duvarları pürüzsüz ve tek renk hâle getirir.`;
    case "stropiyer-kartonpiyer":
      return `Kartonpiyer ve stropiyer, ${hp === "alcak" ? "az katlı ve yüksek tavanlı" : "klasik çizgili"} mekânlarda tavan-duvar birleşimini zarif bir çerçeveyle tamamlar.`;
    case "anahtar-teslim-tadilat":
      return sp === "eski"
        ? `Binaların ${old}; eski dairelerde tavan, duvar, zemin ve tesisatı tek planla yenilemek süreyi ve maliyeti kısaltır.`
        : `Anahtar teslim tadilatta tavan, duvar ve dekoratif işler tek ekip ve tek takvimle yürür; daire yenilemede koordinasyon yükünü ortadan kaldırır.`;
    default:
      return `Keşifte binanızın yaşını, tavan yüksekliğini ve kullanım ihtiyacını birlikte değerlendirip en uygun sistemi öneriyoruz.`;
  }
}

export function districtServiceBlocks(
  districtName: string,
  s: BuildingStats,
  hoods: Neighbourhood[],
  items: { slug: string; title: string; excerpt: string }[],
) {
  const top = [...hoods].sort((a, b) => a.rank - b.rank).map((h) => h.name);
  return items.map((it, i) => {
    const near = top.slice(i % Math.max(1, top.length - 2), (i % Math.max(1, top.length - 2)) + 3);
    return {
      slug: it.slug,
      heading: `${districtName} ${it.title}`,
      text: `${it.excerpt} ${angle(it.slug, s)}${near.length ? ` ${join(near)} dahil ${loc(districtName)} tüm mahallelerde yerinde keşifle ölçü alıyoruz.` : ""}`,
      guide: SERVICE_GUIDE[it.slug] ?? null,
    };
  });
}

/** "X dekorasyon" aramasının karşılığı: mekâna göre hangi işler birlikte planlanır. */
export function districtDecorBlocks(districtName: string, s: BuildingStats) {
  const sp = stockProfile(s);
  return [
    {
      title: `${districtName} ev dekorasyonu`,
      text:
        sp === "eski"
          ? "Eski dairelerde önce yüzeyler düzeltilir: alçı sıva, saten alçı ve boya. Ardından salon ve yatak odasında asma tavan, çıta ya da kartonpiyerle mekân tamamlanır."
          : "Salonda gizli ışıklı tavan, TV duvarı ve duvar çıtası tek tasarım olarak planlanır; renk ve ışık sıcaklığı mobilyaya göre keşifte seçilir.",
      links: [["led-gizli-isik-tavan", "Gizli ışıklı tavan"], ["alcipan-tv-unitesi", "TV ünitesi"], ["duvar-citalama", "Duvar çıtalama"]],
    },
    {
      title: `${districtName} ofis ve mağaza dekorasyonu`,
      text: "Alçıpan bölme duvarla yerleşim kurulur, taşyünü ya da metal asma tavanla tesisat erişilebilir kalır. Çalışma saatleri iş yerinizin düzenine göre planlanır.",
      links: [["alcipan-bolme-duvar", "Bölme duvar"], ["tasyunu-asma-tavan", "Taşyünü tavan"], ["metal-baffle-asma-tavan", "Metal baffle tavan"]],
    },
    {
      title: `${districtName} komple tadilat ve dekorasyon`,
      text: "Tavan, duvar, boya ve dekoratif işler tek ekip ve tek takvimle yürür. Hangi işin ne zaman yapılacağı yazılı teklifte yer alır.",
      links: [["anahtar-teslim-tadilat", "Anahtar teslim tadilat"], ["alci-siva-ve-boya", "Alçı sıva ve boya"], ["pvc-mermer-duvar-paneli", "Mermer duvar paneli"]],
    },
  ] as { title: string; text: string; links: [string, string][] }[];
}

export function districtFaq(districtName: string, hoodCount: number, s: BuildingStats) {
  const sp = stockProfile(s);
  return [
    {
      q: `${loc(districtName)} alçıpan ustası bulmak için ne yapmalıyım?`,
      a: `Teklif formunu doldurmanız ya da WhatsApp'tan yazmanız yeterli. ${districtName} ilçesindeki ${hoodCount} mahallenin tamamında yerinde ücretsiz keşif yapıyor, ölçü ve malzeme seçeneklerini konuşup yazılı teklif veriyoruz.`,
    },
    {
      q: `${loc(districtName)} alçıpan ve asma tavan fiyatı neye göre değişir?`,
      a: "Metrekare, seçilen sistem (düz, kademeli, gizli ışıklı), plaka tipi (standart, suya dayanıklı, yangına dayanıklı), ışık bandı ve spot sayısı, saten alçı ve boya kapsamı ile kat/erişim durumu fiyatı belirler. Net fiyat keşif sonrası kalem kalem yazılı olarak verilir.",
    },
    {
      q: `${loc(districtName)} bir odanın asma tavanı ne kadar sürer?`,
      a: "Ortalama bir odada karkas ve plaka montajı genellikle 1–2 gün sürer; derz, saten alçı ve boyanın kuruması için toplamda 3–5 iş günü planlanır. Gizli ışıklı ve kademeli modellerde süre birkaç gün uzayabilir.",
    },
    {
      q: `${districtName} için ${sp === "eski" ? "eski binalarda" : "yeni dairelerde"} nelere dikkat ediyorsunuz?`,
      a:
        sp === "eski"
          ? "Eski binalarda tavan ve duvarların terazisini, nem ve çatlak durumunu, tesisat güzergâhını keşifte kontrol ediyoruz. Gerekirse askı aralıklarını sıklaştırıp suya dayanıklı plaka öneriyoruz."
          : "Yeni dairelerde mevcut aydınlatma ve klima hatlarını, perde ve TV konumunu keşifte planlıyor; ışık bandı ve nişleri mobilya yerleşimine göre konumlandırıyoruz.",
    },
    {
      q: `${loc(districtName)} dekorasyon işlerinde neler yapıyorsunuz?`,
      a: "Asma tavan, gizli ışık, alçıpan TV ünitesi, bölme duvar, duvar çıtalama, kartonpiyer, duvar paneli, alçı-boya ve anahtar teslim tadilat yapıyoruz. Tavan ve duvar tasarımını mobilya yerleşiminize göre planlıyoruz.",
    },
    {
      q: "Çalışma sırasında ev kirleniyor mu?",
      a: "Zemin ve eşyalar koruma örtüsüyle kapatılır, kesim işleri mümkün olduğunca tek noktada yapılır ve her gün sonunda alan süpürülür. İş tesliminde kaba temizlik yapılmış olarak bırakılır.",
    },
    {
      q: `${loc(districtName)} hangi mahallelere hizmet veriyorsunuz?`,
      a: `${districtName} ilçesine bağlı ${hoodCount} mahallenin tamamında hizmet veriyoruz. Mahalle listesini bu sayfada bulabilir, mahallenize özel yapı verisini ilgili sayfada görebilirsiniz.`,
    },
  ];
}
