# UFUK Tadilat ve Dekorasyon — web sitesi + yönetim paneli

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind v4 · Drizzle ORM · Neon PostgreSQL · TipTap

## Çalıştırma

```bash
npm install
npm run db:migrate      # şemayı uygular (doğrudan Neon host'u kullanır)
npm run db:seed         # blog kategorileri (tekrar çalıştırılabilir, mevcut kaydı ezmez)
npm run admin:create -- admin@ornek.com "Ad Soyad"   # şifre .admin-credentials.local dosyasına yazılır
npm run dev             # http://localhost:3790
```

Kontroller: `npm run typecheck` · `npm run lint` · `npm test` · `npm run build`

## Ortam değişkenleri (.env.local)

| Değişken | Açıklama |
|---|---|
| `DATABASE_URL` | Neon pooler bağlantısı (çalışma zamanı) |
| `DIRECT_URL` | Neon doğrudan host (migration) |
| `SESSION_SECRET` | Oturum/IP özetleri için rastgele uzun değer |
| `NEXT_PUBLIC_SITE_URL` | Canonical/OG kökü, ör. `https://www.ufukdecoration.com` |
| `UPLOAD_DIR` | Yüklenen görseller, varsayılan `./storage/uploads` (yedeklenmeli) |
| `OPENAI_API_KEY`, `OPENAI_MODEL` | Boşsa asistan kural motoruyla çalışır |
| `SITE_PHONE`, `WHATSAPP_NUMBER` | Panelden girilene kadar geçici yedek |
| `SITE_INDEXABLE` | `true` olana kadar robots.txt tüm siteyi kapatır |

## Yapı

- `src/content/` — hizmetler (14), ilçeler (14), SSS, görsel kaydı; `src/content/data/` İBB 2017 mahalle-bina verisi (364 mahalle)
- `src/app/(website)/` — site sayfaları; `src/app/admin/` — yönetim paneli
- `src/server/blog.ts` — önbellekli blog sorguları (etiket: `blog`, kayıtta anında tazelenir)
- `src/lib/blog/html.ts` — editör HTML'i sunucu tarafı temizleme (XSS), içindekiler, okuma süresi
- `src/lib/media/storage.ts` + `src/app/uploads/[...path]` — görsel yükleme (WebP, ≤2400 px) ve sunumu
- `src/lib/assistant/` — UFUK Asistan (OpenAI JSON şema + kural motoru + sunucu koruması)

## Yönetim paneli

`/admin` — Blog yazıları (TipTap editör, kapak yükleme, SEO başlığı/açıklaması, odak kelime, keyword, canonical, etiket, kategori, noindex, zamanlı yayın, Google önizlemesi), blog kategorileri, medya kütüphanesi, teklif başvuruları (CSV dışa aktarma), site ayarları (telefon, WhatsApp, e-posta, adres, saatler).

Ayrıntılı durum ve açık maddeler: `docs/OPEN_ITEMS.md`.
