// Başlangıç blog yazıları (12). Tekrar çalıştırılabilir: var olan slug'a DOKUNMAZ,
// böylece admin panelinde yapılan düzenlemeler korunur. Kapaklar storage/uploads/blog/ altına kopyalanır.
// Kullanım: npx tsx scripts/seed-blog.mts
import { config } from "dotenv";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { Client } from "pg";
import { sanitizeBody } from "../src/lib/blog/html";
import { services } from "../src/content/services";
import { posts1 } from "./blog/posts-1.mts";
import { posts2 } from "./blog/posts-2.mts";
import { posts3 } from "./blog/posts-3.mts";
config({ path: ".env.local", quiet: true });

const posts = [...posts1, ...posts2, ...posts3];
const serviceSlugs = new Set(services.map((s) => s.slug));
const root = path.resolve(process.env.UPLOAD_DIR || "./storage/uploads");

// Ön kontroller
for (const p of posts) {
  if (p.seoTitle.length > 60) console.warn(`! SEO başlığı uzun (${p.seoTitle.length}): ${p.slug}`);
  if (p.seoDescription.length > 160 || p.seoDescription.length < 120) console.warn(`! SEO açıklaması ${p.seoDescription.length} karakter: ${p.slug}`);
  for (const r of p.related) if (!serviceSlugs.has(r)) throw new Error(`Bilinmeyen hizmet: ${r} (${p.slug})`);
}

const c = new Client({ connectionString: (process.env.DATABASE_URL || "").replace("sslmode=require", "sslmode=verify-full") });
await c.connect();
const cats = new Map((await c.query<{ id: string; slug: string }>("select id, slug from blog_categories")).rows.map((r) => [r.slug, r.id]));

let created = 0;
for (const p of posts) {
  const exists = await c.query("select 1 from blog_posts where slug = $1", [p.slug]);
  if (exists.rowCount) {
    console.log("= zaten var", p.slug);
    continue;
  }
  const src = `/uploads/blog/${p.slug}.webp`;
  const out = path.join(root, "blog", `${p.slug}.webp`);
  const img = await sharp(`public/images/stock/${p.cover}.webp`).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 80 }).toBuffer({ resolveWithObject: true });
  await mkdir(path.dirname(out), { recursive: true });
  await writeFile(out, img.data);
  const m = await c.query(
    `insert into media_assets (src, file_name, mime, width, height, size_bytes, alt) values ($1,$2,'image/webp',$3,$4,$5,$6)
     on conflict (src) do update set alt = excluded.alt returning id`,
    [src, `${p.slug}.webp`, img.info.width, img.info.height, img.info.size, p.coverAlt],
  );
  const body = sanitizeBody(p.body.trim());
  await c.query(
    `insert into blog_posts (slug, title, excerpt, body_html, reading_minutes, category_id, cover_media_id, cover_alt, author_name, tags,
       seo_title, seo_description, focus_keyword, keywords, related_services, status, published_at)
     values ($1,$2,$3,$4,$5,$6,$7,$8,'UFUK Tadilat Ekibi',$9,$10,$11,$12,$13,$14,'published', now() - ($15 || ' days')::interval)`,
    [p.slug, p.title, p.excerpt, body.html, body.readingMinutes, cats.get(p.category) ?? null, m.rows[0].id, p.coverAlt, p.tags,
     p.seoTitle, p.seoDescription, p.focusKeyword, p.keywords, p.related, String(p.daysAgo)],
  );
  created++;
  console.log(`+ ${p.slug} (${body.words} kelime, ${body.toc.length} başlık)`);
}
console.log(`Bitti: ${created} yeni yazı.`);
await c.end();
