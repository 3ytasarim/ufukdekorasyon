// Tohum veri: blog kategorileri. Tekrar çalıştırılabilir; mevcut kayıtları EZMEZ (onConflictDoNothing),
// böylece admin panelinde yapılan düzenlemeler korunur.
import { config } from "dotenv";
import { drizzle } from "drizzle-orm/node-postgres";
import { Client } from "pg";
import * as s from "../src/db/schema";
config({ path: ".env.local", quiet: true });

const client = new Client({ connectionString: (process.env.DATABASE_URL || "").replace("sslmode=require", "sslmode=verify-full") });
await client.connect();
const db = drizzle(client, { schema: s });

const categories = [
  { slug: "asma-tavan", title: "Asma Tavan", description: "Alçıpan, taşyünü, gergi ve metal asma tavan modelleri, aydınlatma ve uygulama rehberleri.", sortOrder: 1 },
  { slug: "alcipan", title: "Alçıpan", description: "Bölme duvar, TV ünitesi, niş ve kemer gibi alçıpan uygulamaları hakkında yazılar.", sortOrder: 2 },
  { slug: "duvar-dekorasyonu", title: "Duvar Dekorasyonu", description: "Duvar çıtalama, panel, kartonpiyer ve dekoratif duvar fikirleri.", sortOrder: 3 },
  { slug: "boya-ve-siva", title: "Boya ve Sıva", description: "Alçı sıva, saten alçı, boya seçimi ve uygulama süreci.", sortOrder: 4 },
  { slug: "tadilat-rehberi", title: "Tadilat Rehberi", description: "Ev ve işyeri tadilatında planlama, bütçe, süre ve dikkat edilmesi gerekenler.", sortOrder: 5 },
];
const res = await db.insert(s.blogCategories).values(categories).onConflictDoNothing().returning({ id: s.blogCategories.id });
console.log(`Blog kategorileri: ${res.length} yeni, ${categories.length - res.length} zaten vardı.`);
await client.end();
