// 2026-12-30 blog yazıları (6). Varsayılan: TASLAK ekler, var olan slug'a dokunmaz.
// Kapaklar depoda (public/images/blog) — sunucuya git ile gider, ayrıca kopyalama gerekmez.
// Kullanım: npx tsx scripts/seed-blog-2.mts            → taslak olarak ekler
//           npx tsx scripts/seed-blog-2.mts --yayinla  → yalnız bu taslakları yayına alır
import { config } from "dotenv";
import sharp from "sharp";
import { Client } from "pg";
import { sanitizeBody } from "../src/lib/blog/html";
import { services } from "../src/content/services";
import { posts4 as posts } from "./blog/posts-4.mts";
config({ path: ".env.local", quiet: true });

const serviceSlugs = new Set(services.map((s) => s.slug));
for (const p of posts) {
  if (p.seoTitle.length > 60) throw new Error(`SEO başlığı uzun (${p.seoTitle.length}): ${p.slug}`);
  if (p.seoDescription.length > 160 || p.seoDescription.length < 120) throw new Error(`SEO açıklaması ${p.seoDescription.length} karakter: ${p.slug}`);
  for (const r of p.related) if (!serviceSlugs.has(r)) throw new Error(`Bilinmeyen hizmet: ${r} (${p.slug})`);
}

const c = new Client({ connectionString: (process.env.DATABASE_URL || "").replace("sslmode=require", "sslmode=verify-full") });
await c.connect();
try {
  if (process.argv.includes("--yayinla")) {
    const r = await c.query("update blog_posts set status='published', published_at=now(), updated_at=now() where slug = any($1) and status='draft' returning slug", [posts.map((p) => p.slug)]);
    console.log(`Yayına alındı: ${r.rowCount}`, r.rows.map((x) => x.slug));
  } else {
    const cats = new Map((await c.query<{ id: string; slug: string }>("select id, slug from blog_categories")).rows.map((r) => [r.slug, r.id]));
    for (const p of posts) {
      if (!cats.has(p.category)) throw new Error(`Kategori yok: ${p.category}`);
      if ((await c.query("select 1 from blog_posts where slug = $1", [p.slug])).rowCount) {
        console.log("= zaten var", p.slug);
        continue;
      }
      const file = `public/images/blog/${p.cover}.webp`;
      const info = await sharp(file).toBuffer({ resolveWithObject: true });
      const m = await c.query(
        `insert into media_assets (src, file_name, mime, width, height, size_bytes, alt) values ($1,$2,'image/webp',$3,$4,$5,$6)
         on conflict (src) do update set alt = excluded.alt returning id`,
        [`/images/blog/${p.cover}.webp`, `${p.cover}.webp`, info.info.width, info.info.height, info.info.size, p.coverAlt],
      );
      const body = sanitizeBody(p.body.trim());
      await c.query(
        `insert into blog_posts (slug, title, excerpt, body_html, reading_minutes, category_id, cover_media_id, cover_alt, author_name, tags,
           seo_title, seo_description, focus_keyword, keywords, related_services, status)
         values ($1,$2,$3,$4,$5,$6,$7,$8,'UFUK Tadilat Ekibi',$9,$10,$11,$12,$13,$14,'draft')`,
        [p.slug, p.title, p.excerpt, body.html, body.readingMinutes, cats.get(p.category), m.rows[0].id, p.coverAlt, p.tags,
         p.seoTitle, p.seoDescription, p.focusKeyword, p.keywords, p.related],
      );
      console.log(`+ taslak ${p.slug} (${body.words} kelime, ${body.toc.length} başlık)`);
    }
  }
} finally {
  await c.end();
}
