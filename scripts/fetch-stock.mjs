// Unsplash (Unsplash License — ticari kullanım serbest, atıf zorunlu değil) temsili görselleri indirir.
// Gerçek iş fotoğrafları geldiğinde admin panelinden/klasörden değiştirilir.
// Kullanım: node scripts/fetch-stock.mjs  → public/images/stock/<seo-ad>.webp
import { mkdirSync, existsSync } from "node:fs";
import sharp from "sharp";

const OUT = "public/images/stock";
mkdirSync(OUT, { recursive: true });

export const STOCK = {
  "modern-salon-asma-tavan-aydinlatma": "1758915753369-6a33c7bc1d76",
  "modern-salon-genis-pencere": "1724582586458-a51791349977",
  "alcipan-bolme-duvar-metal-profil": "1768321903410-54961e343b71",
  "alcipan-karkas-montaj": "1768321914149-5a6428ec2f82",
  "tadilat-santiyesi-merdiven-alet": "1770838773417-08b18661c62f",
  "lineer-aydinlatmali-asma-tavan-koridor": "1781156215497-d061d7969a29",
  "ahsap-geometrik-tavan-lobi": "1789204608664-3ce227425dea",
  "kasetli-ahsap-tavan-aydinlatma": "1758639351463-d345439f6850",
  "beyaz-tv-unitesi-modern-salon": "1774716925888-190de2471de2",
  "modern-salon-tv-duvari": "1761330439671-a7f20c285c5e",
  "ahsap-citali-tv-duvari": "1633604712918-6ab1173d0ecd",
  "ahsap-cita-duvar-yakin": "1675528030748-d463ab87e8d5",
  "tasyunu-plaka-tavan-ofis": "1782836107987-deb217c19bb1",
  "bos-ofis-tavan": "1542081403278-ba5973c25c7a",
  "dairesel-tavan-modern-ic-mekan": "1780369087748-e08d1bdf7823",
  "alci-siva-mala-uygulama": "1768839725085-829e6ac7ac26",
  "rulo-ile-duvar-boyama": "1693985120993-e9b203ce7631",
  "acik-renk-duvar-boyama": "1789841417999-67a24a247c90",
  "mutfak-tadilat-sureci": "1618832515490-e181c4794a45",
  "modern-beyaz-mutfak-ada": "1771371854543-bb274762389e",
  "avizeli-salon-kartonpiyer": "1642976975710-1d8890dbf5ab",
  "modern-ofis-ic-mekan": "1771918050103-57b5de00d960",
  "ev-tadilati-kirim-sureci": "1517581177682-a085bb7ffb15",
  "proje-cizimi-inceleme": "1772442198624-4fc4d7281e89",
  "kadikoy-moda-iskelesi": "1792910989995-ac9b83475616",
  "istanbul-anadolu-yakasi-sahil": "1607856339700-5520108d5f7c",
  // Hero slaytları
  "gizli-isikli-kartonpiyerli-salon-tavani": "1785402231092-859d0a6c4397",
  "led-aydinlatmali-tv-duvari-salon": "1757924461488-ef9ad0670978",
  "kavisli-alcipan-tavan-gizli-isik": "1750299233290-fed38c2ebf54",
  "genis-salon-asma-tavan-mermer-zemin": "1786961892882-55457325d677",
  // Hero (render tarzı, 2026-12 yenileme)
  "render-gizli-isikli-cerceve-asma-tavan": "1637649228998-6c78a67dfa6c",
  "render-lineer-isikli-tavan-salon": "1745429523617-0d837856ca35",
  "render-isikli-nis-asma-tavan-oturma": "1705326701287-346fc37a2c86",
  "render-lineer-isik-tv-duvari": "1782457696919-08e1aa4f7427",
  // Blog kapakları
  "kavisli-beyaz-asma-tavan-modeli": "1582203423341-64b918240e25",
  "alcipan-tavan-montaj-santiye": "1733431772808-82d878e59000",
  "spot-aydinlatmali-kasetli-tavan": "1660492039236-4e660d5a1a14",
  "yuvarlak-gergi-tavan-led": "1588820592082-ee58fd13d376",
  "alcipan-bolme-duvar-celik-profil": "1768321916886-30dc323bddf7",
  "nisli-alcipan-tv-unitesi": "1770381142493-075344e6fc9b",
  "dikey-ahsap-cita-duvar-sari-koltuk": "1675528030415-dc82908eeb73",
  "ofis-60x60-tasyunu-tavan": "1577412647305-991150c7d163",
  "banyo-tavan-aydinlatma-dus": "1791140841961-2940b0ffefb7",
  "boya-rulosu-tepsi-duvar-hazirligi": "1599619585752-c3edb42a414c",
  "daire-tadilati-devam-eden-is": "1736182615481-3795ea557614",
};

for (const [name, id] of Object.entries(STOCK)) {
  const file = `${OUT}/${name.toLowerCase()}.webp`;
  if (existsSync(file)) continue;
  const res = await fetch(`https://images.unsplash.com/photo-${id}?w=1800&q=80&fm=jpg`);
  if (!res.ok) {
    console.warn("ATLANDI", name, res.status);
    continue;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  const info = await sharp(buf).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 78 }).toFile(file);
  console.log("ok", name, `${info.width}x${info.height}`, Math.round(info.size / 1024) + "KB");
}
