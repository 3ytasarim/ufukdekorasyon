import Link from "next/link";
import { ClipboardList, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

/** Mobilde ekranın altında sabit eylem çubuğu (ara / WhatsApp / keşif). */
export function MobileActionBar({ phone, whatsapp }: { phone: { label: string; href: string } | null; whatsapp: string | null }) {
  return (
    <div className="glass fixed inset-x-0 bottom-0 z-40 border-t border-border pb-[env(safe-area-inset-bottom)] lg:hidden">
      <div className="grid auto-cols-fr grid-flow-col gap-1 p-2">
        {phone && (
          <a href={phone.href} className="flex min-h-12 flex-col items-center justify-center rounded-xl text-xs font-semibold text-foreground">
            <Phone aria-hidden="true" className="mb-0.5 size-5 text-primary" /> Ara
          </a>
        )}
        {whatsapp && (
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="flex min-h-12 flex-col items-center justify-center rounded-xl text-xs font-semibold text-foreground">
            <WhatsAppIcon aria-hidden="true" className="mb-0.5 size-5 text-[#1fa855]" /> WhatsApp
          </a>
        )}
        <Link href="/teklif-al" className="flex min-h-12 flex-col items-center justify-center rounded-xl bg-primary text-xs font-semibold text-white">
          <ClipboardList aria-hidden="true" className="mb-0.5 size-5" /> Ücretsiz Keşif
        </Link>
      </div>
    </div>
  );
}
