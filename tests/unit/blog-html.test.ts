import { describe, expect, it } from "vitest";
import { extractFaq, extractToc, parseList, sanitizeBody } from "../../src/lib/blog/html";
import { slugify } from "../../src/lib/slug";

describe("sanitizeBody", () => {
  it("script, olay öznitelikleri ve javascript: bağlantılarını atar", () => {
    const { html } = sanitizeBody(`<p onclick="x()">a</p><script>alert(1)</script><a href="javascript:alert(1)">b</a><img src="javascript:x"><img src="/uploads/2026/12/a.webp" onerror="x">`);
    expect(html).not.toMatch(/script|onclick|onerror|javascript:/i);
    expect(html).toContain('src="/uploads/2026/12/a.webp"');
  });
  it("dış bağlantılara target/rel ekler, iç bağlantılara eklemez", () => {
    const { html } = sanitizeBody(`<p><a href="https://example.com">d</a> <a href="/hizmetler">i</a></p>`);
    expect(html).toContain('href="https://example.com" target="_blank" rel="noopener noreferrer"');
    expect(html).toContain('<a href="/hizmetler">i</a>');
  });
  it("başlıklara benzersiz id ekler ve içindekiler çıkarır", () => {
    const { html, toc } = sanitizeBody(`<h2>Asma Tavan</h2><p>x</p><h2>Asma Tavan</h2><h3>Gizli Işık</h3>`);
    expect(toc.map((t) => t.id)).toEqual(["asma-tavan", "asma-tavan-2", "gizli-isik"]);
    expect(extractToc(html)).toEqual(toc);
  });
  it("kelime sayısı ve okuma süresi hesaplar", () => {
    const r = sanitizeBody(`<p>${"kelime ".repeat(400)}</p>`);
    expect(r.words).toBe(400);
    expect(r.readingMinutes).toBe(2);
  });
});

describe("parseList", () => {
  it("virgül/satır ile ayırır, # atar, büyük-küçük harf tekrarını siler", () => {
    expect(parseList("#Asma tavan, asma Tavan\nSalon,  ,Gergi  tavan")).toEqual(["Asma tavan", "Salon", "Gergi tavan"]);
  });
  it("üst sınırı uygular", () => {
    expect(parseList("a,b,c,d", 2)).toEqual(["a", "b"]);
  });
});

describe("slugify", () => {
  it("Türkçe karakterleri çevirir", () => {
    expect(slugify("Çatı Katı Şömine ve Işıklı Güzel Öğe")).toBe("cati-kati-somine-ve-isikli-guzel-oge");
  });
});

describe("extractFaq", () => {
  it("SSS bölümündeki soru-cevapları çıkarır, sonraki H2'de durur", async () => {
    const html = `<h2 id="a">Giriş</h2><p>x</p><h2 id="s">Sık sorulan sorular</h2><h3 id="q1">Kaç gün sürer?</h3><p>Genellikle <strong>2–3 gün</strong>.</p><h3 id="q2">Çatlar mı?</h3><p>Hayır.</p><p>Ek bilgi.</p><h2 id="z">Son</h2><h3>Dışarıda</h3><p>y</p>`;
    expect(extractFaq(html)).toEqual([
      { q: "Kaç gün sürer?", a: "Genellikle 2–3 gün." },
      { q: "Çatlar mı?", a: "Hayır. Ek bilgi." },
    ]);
  });
  it("SSS bölümü yoksa boş döner", async () => {
    expect(extractFaq("<h2>Başlık</h2><h3>Soru?</h3><p>Cevap</p>")).toEqual([]);
  });
});
