import { ClipboardList, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

const item =
  "group/fc pointer-events-auto relative flex h-12 items-center justify-end overflow-hidden rounded-l-2xl pl-3 pr-3 text-white shadow-[0_12px_30px_-12px_rgb(0_0_0/0.45)] transition-[padding,transform] duration-300 ease-[var(--ease-out)] hover:pl-5 focus-visible:pl-5 sm:h-14 sm:pr-4";
const label =
  "max-w-0 whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 ease-[var(--ease-out)] group-hover/fc:mr-2.5 group-hover/fc:max-w-40 group-hover/fc:opacity-100 group-focus-visible/fc:mr-2.5 group-focus-visible/fc:max-w-40 group-focus-visible/fc:opacity-100";

/**
 * Sağ ortada sabit iletişim düğmeleri. WhatsApp yalnız panelde numara girilince görünür;
 * Instagram site ayarlarındaki sosyal profilden gelir.
 */
export function FloatingContact({
  phone,
  whatsapp,
  instagram,
}: {
  phone: { label: string; href: string } | null;
  whatsapp: string | null;
  instagram: string | null;
}) {
  return (
    <nav
      aria-label="Hızlı iletişim"
      className="pointer-events-none fixed right-0 top-1/2 z-40 flex -translate-y-1/2 flex-col items-end gap-2 max-lg:top-[42%]"
    >
      {whatsapp && (
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={`${item} bg-[#1fa855] hover:bg-[#178f47]`}>
          <span aria-hidden="true" className={label}>WhatsApp&apos;tan yazın</span>
          <WhatsAppIcon className="size-6 shrink-0" />
          <span className="sr-only">WhatsApp ile yazın (yeni sekmede açılır)</span>
        </a>
      )}
      {phone && (
        <a href={phone.href} className={`${item} bg-ink hover:bg-black`}>
          <span aria-hidden="true" className={label}>{phone.label}</span>
          <Phone aria-hidden="true" className="size-6 shrink-0" />
          <span className="sr-only">Telefonla arayın: {phone.label}</span>
        </a>
      )}
      {instagram && (
        <a
          href={instagram}
          target="_blank"
          rel="noopener noreferrer"
          className={`${item} bg-[linear-gradient(135deg,#f58529_0%,#dd2a7b_45%,#8134af_80%,#515bd4_100%)]`}
        >
          <span aria-hidden="true" className={label}>Instagram&apos;da takip edin</span>
          <InstagramIcon className="size-6 shrink-0" />
          <span className="sr-only">Instagram profilimiz (yeni sekmede açılır)</span>
        </a>
      )}
      <a href="/teklif-al" className={`${item} bg-primary hover:bg-primary-strong`}>
        <span aria-hidden="true" className={label}>Ücretsiz keşif iste</span>
        <ClipboardList aria-hidden="true" className="size-6 shrink-0" />
        <span className="sr-only">Ücretsiz keşif iste</span>
      </a>
    </nav>
  );
}
