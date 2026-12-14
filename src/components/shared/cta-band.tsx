import { ArrowUpRight, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { media } from "@/content/media";
import { phoneLink, whatsappHref } from "@/lib/contact";
import { getSiteSettings } from "@/server/settings";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

/** Sayfa sonu dönüşüm bandı. */
export async function CtaBand({
  title = "Ücretsiz keşif için",
  accent = "hemen yazın.",
  text = "Ölçü, model ve malzeme seçeneklerini yerinde konuşalım; işin kapsamını kalem kalem yazılı olarak paylaşalım.",
  context,
}: {
  title?: string;
  accent?: string;
  text?: string;
  context?: { service?: string; region?: string };
}) {
  const settings = await getSiteSettings();
  const phone = phoneLink(settings);
  const wa = whatsappHref(settings, context);
  return (
    <section className="container-page section-y">
      <div className="on-dark relative isolate overflow-hidden rounded-[var(--radius-panel)] bg-ink px-6 py-14 text-white sm:px-12 lg:px-16 lg:py-20">
        <div className="absolute inset-0 -z-10">
          <Photo asset={media.linearCeiling} sizes="100vw" decorative className="opacity-35" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(14_14_14/0.96),rgb(14_14_14/0.7)_60%,rgb(14_14_14/0.4))]" />
        </div>
        <div aria-hidden="true" className="animate-drift absolute -left-24 bottom-[-40%] -z-10 size-[520px] rounded-full bg-[radial-gradient(circle,rgb(196_13_13/0.45),transparent_65%)] blur-2xl" />
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <h2 className="text-h2 font-extrabold" data-reveal>
              {title} <span className="text-accent">{accent}</span>
            </h2>
            <p data-reveal className="mt-5 max-w-xl text-lead text-white/70">{text}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <ButtonLink href="/teklif-al" ring arrow>
              Teklif formu
            </ButtonLink>
            {wa && (
              <ButtonLink href={wa} variant="light" external>
                <WhatsAppIcon aria-hidden="true" className="size-4" /> WhatsApp
              </ButtonLink>
            )}
            {phone && (
              <ButtonLink href={phone.href} variant="light">
                <Phone aria-hidden="true" className="size-4" /> {phone.label}
              </ButtonLink>
            )}
            {!wa && !phone && (
              <ButtonLink href="/iletisim" variant="light">
                İletişim <ArrowUpRight aria-hidden="true" className="size-4" />
              </ButtonLink>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
