import { sql } from "drizzle-orm";
import {
  boolean, index, integer, jsonb, pgEnum, pgTable, text, timestamp, uniqueIndex, uuid,
} from "drizzle-orm/pg-core";

/* ───────── Ortak ───────── */
const id = () => uuid("id").primaryKey().defaultRandom();
const createdAt = () => timestamp("created_at", { withTimezone: true }).notNull().defaultNow();
const updatedAt = () => timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date());

export const publishStatus = pgEnum("publish_status", ["draft", "published", "archived"]);
export const userRole = pgEnum("user_role", ["admin", "editor"]);
export const leadStatus = pgEnum("lead_status", ["new", "contacted", "quoted", "completed", "spam"]);

/* ───────── Kimlik ───────── */
export const users = pgTable("users", {
  id: id(),
  email: text("email").notNull(),
  name: text("name").notNull(),
  passwordHash: text("password_hash").notNull(),
  role: userRole("role").notNull().default("editor"),
  isActive: boolean("is_active").notNull().default(true),
  lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (t) => [uniqueIndex("users_email_uq").on(sql`lower(${t.email})`)]);

export const sessions = pgTable("sessions", {
  /** Çerezdeki rastgele belirtecin SHA-256 özeti (ham belirteç saklanmaz) */
  id: text("id").primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  ipHash: text("ip_hash"),
  userAgent: text("user_agent"),
  createdAt: createdAt(),
}, (t) => [index("sessions_user_idx").on(t.userId), index("sessions_expires_idx").on(t.expiresAt)]);

export const loginAttempts = pgTable("login_attempts", {
  id: id(),
  key: text("key").notNull(),
  success: boolean("success").notNull(),
  createdAt: createdAt(),
}, (t) => [index("login_attempts_key_idx").on(t.key, t.createdAt)]);

/* ───────── Site ayarları ───────── */
export const siteSettings = pgTable("site_settings", {
  key: text("key").primaryKey(),
  value: jsonb("value").notNull(),
  updatedAt: updatedAt(),
});

/* ───────── Medya (yüklenen görseller) ───────── */
export const mediaAssets = pgTable("media_assets", {
  id: id(),
  /** Herkese açık yol, ör. /uploads/2026/12/kapak-ab12cd.webp */
  src: text("src").notNull(),
  fileName: text("file_name").notNull(),
  mime: text("mime").notNull(),
  width: integer("width").notNull(),
  height: integer("height").notNull(),
  sizeBytes: integer("size_bytes"),
  alt: text("alt").notNull().default(""),
  uploadedBy: uuid("uploaded_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: createdAt(),
}, (t) => [uniqueIndex("media_src_uq").on(t.src)]);

/* ───────── Blog ───────── */
export const blogCategories = pgTable("blog_categories", {
  id: id(),
  slug: text("slug").notNull(),
  title: text("title").notNull(),
  description: text("description"),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: createdAt(),
}, (t) => [uniqueIndex("blog_categories_slug_uq").on(t.slug)]);

export const blogPosts = pgTable("blog_posts", {
  id: id(),
  slug: text("slug").notNull(),
  title: text("title").notNull(),
  excerpt: text("excerpt").notNull().default(""),
  /** Sunucuda temizlenmiş (sanitize) HTML — metin editöründen gelir */
  bodyHtml: text("body_html").notNull().default(""),
  categoryId: uuid("category_id").references(() => blogCategories.id, { onDelete: "set null" }),
  coverMediaId: uuid("cover_media_id").references(() => mediaAssets.id, { onDelete: "set null" }),
  coverAlt: text("cover_alt"),
  authorName: text("author_name"),
  readingMinutes: integer("reading_minutes").notNull().default(1),
  /** Etiketler (görünen ad); /blog/etiket/<slug> sayfaları bunlardan üretilir */
  tags: text("tags").array().notNull().default(sql`'{}'::text[]`),
  /** SEO */
  seoTitle: text("seo_title"),
  seoDescription: text("seo_description"),
  focusKeyword: text("focus_keyword"),
  keywords: text("keywords").array().notNull().default(sql`'{}'::text[]`),
  /** Boşsa sayfanın kendi adresi canonical olur */
  canonicalUrl: text("canonical_url"),
  noindex: boolean("noindex").notNull().default(false),
  relatedServices: text("related_services").array().notNull().default(sql`'{}'::text[]`),
  status: publishStatus("status").notNull().default("draft"),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (t) => [
  uniqueIndex("blog_posts_slug_uq").on(t.slug),
  index("blog_posts_status_idx").on(t.status, t.publishedAt),
  index("blog_posts_tags_gin").using("gin", t.tags),
]);

/* ───────── Teklif / iletişim başvuruları ───────── */
export const leads = pgTable("leads", {
  id: id(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  serviceSlug: text("service_slug"),
  districtSlug: text("district_slug"),
  neighbourhood: text("neighbourhood"),
  placeType: text("place_type"),
  message: text("message"),
  sourcePath: text("source_path"),
  channel: text("channel").notNull().default("form"),
  status: leadStatus("status").notNull().default("new"),
  kvkkConsent: boolean("kvkk_consent").notNull(),
  consentVersion: text("consent_version").notNull(),
  ipHash: text("ip_hash"),
  readAt: timestamp("read_at", { withTimezone: true }),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (t) => [index("leads_status_idx").on(t.status, t.createdAt), index("leads_created_idx").on(t.createdAt)]);

export const leadNotes = pgTable("lead_notes", {
  id: id(),
  leadId: uuid("lead_id").notNull().references(() => leads.id, { onDelete: "cascade" }),
  userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
  note: text("note").notNull(),
  createdAt: createdAt(),
}, (t) => [index("lead_notes_lead_idx").on(t.leadId)]);

/* ───────── Denetim kaydı ───────── */
export const auditLogs = pgTable("audit_logs", {
  id: id(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
  action: text("action").notNull(),
  entity: text("entity").notNull(),
  entityId: text("entity_id"),
  data: jsonb("data"),
  createdAt: createdAt(),
}, (t) => [index("audit_entity_idx").on(t.entity, t.createdAt)]);
