import Link from "next/link";
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { legalNav } from "@/content/settings";
import { districts } from "@/content/regions";
import { services } from "@/content/services";
import { phoneLink, verified, whatsappHref } from "@/lib/contact";
import { getSiteSettings } from "@/server/settings";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

export async function SiteFooter() {
  const settings = await getSiteSettings();
  const phone = phoneLink(settings);
  const wa = whatsappHref(settings);
  const email = verified(settings.email);
  const address = verified(settings.address);
  const hours = verified(settings.workingHours);
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark relative overflow-hidden bg-ink text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 size-[520px] rounded-full bg-[radial-gradient(circle,rgb(196_13_13/0.28),transparent_65%)] blur-2xl" />
      <div aria-hidden="true" className="noise pointer-events-none absolute inset-0 opacity-[0.05]" />

      <div className="container-page relative">
        <div className="grid gap-8 border-b border-white/10 py-14 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="font-display text-[clamp(2rem,1.4rem+2.6vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.04em]">
              Mekânınızı birlikte <span className="text-accent">yeniden</span> tasarlayalım.
            </p>
            <p className="mt-4 max-w-xl text-white/65">Ölçü, model ve bütçe seçeneklerini yerinde konuşalım; kalem kalem yazılı teklif hazırlayalım.</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href="/teklif-al" className="cta-ring relative inline-flex min-h-12 items-center gap-2 overflow-hidden rounded-full bg-primary px-6 font-semibold text-white">
              <span aria-hidden="true" className="cta-shine" />
              Ücretsiz Keşif İste <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 font-semibold hover:bg-white/10">
                <WhatsAppIcon aria-hidden="true" className="size-4" /> WhatsApp
              </a>
            )}
          </div>
        </div>

        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Logo tone="light" className="h-16 sm:h-16" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              İstanbul Anadolu Yakası&apos;nda alçıpan, asma tavan, dekoratif duvar uygulamaları ve anahtar teslim tadilat.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {phone && (
                <li>
                  <a href={phone.href} className="inline-flex min-h-11 items-center gap-3 text-white/85 hover:text-white">
                    <Phone aria-hidden="true" className="size-4 text-[#ff5a4d]" /> {phone.label}
                  </a>
                </li>
              )}
              {email && (
                <li>
                  <a href={`mailto:${email}`} className="inline-flex min-h-11 items-center gap-3 text-white/85 hover:text-white">
                    <Mail aria-hidden="true" className="size-4 text-[#ff5a4d]" /> {email}
                  </a>
                </li>
              )}
              {address && (
                <li className="flex gap-3 text-white/70">
                  <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#ff5a4d]" /> {address}
                </li>
              )}
              {hours && (
                <li className="flex gap-3 text-white/70">
                  <Clock3 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#ff5a4d]" /> {hours}
                </li>
              )}
            </ul>
          </div>

          <FooterCol title="Hizmetler" links={services.slice(0, 8).map((s) => ({ label: s.title, href: `/hizmetler/${s.slug}` }))} more={{ label: "Tüm hizmetler", href: "/hizmetler" }} />
          <FooterCol title="Hizmet Bölgeleri" links={districts.map((d) => ({ label: `${d.name} Dekorasyon`, href: `/hizmet-bolgeleri/${d.slug}` }))} columns />
          <FooterCol
            title="Kurumsal"
            links={[
              { label: "Hakkımızda", href: "/hakkimizda" },
              { label: "Blog", href: "/blog" },
              { label: "Sık Sorulan Sorular", href: "/sik-sorulan-sorular" },
              { label: "Teklif Al", href: "/teklif-al" },
              { label: "İletişim", href: "/iletisim" },
            ]}
          />
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 pb-28 pt-6 text-sm text-white/50 lg:flex-row lg:items-center lg:justify-between lg:pb-6">
          <p>© {year} UFUK Tadilat ve Dekorasyon. Tüm hakları saklıdır.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-11 items-center hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p>
            Tasarım ve yazılım:{" "}
            <a href="https://www.3ytasarim.com" target="_blank" rel="noopener" className="studio-credit group inline-flex min-h-11 items-center gap-1.5 font-semibold">
              <span className="studio-credit-text">3Y Tasarım &amp; Yazılım Hizmetleri</span>
              <span aria-hidden="true" className="studio-credit-arrow">↗</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links, more, columns = false }: { title: string; links: { label: string; href: string }[]; more?: { label: string; href: string }; columns?: boolean }) {
  return (
    <div>
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-white/45">{title}</p>
      <ul className={columns ? "grid grid-cols-2 gap-x-4 sm:grid-cols-1" : ""}>
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="inline-flex min-h-10 items-center text-sm text-white/75 transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
        {more && (
          <li>
            <Link href={more.href} className="inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-[#ff5a4d] hover:underline">
              {more.label} <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </Link>
          </li>
        )}
      </ul>
    </div>
  );
}
