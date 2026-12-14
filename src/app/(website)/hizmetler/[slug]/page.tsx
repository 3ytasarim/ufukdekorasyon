import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, CircleDollarSign, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBand } from "@/components/shared/cta-band";
import { FaqList } from "@/components/shared/faq-list";
import { JsonLd } from "@/components/shared/json-ld";
import { ServiceCard } from "@/components/shared/service-card";
import { ButtonLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { ServiceIcon } from "@/components/ui/service-icon";
import { mediaByKey } from "@/content/media";
import { districts } from "@/content/regions";
import { getServiceBySlug, serviceCategories, services } from "@/content/services";
import { phoneLink, whatsappHref } from "@/lib/contact";
import { buildMetadata } from "@/lib/seo/metadata";
import { serviceJsonLd } from "@/lib/seo/jsonld";
import { getSiteSettings } from "@/server/settings";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: PageProps<"/hizmetler/[slug]">) {
  const s = getServiceBySlug((await params).slug);
  if (!s) return {};
  const img = mediaByKey(s.imageKey);
  return buildMetadata({ title: [s.seoTitle, s.title], description: s.seoDescription, path: `/hizmetler/${s.slug}`, image: img, keywords: s.keywords });
}

export default async function ServicePage({ params }: PageProps<"/hizmetler/[slug]">) {
  const s = getServiceBySlug((await params).slug);
  if (!s) notFound();
  const settings = await getSiteSettings();
  const phone = phoneLink(settings);
  const wa = whatsappHref(settings, { service: s.title });
  const img = mediaByKey(s.imageKey);
  const related = s.related.map((r) => services.find((x) => x.slug === r)).filter((x) => !!x);
  const path = `/hizmetler/${s.slug}`;

  const toc = [
    { id: "nedir", label: `${s.shortTitle} nedir?` },
    { id: "kullanim", label: "Uygulama alanları" },
    ...(s.models?.length ? [{ id: "modeller", label: "Modeller ve seçenekler" }] : []),
    { id: "avantajlar", label: "Avantajlar" },
    { id: "surec", label: "Uygulama süreci" },
    { id: "fiyat", label: "Fiyatı etkileyenler" },
    { id: "bolgeler", label: "Hizmet bölgeleri" },
    { id: "sss", label: "Sık sorulan sorular" },
  ];

  return (
    <>
      <JsonLd data={serviceJsonLd(s, { path, image: img.src })} />
      <PageHero crumbs={[{ name: "Hizmetler", path: "/hizmetler" }, { name: s.title, path }]} eyebrow={serviceCategories[s.category].title} title={s.title} lead={s.lead} image={img}>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={`/teklif-al?hizmet=${s.slug}`} ring arrow>Ücretsiz keşif iste</ButtonLink>
          {wa && (
            <ButtonLink href={wa} variant="light" external>
              <WhatsAppIcon aria-hidden="true" className="size-4" /> WhatsApp
            </ButtonLink>
          )}
        </div>
      </PageHero>

      <div className="container-page grid gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_340px] lg:py-24">
        <article className="min-w-0 space-y-20">
          <section id="nedir" aria-labelledby="nedir-h" className="scroll-mt-28">
            <h2 id="nedir-h" className="text-h2 font-extrabold">{s.shortTitle} <span className="text-accent">nedir?</span></h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-foreground/85">
              {s.intro.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[var(--radius-panel)] bg-stone">
              <Photo asset={img} sizes="(min-width:1024px) 60vw, 100vw" />
              <span className="glass absolute bottom-4 left-4 rounded-full px-3 py-1.5 text-xs font-medium">Temsili görsel</span>
            </div>
          </section>

          <section id="kullanim" aria-labelledby="kullanim-h" className="scroll-mt-28">
            <h2 id="kullanim-h" className="text-h2 font-extrabold">Nerelerde <span className="text-accent">kullanılır?</span></h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {s.uses.map((u, i) => (
                <li key={u} data-reveal style={{ "--reveal-i": i % 2 } as React.CSSProperties} className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-4">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary text-white"><Check aria-hidden="true" className="size-3.5" strokeWidth={3} /></span>
                  <span className="text-foreground/90">{u}</span>
                </li>
              ))}
            </ul>
          </section>

          {s.models?.length ? (
            <section id="modeller" aria-labelledby="modeller-h" className="scroll-mt-28">
              <h2 id="modeller-h" className="text-h2 font-extrabold">Modeller ve <span className="text-accent">seçenekler</span></h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {s.models.map((m, i) => (
                  <div key={m.title} data-reveal style={{ "--reveal-i": i % 2 } as React.CSSProperties} className="spotlight rounded-[var(--radius-card)] border border-border bg-surface p-6">
                    <p className="relative z-10 font-display text-sm font-bold tabular-nums text-primary">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="relative z-10 mt-2 font-display text-h3 font-bold">{m.title}</h3>
                    <p className="relative z-10 mt-2 leading-relaxed text-muted">{m.text}</p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          <section id="avantajlar" aria-labelledby="avantajlar-h" className="scroll-mt-28">
            <h2 id="avantajlar-h" className="text-h2 font-extrabold">Neden <span className="text-accent">tercih edilir?</span></h2>
            <div className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {s.advantages.map((a) => (
                <div key={a.title} className="border-t-2 border-primary pt-5">
                  <h3 className="font-display text-h3 font-bold">{a.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{a.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="surec" aria-labelledby="surec-h" className="scroll-mt-28">
            <h2 id="surec-h" className="text-h2 font-extrabold">Uygulama <span className="text-accent">süreci</span></h2>
            <ol className="mt-8 space-y-3">
              {s.process.map((st, i) => (
                <li key={st.title} data-reveal style={{ "--reveal-i": i } as React.CSSProperties} className="flex gap-5 rounded-[var(--radius-card)] border border-border bg-surface p-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-ink font-display font-bold tabular-nums text-white dark:bg-primary">{i + 1}</span>
                  <div>
                    <h3 className="font-display text-h3 font-bold">{st.title}</h3>
                    <p className="mt-1 leading-relaxed text-muted">{st.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section id="fiyat" aria-labelledby="fiyat-h" className="scroll-mt-28">
            <div className="rounded-[var(--radius-panel)] bg-cream p-7 sm:p-10">
              <h2 id="fiyat-h" className="flex items-center gap-3 font-display text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] font-extrabold tracking-[-0.03em]">
                <CircleDollarSign aria-hidden="true" className="size-7 text-primary" />
                {s.shortTitle} fiyatını neler etkiler?
              </h2>
              <p className="mt-3 text-muted">Sabit bir metrekare fiyatı vermek yanıltıcı olur. Teklif, aşağıdaki etkenlere göre keşif sonrası kalem kalem hazırlanır:</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {s.priceFactors.map((f) => (
                  <li key={f} className="flex items-start gap-2.5"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" strokeWidth={3} />{f}</li>
                ))}
              </ul>
              <ButtonLink href={`/teklif-al?hizmet=${s.slug}`} className="mt-8" arrow>Size özel teklif alın</ButtonLink>
            </div>
          </section>

          <section id="bolgeler" aria-labelledby="bolgeler-h" className="scroll-mt-28">
            <h2 id="bolgeler-h" className="text-h2 font-extrabold">{s.shortTitle} <span className="text-accent">hizmet bölgeleri</span></h2>
            <p className="mt-4 text-muted">İstanbul Anadolu Yakası&apos;nın tüm ilçelerinde {s.title.toLocaleLowerCase("tr")} için keşif ve uygulama yapıyoruz.</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {districts.map((d) => (
                <li key={d.slug}>
                  <Link href={`/hizmet-bolgeleri/${d.slug}`} className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-surface px-4 text-sm hover:border-primary hover:text-primary">
                    <MapPin aria-hidden="true" className="size-3.5" /> {d.name} {s.shortTitle.toLocaleLowerCase("tr")}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section id="sss" aria-labelledby="sss-h" className="scroll-mt-28">
            <h2 id="sss-h" className="text-h2 font-extrabold">Sık sorulan <span className="text-accent">sorular</span></h2>
            <div className="mt-8"><FaqList items={s.faq.map((f) => ({ q: f.q, a: f.a }))} /></div>
          </section>
        </article>

        <aside className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:self-start">
          <nav aria-label="Sayfa içeriği" className="hidden rounded-[var(--radius-card)] border border-border bg-surface p-5 lg:block">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">Bu sayfada</p>
            <ul className="space-y-0.5">
              {toc.map((t) => (
                <li key={t.id}><a href={`#${t.id}`} className="flex min-h-9 items-center rounded-lg px-2 text-sm text-foreground/80 hover:bg-cream hover:text-foreground">{t.label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="on-dark mt-4 overflow-hidden rounded-[var(--radius-card)] bg-ink p-6 text-white">
            <span className="grid size-12 place-items-center rounded-xl bg-primary"><ServiceIcon name={s.icon} className="size-6" /></span>
            <p className="mt-4 font-display text-xl font-bold">{s.title} için ücretsiz keşif</p>
            <p className="mt-2 text-sm text-white/65">Ölçü, model ve malzeme seçeneklerini yerinde konuşalım.</p>
            <div className="mt-5 grid gap-2">
              <Link href={`/teklif-al?hizmet=${s.slug}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary font-semibold">
                Teklif formu <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
              {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 font-semibold hover:bg-white/10"><WhatsAppIcon aria-hidden="true" className="size-4" /> WhatsApp</a>}
              {phone && <a href={phone.href} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 font-semibold hover:bg-white/10"><Phone aria-hidden="true" className="size-4" /> {phone.label}</a>}
            </div>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="section-y bg-cream" aria-label="İlgili hizmetler">
          <div className="container-page">
            <h2 className="text-h2 font-extrabold">Birlikte <span className="text-accent">tercih edilenler</span></h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r, i) => <ServiceCard key={r.slug} service={r} index={i} />)}
            </div>
          </div>
        </section>
      )}
      <CtaBand context={{ service: s.title }} />
    </>
  );
}
