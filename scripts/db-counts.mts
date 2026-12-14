// Tablo satır sayıları (salt okunur).
import { config } from "dotenv";
import { Client } from "pg";
config({ path: ".env.local", quiet: true });
const c = new Client({ connectionString: (process.env.DATABASE_URL || "").replace("sslmode=require", "sslmode=verify-full") });
await c.connect();
for (const t of ["users", "sessions", "site_settings", "media_assets", "blog_categories", "blog_posts", "leads", "lead_notes", "audit_logs"]) {
  const r = await c.query(`select count(*)::int as n from ${t}`);
  console.log(t.padEnd(16), r.rows[0].n);
}
await c.end();
