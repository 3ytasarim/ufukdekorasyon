import sanitizeHtml from "sanitize-html";
import { slugify } from "@/lib/slug";

/**
 * Editörden gelen HTML'i sunucuda temizler (XSS koruması) ve başlıklara bağlantı kimliği ekler.
 * Yalnız metin biçimlendirme, bağlantı, görsel, tablo ve hizalama stiline izin verilir.
 */
export function sanitizeBody(raw: string) {
  const clean = sanitizeHtml(raw, {
    allowedTags: ["p", "br", "h2", "h3", "h4", "strong", "b", "em", "i", "u", "s", "a", "ul", "ol", "li", "blockquote", "hr", "img", "figure", "figcaption", "table", "thead", "tbody", "tr", "th", "td", "code", "pre", "mark"],
    allowedAttributes: {
      a: ["href", "target", "rel", "title"],
      img: ["src", "alt", "title", "width", "height", "loading"],
      "*": ["style"],
      th: ["colspan", "rowspan"],
      td: ["colspan", "rowspan"],
    },
    allowedStyles: { "*": { "text-align": [/^(left|right|center|justify)$/] } },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: { img: ["http", "https"] },
    allowProtocolRelative: false,
    transformTags: {
      a: (tagName, attribs) => {
        const href = attribs.href ?? "";
        const external = /^https?:\/\//i.test(href);
        return { tagName, attribs: { ...attribs, ...(external ? { target: "_blank", rel: "noopener noreferrer" } : { target: "", rel: "" }) } };
      },
      img: (tagName, attribs) => ({ tagName, attribs: { ...attribs, loading: "lazy" } }),
      b: "strong",
      i: "em",
    },
    exclusiveFilter: (frame) => frame.tag === "img" && !(frame.attribs.src ?? "").match(/^(\/uploads\/|https:\/\/)/),
  })
    .replace(/ target=""/g, "")
    .replace(/ rel=""/g, "")
    .replace(/<p><\/p>/g, "");

  // Başlıklara benzersiz id ekle (içindekiler tablosu için)
  const used = new Set<string>();
  const toc: { id: string; text: string; level: 2 | 3 }[] = [];
  const html = clean.replace(/<h([23])([^>]*)>([\s\S]*?)<\/h\1>/g, (_m, lvl: string, attrs: string, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").trim();
    let id = slugify(text).slice(0, 60) || "baslik";
    let n = 2;
    while (used.has(id)) id = `${slugify(text).slice(0, 56)}-${n++}`;
    used.add(id);
    toc.push({ id, text, level: Number(lvl) as 2 | 3 });
    return `<h${lvl}${attrs.replace(/\sid="[^"]*"/, "")} id="${id}">${inner}</h${lvl}>`;
  });

  const text = html.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
  const words = text ? text.split(" ").length : 0;
  return { html, toc, words, readingMinutes: Math.max(1, Math.round(words / 200)) };
}

/** Kayıtlı HTML'den içindekiler tablosunu çıkarır (id'ler kayıt sırasında eklenir). */
export function extractToc(html: string) {
  const toc: { id: string; text: string; level: 2 | 3 }[] = [];
  for (const m of html.matchAll(/<h([23])[^>]*\sid="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/g)) {
    toc.push({ id: m[2]!, text: m[3]!.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim(), level: Number(m[1]) as 2 | 3 });
  }
  return toc;
}

/**
 * "Sık sorulan sorular" başlıklı H2 bölümündeki H3 (soru) + ardından gelen paragrafları (cevap)
 * FAQPage şeması için çıkarır. Bölüm yoksa boş dizi döner.
 */
export function extractFaq(html: string) {
  const start = html.search(/<h2[^>]*>\s*S[ıi]k sorulan sorular\s*<\/h2>/i);
  if (start < 0) return [];
  const rest = html.slice(start).replace(/^<h2[^>]*>[\s\S]*?<\/h2>/, "");
  const section = rest.split(/<h2[\s>]/)[0] ?? "";
  // Blok etiketleri boşluğa, satır içi etiketler hiçliğe dönüşür ("<strong>2 gün</strong>." → "2 gün.")
  const plain = (v: string) =>
    v
      .replace(/<\/?(p|li|ul|ol|br|div|blockquote|tr|td|th)[^>]*>/gi, " ")
      .replace(/<[^>]+>/g, "")
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/\s+/g, " ")
      .trim();
  const out: { q: string; a: string }[] = [];
  for (const m of section.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>([\s\S]*?)(?=<h3[\s>]|$)/g)) {
    const q = plain(m[1]!);
    const a = plain(m[2]!);
    if (q && a) out.push({ q, a });
  }
  return out;
}

/** Virgül / satır sonu ile ayrılmış listeyi temizler (etiket, anahtar kelime). */
export function parseList(raw: string, max = 20) {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const part of raw.split(/[,\n]/)) {
    const v = part.trim().replace(/^#/, "").replace(/\s+/g, " ").slice(0, 60);
    const key = v.toLocaleLowerCase("tr");
    if (v && !seen.has(key)) {
      seen.add(key);
      out.push(v);
    }
  }
  return out.slice(0, max);
}
