import type { MediaAsset } from "@/content/media";

/** İlçe fotoğrafları — Wikimedia Commons, özgür lisanslı. scripts/fetch-district-photos.mjs ile üretildi. Atıf zorunludur. */
export interface DistrictPhoto { width: number; height: number; title: string; author: string; license: string; source: string }
export const districtPhotos: Record<string, DistrictPhoto> = {
  "adalar": {
    "width": 1280,
    "height": 853,
    "title": "At Arabası, Büyükada 2015",
    "author": "Hamdigumus",
    "license": "CC0",
    "source": "https://commons.wikimedia.org/wiki/File:At_Arabas%C4%B1,_B%C3%BCy%C3%BCkada_2015.jpg"
  },
  "atasehir": {
    "width": 1280,
    "height": 960,
    "title": "Ataşehir Turkuaz Sitesi - panoramio",
    "author": "Oğuz Han Erol",
    "license": "CC BY 3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Ata%C5%9Fehir_Turkuaz_Sitesi_-_panoramio.jpg"
  },
  "beykoz": {
    "width": 1280,
    "height": 831,
    "title": "Bosphorus, Anadolu Kavağı, Turkey 001",
    "author": "Moonik",
    "license": "CC BY-SA 3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Bosphorus,_Anadolu_Kava%C4%9F%C4%B1,_Turkey_001.jpg"
  },
  "cekmekoy": {
    "width": 1280,
    "height": 960,
    "title": "Çekmeköy Taşdelen",
    "author": "Yunusemreatalayoglu",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:%C3%87ekmek%C3%B6y_Ta%C5%9Fdelen.jpg"
  },
  "kadikoy": {
    "width": 1280,
    "height": 805,
    "title": "Kadıköy p1",
    "author": "VikiPicture",
    "license": "CC BY-SA 3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Kad%C4%B1k%C3%B6y_p1.JPG"
  },
  "kartal": {
    "width": 1280,
    "height": 851,
    "title": "Kartal, Istanbul",
    "author": "Maurice Flesier",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Kartal,_Istanbul.jpg"
  },
  "maltepe": {
    "width": 1280,
    "height": 960,
    "title": "Maltepe Sahil Parkı Maltepe İstanbul",
    "author": "Makalesta2",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Maltepe_Sahil_Park%C4%B1_Maltepe_%C4%B0stanbul.jpg"
  },
  "pendik": {
    "width": 1280,
    "height": 720,
    "title": "İDO Pendik Terminali",
    "author": "Tarih",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:%C4%B0DO_Pendik_Terminali.jpg"
  },
  "sancaktepe": {
    "width": 1280,
    "height": 848,
    "title": "SancaktepeStadium (6)",
    "author": "CeeGee",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:SancaktepeStadium_(6).jpg"
  },
  "sultanbeyli": {
    "width": 1280,
    "height": 960,
    "title": "Sultanbeyli, Sultanbeyli-İstanbul, Turkey - panoramio",
    "author": "jaazz",
    "license": "CC BY 3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Sultanbeyli,_Sultanbeyli-%C4%B0stanbul,_Turkey_-_panoramio.jpg"
  },
  "sile": {
    "width": 1280,
    "height": 859,
    "title": "Şile Kalesi from Şile Feneri, Şile, İstanbul Turkey 2025",
    "author": "Zach1055",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:%C5%9Eile_Kalesi_from_%C5%9Eile_Feneri,_%C5%9Eile,_%C4%B0stanbul_Turkey_2025.jpg"
  },
  "tuzla": {
    "width": 1280,
    "height": 960,
    "title": "Viaport Marina and KRM Yacht refit yard, Tuzla, Istanbul - aerial view (2025-12)",
    "author": "KRMYacht",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Viaport_Marina_and_KRM_Yacht_refit_yard,_Tuzla,_Istanbul_-_aerial_view_(2025-12).jpg"
  },
  "umraniye": {
    "width": 1280,
    "height": 960,
    "title": "Ihlamırkuyu Ümraniye,İstanbul",
    "author": "Eneshamdi2007",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Ihlam%C4%B1rkuyu_%C3%9Cmraniye,%C4%B0stanbul.jpg"
  },
  "uskudar": {
    "width": 1280,
    "height": 720,
    "title": "Mihrimah Sultan Mosque from the Bosphorus - 20250825",
    "author": "mike",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Mihrimah_Sultan_Mosque_from_the_Bosphorus_-_20250825.jpg"
  }
};

/** İlçe fotoğrafını PageHero için MediaAsset + atıf olarak döndürür. */
export function districtPhotoAsset(slug: string, name: string): { image: MediaAsset; credit: { label: string; href: string } } | null {
  const p = districtPhotos[slug];
  if (!p) return null;
  return {
    image: { src: `/images/districts/${slug}.webp`, alt: `${name}, İstanbul`, width: p.width, height: p.height },
    credit: { label: `${p.author} · ${p.license} · Wikimedia Commons`, href: p.source },
  };
}
