/**
 * Görsel kütüphanesi. Şimdilik Unsplash Lisansı ile kullanılan TEMSİLİ görseller
 * (scripts/fetch-stock.mjs). Gerçek iş fotoğrafları geldiğinde aynı anahtarla değiştirilir.
 */
export interface MediaAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  focus?: string;
}

const s = (file: string, alt: string, width: number, height: number, focus?: string): MediaAsset => ({
  src: `/images/stock/${file}.webp`,
  alt,
  width,
  height,
  focus,
});

export const media = {
  heroLiving: s("modern-salon-asma-tavan-aydinlatma", "Gizli aydınlatmalı asma tavanı olan modern, sıcak tonlu salon", 1600, 2000, "50% 40%"),
  livingWindow: s("modern-salon-genis-pencere", "Geniş pencereli, sade çizgili modern oturma odası", 1600, 2000),
  drywallFrame: s("alcipan-bolme-duvar-metal-profil", "Metal profil karkas üzerine alçıpan levha montajı yapılan iç mekân", 1600, 2133, "50% 45%"),
  drywallMount: s("alcipan-karkas-montaj", "Koridorda kurulan alçıpan bölme duvar karkası", 1600, 1200),
  siteTools: s("tadilat-santiyesi-merdiven-alet", "Tadilat sırasında merdiven ve el aletlerinin bulunduğu oda", 1600, 2399),
  linearCeiling: s("lineer-aydinlatmali-asma-tavan-koridor", "Lineer aydınlatma çizgileri olan beyaz asma tavan", 1600, 1067),
  geometricCeiling: s("ahsap-geometrik-tavan-lobi", "Geometrik formlu dekoratif asma tavan uygulaması", 1600, 1538),
  cofferCeiling: s("kasetli-ahsap-tavan-aydinlatma", "Kasetli tavan ve ortasında sarkan avize", 1600, 1067),
  tvUnitWhite: s("beyaz-tv-unitesi-modern-salon", "Aydınlatmalı nişleri olan beyaz TV ünitesi duvarı", 1600, 1067),
  tvWall: s("modern-salon-tv-duvari", "Modern salonda düz çizgili TV duvarı ve raf nişleri", 1600, 1067),
  slatTvWall: s("ahsap-citali-tv-duvari", "Dikey ahşap çıtalı duvar önünde duvara monte televizyon", 1600, 838),
  slatClose: s("ahsap-cita-duvar-yakin", "Dikey ahşap duvar çıtalarının yakın görünümü", 1600, 1065),
  acousticCeiling: s("tasyunu-plaka-tavan-ofis", "Ofiste kare plakalı asma tavan ve gömme aydınlatma", 1600, 2400, "50% 30%"),
  officeCeiling: s("bos-ofis-tavan", "Boş ofis katında taşyünü plakalı asma tavan", 1600, 1087),
  roundCeiling: s("dairesel-tavan-modern-ic-mekan", "Dairesel formlu tavanı olan aydınlık modern iç mekân", 1600, 2196, "50% 30%"),
  plastering: s("alci-siva-mala-uygulama", "Mala ile duvara alçı sıva uygulanması", 1600, 1067),
  rollerPaint: s("rulo-ile-duvar-boyama", "Rulo ile beyaz duvarın boyanması", 1600, 1200),
  paintingLight: s("acik-renk-duvar-boyama", "Açık renkli iç duvarın rulo ile boyanması", 1600, 1073),
  kitchenReno: s("mutfak-tadilat-sureci", "Tadilat sürecinde korumaya alınmış mutfak dolapları", 1600, 1067),
  kitchenModern: s("modern-beyaz-mutfak-ada", "Tadilat sonrası adalı, aydınlık beyaz mutfak", 1600, 1067),
  chandelierLiving: s("avizeli-salon-kartonpiyer", "Yüksek tavanlı salonda dekoratif sarkıt aydınlatma", 1600, 2400, "50% 25%"),
  office: s("modern-ofis-ic-mekan", "Açık tavanlı modern ofis çalışma alanı", 1600, 1067),
  renovation: s("ev-tadilati-kirim-sureci", "Kırım ve yenileme aşamasındaki ev tadilatı", 1600, 1065),
  planning: s("proje-cizimi-inceleme", "Uygulama öncesi proje çizimini inceleyen usta", 1600, 2133, "50% 30%"),
  kadikoyModa: s("kadikoy-moda-iskelesi", "Kadıköy Moda İskelesi ve sahil", 1600, 1068),
  // Hero slaytları (render tarzı temsili görseller)
  renderCove: s("render-gizli-isikli-cerceve-asma-tavan", "Gizli ışıklı çerçeve asma tavanı olan geniş, modern salon tasarımı", 1600, 1280, "50% 40%"),
  renderLinear: s("render-lineer-isikli-tavan-salon", "Tavanında lineer LED hatları bulunan modern salon tasarımı", 1600, 1200, "40% 40%"),
  renderNiche: s("render-isikli-nis-asma-tavan-oturma", "Işıklı nişleri ve gömme spotları olan oturma alanı tasarımı", 1600, 889),
  renderTvWall: s("render-lineer-isik-tv-duvari", "Lineer ışıklı tavan ve ahşap kaplamalı TV duvarı tasarımı", 1600, 1200, "60% 50%"),
  heroCove: s("gizli-isikli-kartonpiyerli-salon-tavani", "Gizli ışıklı kademeli alçıpan asma tavanı olan geniş modern salon", 1600, 900, "50% 35%"),
  heroTvWall: s("led-aydinlatmali-tv-duvari-salon", "Gizli LED aydınlatmalı alçıpan TV duvarı ve geniş pencereli salon", 1600, 1067),
  heroCurve: s("kavisli-alcipan-tavan-gizli-isik", "Kavisli alçıpan tavan ve sıcak tonlu gizli ışık detayı", 1600, 2400, "50% 30%"),
  heroMarble: s("genis-salon-asma-tavan-mermer-zemin", "Mermer zeminli geniş salonda çerçeve tipi asma tavan", 1600, 1067, "50% 40%"),
  // Blog kapakları
  blogCurvedWhite: s("kavisli-beyaz-asma-tavan-modeli", "Kavisli beyaz asma tavan modeli ve gömme spotlar", 1600, 1067),
  blogDrywallSite: s("alcipan-tavan-montaj-santiye", "Alçıpan levhaların monte edildiği geniş tadilat alanı", 1600, 1068),
  blogSpotCeiling: s("spot-aydinlatmali-kasetli-tavan", "Spot aydınlatmalı kasetli tavan detayı", 1600, 2400, "50% 40%"),
  blogStretchRound: s("yuvarlak-gergi-tavan-led", "Ortası aydınlatmalı yuvarlak gergi tavan uygulaması", 1600, 2400, "50% 40%"),
  blogSteelStud: s("alcipan-bolme-duvar-celik-profil", "Çelik profil karkaslı alçıpan bölme duvar montajı", 1600, 2133, "50% 45%"),
  blogNicheTv: s("nisli-alcipan-tv-unitesi", "Nişli ve aydınlatmalı alçıpan TV ünitesi bulunan salon", 1600, 1333),
  blogSlatWall: s("dikey-ahsap-cita-duvar-sari-koltuk", "Dikey ahşap çıtalı duvar önünde sarı koltuk", 1600, 957),
  blogOfficeCeiling: s("ofis-60x60-tasyunu-tavan", "Ofiste 60x60 taşyünü plakalı asma tavan ve gömme armatürler", 1600, 1067),
  blogBathroom: s("banyo-tavan-aydinlatma-dus", "Gizli aydınlatmalı banyo tavanı ve duş alanı", 1600, 2400, "50% 35%"),
  blogPaintPrep: s("boya-rulosu-tepsi-duvar-hazirligi", "Boya tepsisi ve rulo ile duvar boyası hazırlığı", 1600, 1067),
  blogRenoProgress: s("daire-tadilati-devam-eden-is", "Malzemeleri ve aletleriyle devam eden daire tadilatı", 1600, 1200),
  anadoluCoast: s("istanbul-anadolu-yakasi-sahil", "İstanbul Anadolu Yakası sahil şeridi ve konutlar", 1600, 2133, "50% 60%"),
} satisfies Record<string, MediaAsset>;

export type MediaKey = keyof typeof media;

/** Görselin otomatik üretilmiş çizim (karakalem) versiyonu — scripts/make-sketches.mjs */
export function sketchOf(asset: MediaAsset): MediaAsset {
  return { ...asset, src: asset.src.replace("/images/stock/", "/images/sketch/"), alt: "" };
}

export function mediaByKey(key: string): MediaAsset {
  return (media as Record<string, MediaAsset>)[key] ?? media.heroLiving;
}
