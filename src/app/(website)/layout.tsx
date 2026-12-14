import { SiteHeader, type HeaderData } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { MobileActionBar } from "@/components/layout/mobile-action-bar";
import { FloatingContact } from "@/components/layout/floating-contact";
import { AssistantLazy } from "@/components/assistant/assistant-lazy";
import { RevealObserver } from "@/components/shared/reveal-observer";
import { SpotlightTracker } from "@/components/shared/spotlight-tracker";
import { mainNav } from "@/content/settings";
import { media, mediaByKey } from "@/content/media";
import { districts } from "@/content/regions";
import { serviceCategories, services } from "@/content/services";
import { phoneLink, whatsappHref } from "@/lib/contact";
import { getSiteSettings } from "@/server/settings";
import type { ServiceCategory } from "@/types/content";

export default async function WebsiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();
  const phone = phoneLink(settings);
  const whatsapp = whatsappHref(settings);

  const headerData: HeaderData = {
    nav: mainNav,
    phone,
    whatsapp,
    serviceGroups: (Object.keys(serviceCategories) as ServiceCategory[]).map((key) => ({
      key,
      title: serviceCategories[key].title,
      items: services
        .filter((s) => s.category === key)
        .map((s) => ({ slug: s.slug, title: s.title, excerpt: s.excerpt, icon: s.icon, image: mediaByKey(s.imageKey).src })),
    })),
    districts: districts.map(({ slug, name }) => ({ slug, name })),
    regionImage: media.anadoluCoast.src,
  };

  return (
    <>
      <a href="#icerik" className="sr-only z-[100] rounded-full bg-primary px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        İçeriğe geç
      </a>
      <SiteHeader data={headerData} />
      <main id="icerik">
        {children}
      </main>
      <SiteFooter />
      {/* Mobil alt eylem çubuğu footer'ı örtmesin */}
      <div aria-hidden="true" className="h-20 lg:hidden" />
      <MobileActionBar phone={phone} whatsapp={whatsapp} />
      <FloatingContact phone={phone} whatsapp={whatsapp} instagram={settings.social.find((s) => /instagram\.com/i.test(s.href))?.href ?? null} />
      <AssistantLazy />
      <RevealObserver />
      <SpotlightTracker />
    </>
  );
}
