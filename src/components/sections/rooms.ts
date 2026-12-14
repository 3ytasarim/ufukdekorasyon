import { media } from "@/content/media";
import type { Room } from "./room-showcase";

const svc = (slug: string, title: string) => ({ slug, title });

export const ROOMS: Room[] = [
  {
    id: "salon",
    name: "Salon ve oturma odası",
    kicker: "Konut / En çok talep edilen",
    summary: "Gizli ışıklı asma tavan, kablosuz görünen TV duvarı ve ahşap çıtalarla salon; evin en çok vakit geçirilen alanı olarak baştan tasarlanır.",
    image: { src: media.tvUnitWhite.src, alt: media.tvUnitWhite.alt },
    services: [svc("alcipan-asma-tavan", "Asma tavan"), svc("alcipan-tv-unitesi", "TV ünitesi"), svc("duvar-citalama", "Duvar çıtalama"), svc("led-gizli-isik-tavan", "Gizli ışık")],
    tip: "TV ünitesi ve tavan aydınlatmasını aynı anda planlamak, kablo ve ışık hatlarının tek seferde, kırımsız geçmesini sağlar.",
  },
  {
    id: "mutfak",
    name: "Mutfak ve yemek alanı",
    kicker: "Konut / Islak hacim",
    summary: "Mutfakta tezgâh üstü aydınlatma, davlumbaz kanalını gizleyen tavan ve neme dayanıklı yüzeylerle hem işlevsel hem şık bir alan elde edilir.",
    image: { src: media.kitchenModern.src, alt: media.kitchenModern.alt },
    services: [svc("alcipan-asma-tavan", "Asma tavan"), svc("gergi-tavan", "Gergi tavan"), svc("alci-siva-ve-boya", "Alçı ve boya"), svc("anahtar-teslim-tadilat", "Mutfak yenileme")],
    tip: "Mutfak tavanında suya dayanıklı levha ve silinebilir boya kullanmak, buhar ve yağ lekelerine karşı yüzeyin ömrünü uzatır.",
  },
  {
    id: "yatak",
    name: "Yatak odası",
    kicker: "Konut / Sessizlik ve sıcaklık",
    summary: "Yatak başı çıta veya akustik panel, dolaylı ışık veren tavan çerçevesi ve gerekirse giyinme odası için bölme duvar.",
    image: { src: media.slatTvWall.src, alt: media.slatTvWall.alt },
    services: [svc("duvar-citalama", "Yatak başı çıta"), svc("led-gizli-isik-tavan", "Gizli ışık"), svc("alcipan-bolme-duvar", "Giyinme odası bölmesi"), svc("stropiyer-kartonpiyer", "Kartonpiyer")],
    tip: "Yatak odasında sıcak beyaz (2700–3000K) dolaylı ışık, tavandaki spotlara göre daha dinlendirici bir ortam sağlar.",
  },
  {
    id: "ofis",
    name: "Ofis ve plaza katı",
    kicker: "Ticari / Hızlı kurulum",
    summary: "Toplantı ve yönetici odaları için ses yalıtımlı bölme duvarlar, akustik taşyünü tavan ve tesisata kolay erişim.",
    image: { src: media.officeCeiling.src, alt: media.officeCeiling.alt },
    services: [svc("alcipan-bolme-duvar", "Bölme duvar"), svc("tasyunu-asma-tavan", "Taşyünü tavan"), svc("metal-baffle-asma-tavan", "Metal / baffle tavan"), svc("anahtar-teslim-tadilat", "Ofis dekorasyonu")],
    tip: "Çalışma saatleri dışında ya da hafta sonu planlanan uygulamalar, ofisin çalışma düzenini aksatmadan ilerlemeyi sağlar.",
  },
  {
    id: "magaza",
    name: "Mağaza, kafe ve klinik",
    kicker: "Ticari / Marka deneyimi",
    summary: "Marka kimliğine uygun tavan formları, vitrin aydınlatması, dekoratif duvar kaplamaları ve hızlı teslim odaklı iş programı.",
    image: { src: media.geometricCeiling.src, alt: media.geometricCeiling.alt },
    services: [svc("asma-tavan-modelleri", "Konsept tavan"), svc("pvc-mermer-duvar-paneli", "Mermer görünümlü panel"), svc("led-gizli-isik-tavan", "Vitrin ışığı"), svc("alcipan-nis-ve-kemer", "Niş ve raf")],
    tip: "Ticari alanlarda açılış tarihine göre geriye doğru plan yapılır; uzun tedarik süreli malzemeler en başta sipariş edilir.",
  },
];
