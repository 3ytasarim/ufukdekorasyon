import type { District } from "@/types/content";

/**
 * İstanbul Anadolu Yakası — 14 ilçe. Mahalle listesi İBB açık verisinden (lib/regions/data.ts).
 * `about` metinleri ilçenin genel yapı karakterine dayanır; doğrulanmamış iş/proje iddiası içermez.
 */
export const districts: District[] = [
  {
    slug: "adalar",
    name: "Adalar",
    about:
      "Büyükada, Heybeliada, Burgazada ve Kınalıada'dan oluşan Adalar'da yapı stokunun önemli bölümü ahşap ve kâgir eski köşklerden oluşur. Bu yapılarda ağır kırım yerine hafif kuru yapı sistemleri; alçıpan kaplama, asma tavan ve nefes alan boyalar daha uygun çözümler sunar. Malzeme ve ekip ulaşımı deniz yoluyla planlandığı için iş programı önceden netleştirilir.",
    neighbours: ["kartal", "maltepe", "pendik"],
    focus: ["alci-siva-ve-boya", "alcipan-asma-tavan", "stropiyer-kartonpiyer", "anahtar-teslim-tadilat"],
  },
  {
    slug: "atasehir",
    name: "Ataşehir",
    about:
      "Ataşehir; yüksek katlı konut siteleri, rezidanslar ve finans merkezi çevresindeki plaza ofisleriyle Anadolu Yakası'nın en yoğun yeni yapılaşma bölgelerinden biridir. Sitelerde gizli ışıklı alçıpan tavanlar, TV ünitesi ve duvar çıtası gibi dekoratif yenilemeler; ofislerde ise taşyünü ve metal asma tavanlar, alçıpan bölme duvarlarla yerleşim düzenlemeleri öne çıkar.",
    neighbours: ["kadikoy", "umraniye", "maltepe", "sancaktepe", "uskudar"],
    focus: ["alcipan-tv-unitesi", "duvar-citalama", "tasyunu-asma-tavan", "alcipan-bolme-duvar"],
  },
  {
    slug: "beykoz",
    name: "Beykoz",
    about:
      "Boğaz kıyısındaki yalılardan Kavacık ve Çubuklu'daki sitelere, iç kesimlerdeki köy yerleşimlerine kadar çok farklı yapı tiplerini barındıran Beykoz'da, bahçeli müstakil evler ve villalar önemli yer tutar. Geniş ve yüksek tavanlı mekânlarda kademeli asma tavan modelleri, kartonpiyer ve anahtar teslim villa yenilemeleri sık talep edilen işlerdendir.",
    neighbours: ["uskudar", "umraniye", "cekmekoy", "sile"],
    focus: ["asma-tavan-modelleri", "stropiyer-kartonpiyer", "anahtar-teslim-tadilat", "led-gizli-isik-tavan"],
  },
  {
    slug: "cekmekoy",
    name: "Çekmeköy",
    about:
      "Çekmeköy, son yıllarda hızla gelişen site projeleri ve doğayla iç içe müstakil yerleşimleriyle öne çıkar. Yeni teslim edilen dairelerde kişiselleştirme amaçlı gizli ışıklı tavan, TV ünitesi ve duvar çıtalama; eski yerleşimlerde ise alçı-boya ve komple daire yenileme talepleri yaygındır.",
    neighbours: ["umraniye", "sancaktepe", "beykoz", "sile"],
    focus: ["alcipan-tv-unitesi", "led-gizli-isik-tavan", "duvar-citalama", "alci-siva-ve-boya"],
  },
  {
    slug: "kadikoy",
    name: "Kadıköy",
    about:
      "Moda, Fenerbahçe, Caddebostan ve Göztepe gibi semtleriyle Kadıköy'de eski apartmanlar ile kentsel dönüşümle yenilenen binalar bir arada bulunur. Eski binalarda eğri tavanları düzelten asma tavanlar, alçı sıva ile duvar düzeltme ve komple daire yenileme; yeni binalarda ise dekoratif tavan ve TV duvarı uygulamaları öne çıkar. Kafe, mağaza ve ofis dekorasyonları da bölgede sık yapılan işlerdendir.",
    neighbours: ["uskudar", "atasehir", "maltepe"],
    focus: ["alcipan-asma-tavan", "alci-siva-ve-boya", "anahtar-teslim-tadilat", "alcipan-tv-unitesi"],
  },
  {
    slug: "kartal",
    name: "Kartal",
    about:
      "Sahil şeridindeki yenilenen konutlar, Yakacık ve Soğanlık çevresindeki yüksek katlı siteler ve kentsel dönüşüm projeleriyle Kartal hızla değişen bir ilçedir. Dönüşüm sonrası teslim edilen dairelerde gizli ışıklı tavan ve TV ünitesi, eski binalarda ise alçı-boya ve kapsamlı yenileme talepleri yaygındır.",
    neighbours: ["maltepe", "pendik", "sultanbeyli", "sancaktepe"],
    focus: ["led-gizli-isik-tavan", "alcipan-tv-unitesi", "alci-siva-ve-boya", "anahtar-teslim-tadilat"],
  },
  {
    slug: "maltepe",
    name: "Maltepe",
    about:
      "Bağdat Caddesi'nin uzantısındaki sahil semtlerinden iç kesimlerdeki konut bölgelerine kadar geniş bir alana yayılan Maltepe'de orta yaşlı apartmanlar ve yeni siteler bir aradadır. Salon tavan yenileme, alçıpan bölme ile oda oluşturma, alçı-boya ve dekoratif duvar uygulamaları bölgede sık talep edilen hizmetlerdendir.",
    neighbours: ["kadikoy", "atasehir", "kartal", "sancaktepe"],
    focus: ["alcipan-asma-tavan", "alcipan-bolme-duvar", "alci-siva-ve-boya", "duvar-citalama"],
  },
  {
    slug: "pendik",
    name: "Pendik",
    about:
      "Pendik; sahil kesimi, Kurtköy çevresindeki yeni konut ve iş alanları ile sanayi bölgelerini bir arada barındıran büyük bir ilçedir. Konutlarda asma tavan, TV ünitesi ve alçı-boya; Kurtköy ve sanayi çevresindeki ofis ve iş yerlerinde ise alçıpan bölme duvar, taşyünü ve metal asma tavan uygulamaları öne çıkar.",
    neighbours: ["kartal", "tuzla", "sultanbeyli", "sancaktepe"],
    focus: ["alcipan-asma-tavan", "alcipan-bolme-duvar", "tasyunu-asma-tavan", "alcipan-tv-unitesi"],
  },
  {
    slug: "sancaktepe",
    name: "Sancaktepe",
    about:
      "Sancaktepe, yeni yapılaşan site projeleri ve gelişen konut alanlarıyla genç bir ilçedir. Yeni dairelerde dekoratif tavan, gizli ışık, TV ünitesi ve duvar çıtası ile ev kişiselleştirme; eski yerleşimlerde ise boya ve komple yenileme işleri sık yapılır.",
    neighbours: ["umraniye", "cekmekoy", "sultanbeyli", "kartal", "maltepe", "atasehir", "pendik"],
    focus: ["alcipan-tv-unitesi", "led-gizli-isik-tavan", "duvar-citalama", "alci-siva-ve-boya"],
  },
  {
    slug: "sultanbeyli",
    name: "Sultanbeyli",
    about:
      "Sultanbeyli'de ağırlıklı olarak az katlı ve orta katlı konutlar bulunur; dönüşümle birlikte yeni apartmanlar da artmaktadır. Daire yenileme, alçı sıva ile duvar düzeltme, boya ve salon tavan uygulamaları bölgede öne çıkan işlerdir.",
    neighbours: ["sancaktepe", "pendik", "kartal"],
    focus: ["alci-siva-ve-boya", "alcipan-asma-tavan", "anahtar-teslim-tadilat", "alcipan-bolme-duvar"],
  },
  {
    slug: "sile",
    name: "Şile",
    about:
      "Karadeniz kıyısındaki Şile'de yazlıklar, müstakil evler ve köy yerleşimleri yapı stokunun büyük bölümünü oluşturur. Deniz havası ve nem nedeniyle ıslak hacimlerde suya dayanıklı alçıpan, nefes alan boyalar ve neme dayanıklı gergi tavanlar bu bölge için uygun çözümlerdir. Uzak mahallelerde iş programı ekip ve malzeme planına göre önceden netleştirilir.",
    neighbours: ["beykoz", "cekmekoy"],
    focus: ["alci-siva-ve-boya", "gergi-tavan", "anahtar-teslim-tadilat", "alcipan-asma-tavan"],
  },
  {
    slug: "tuzla",
    name: "Tuzla",
    about:
      "Tuzla; sahil ve marina çevresindeki konutlar, Aydınlı ve Orhanlı çevresindeki yeni siteler, tersane ve organize sanayi bölgeleriyle hem konut hem iş yeri ağırlıklı bir ilçedir. Evlerde alçıpan asma tavan ve TV ünitesi; fabrika ofisleri, idari binalar ve iş yerlerinde ise alçıpan bölme duvar, taşyünü ve metal asma tavan uygulamaları sık talep edilir.",
    neighbours: ["pendik"],
    focus: ["alcipan-bolme-duvar", "tasyunu-asma-tavan", "alcipan-asma-tavan", "alcipan-tv-unitesi"],
  },
  {
    slug: "umraniye",
    name: "Ümraniye",
    about:
      "Ümraniye, büyük konut siteleri, alışveriş merkezleri ve hızla büyüyen ofis bölgeleriyle Anadolu Yakası'nın en kalabalık ilçelerinden biridir. Konutlarda dekoratif tavan, TV ünitesi ve duvar çıtası; ofis ve mağazalarda ise alçıpan bölme duvar, taşyünü ve metal asma tavan, anahtar teslim iş yeri dekorasyonu öne çıkar.",
    neighbours: ["uskudar", "atasehir", "sancaktepe", "cekmekoy", "beykoz"],
    focus: ["alcipan-bolme-duvar", "tasyunu-asma-tavan", "alcipan-tv-unitesi", "duvar-citalama"],
  },
  {
    slug: "uskudar",
    name: "Üsküdar",
    about:
      "Tarihi dokusu, Boğaz kıyısındaki eski yapıları ve Altunizade, Acıbadem gibi yeni yapılaşma bölgeleriyle Üsküdar çok katmanlı bir ilçedir. Eski binalarda alçı sıva ile duvar düzeltme, kartonpiyer ve klasik tavan detayları; yeni konut ve ofislerde ise gizli ışıklı asma tavan ve bölme duvar uygulamaları yaygındır.",
    neighbours: ["kadikoy", "atasehir", "umraniye", "beykoz"],
    focus: ["alci-siva-ve-boya", "stropiyer-kartonpiyer", "alcipan-asma-tavan", "alcipan-bolme-duvar"],
  },
];

export const districtsBySlug = new Map(districts.map((d) => [d.slug, d]));

export function getDistrictBySlug(slug: string) {
  return districtsBySlug.get(slug) ?? null;
}
