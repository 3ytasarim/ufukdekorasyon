import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { JsonLd } from "@/components/shared/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { districts } from "@/content/regions";
import { media } from "@/content/media";
import { phoneLink, verified, whatsappHref } from "@/lib/contact";
import { buildMetadata } from "@/lib/seo/metadata";
import { absoluteUrl } from "@/lib/site";
import { getSiteSettings } from "@/server/settings";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

export const revalidate = 300;

export const metadata = buildMetadata({
  title: ["İletişim: Ücretsiz Keşif ve Bilgi", "İletişim"],
  description: "UFUK Tadilat ve Dekorasyon ile iletişime geçin. Alçıpan, asma tavan ve tadilat işleriniz için telefon, WhatsApp veya teklif formu ile ulaşın.",
  path: "/iletisim",
});

export default async function ContactPage() {
  const s = await getSiteSettings();
  const phone = phoneLink(s);
  const wa = whatsappHref(s);
  const email = verified(s.email);
  const address = verified(s.address);
  const hours = verified(s.workingHours);
  const cards = [
    phone && { icon: Phone, label: "Telefon", value: phone.label, href: phone.href },
    wa && { icon: WhatsAppIcon, label: "WhatsApp", value: "Mesaj gönderin", href: wa },
    email && { icon: Mail, label: "E-posta", value: email, href: `mailto:${email}` },
    address && { icon: MapPin, label: "Adres", value: address },
    hours && { icon: Clock, label: "Çalışma saatleri", value: hours },
  ].filter(Boolean) as { icon: typeof Phone; label: string; value: string; href?: string }[];

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ContactPage", name: "İletişim", url: absoluteUrl("/iletisim"), about: { "@id": absoluteUrl("/#organization") } }} />
      <PageHero crumbs={[{ name: "İletişim", path: "/iletisim" }]} eyebrow="İletişim" title="Konuşalım," accent="keşfe gelelim." lead="İşinizi kısaca anlatın; uygun bir gün ölçü ve keşif için adresinize gelelim." image={media.office} />
      <section className="container-page section-y grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          {cards.length > 0 ? (
            <ul className="grid gap-4 sm:grid-cols-2">
              {cards.map(({ icon: Icon, label, value, href }) => {
                const inner = (
                  <>
                    <span className="grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary"><Icon aria-hidden="true" className="size-6" /></span>
                    <span className="mt-5 block text-sm text-muted">{label}</span>
                    <span className="mt-1 block font-display text-lg font-bold">{value}</span>
                  </>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="spotlight block h-full rounded-[var(--radius-card)] border border-border bg-surface p-6 transition-colors hover:border-primary">{inner}</a>
                    ) : (
                      <div className="h-full rounded-[var(--radius-card)] border border-border bg-surface p-6">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="rounded-[var(--radius-card)] border border-border bg-cream p-8">
              <p className="font-display text-xl font-bold">En hızlı yol: teklif formu</p>
              <p className="mt-2 text-muted">Formu doldurduğunuzda talebiniz doğrudan ekibimize düşer; sizi telefonla arayarak keşif günü planlarız.</p>
            </div>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/teklif-al" ring arrow>Teklif formunu doldur</ButtonLink>
            <ButtonLink href="/sik-sorulan-sorular" variant="outline">Sık sorulan sorular</ButtonLink>
          </div>
        </div>
        <aside className="on-dark rounded-[var(--radius-panel)] bg-ink p-7 text-white sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Hizmet bölgemiz</p>
          <p className="mt-3 font-display text-2xl font-bold">İstanbul Anadolu Yakası</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {districts.map((d) => (
              <li key={d.slug}>
                <Link href={`/hizmet-bolgeleri/${d.slug}`} className="inline-flex min-h-10 items-center gap-1 rounded-full border border-white/15 px-3.5 text-sm text-white/80 hover:border-white/40 hover:text-white">
                  {d.name} <ArrowUpRight aria-hidden="true" className="size-3.5 opacity-60" />
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </section>
    </>
  );
}
