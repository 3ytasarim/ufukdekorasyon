"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, ChevronDown, MapPin, Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { ServiceIcon } from "@/components/ui/service-icon";
import { cn } from "@/lib/utils";
import type { IconKey, NavItem } from "@/types/content";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

export interface HeaderData {
  nav: NavItem[];
  phone: { label: string; href: string } | null;
  whatsapp: string | null;
  serviceGroups: {
    key: string;
    title: string;
    items: { slug: string; title: string; excerpt: string; icon: IconKey; image: string }[];
  }[];
  districts: { slug: string; name: string }[];
  regionImage: string;
}

export function SiteHeader({ data }: { data: HeaderData }) {
  const path = usePathname();
  const [open, setOpen] = useState<"services" | "regions" | null>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [preview, setPreview] = useState(data.serviceGroups[0]?.items[0] ?? null);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Sayfa değişince menüleri kapat (render sırasında türetilmiş durum güncellemesi)
  const [lastPath, setLastPath] = useState(path);
  if (lastPath !== path) {
    setLastPath(path);
    setOpen(null);
    setMobile(false);
  }

  useEffect(() => {
    if (!open && !mobile) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, mobile]);

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const enter = (k: "services" | "regions") => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpen(k);
  };
  const leave = () => {
    closeTimer.current = window.setTimeout(() => setOpen(null), 160);
  };

  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <header className={cn("sticky top-0 z-50 transition-[background-color,box-shadow] duration-300", scrolled || open ? "glass shadow-[0_1px_0_var(--border)]" : "bg-background")}>
      <div className="container-page flex h-[var(--header-h)] items-center gap-6">
        <Logo priority className="h-12 sm:h-14 xl:h-[3.75rem]" />

        <nav aria-label="Ana menü" className="ml-auto hidden lg:block" onMouseLeave={leave}>
          <ul className="flex items-center gap-1">
            {data.nav.map((item) => (
              <li key={item.href} onMouseEnter={() => (item.children ? enter(item.children) : leave())}>
                {item.children ? (
                  <button
                    type="button"
                    aria-expanded={open === item.children}
                    aria-controls={`mega-${item.children}`}
                    onClick={() => setOpen(open === item.children ? null : item.children!)}
                    className={cn(
                      "inline-flex min-h-11 items-center gap-1 rounded-full px-4 text-[0.9375rem] font-medium transition-colors",
                      isActive(item.href) || open === item.children ? "text-foreground" : "text-foreground/75 hover:text-foreground",
                    )}
                  >
                    {item.label}
                    <ChevronDown aria-hidden="true" className={cn("size-4 transition-transform duration-300", open === item.children && "rotate-180")} />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "relative inline-flex min-h-11 items-center rounded-full px-4 text-[0.9375rem] font-medium transition-colors",
                      isActive(item.href) ? "text-foreground" : "text-foreground/75 hover:text-foreground",
                    )}
                  >
                    {item.label}
                    {isActive(item.href) && <span aria-hidden="true" className="absolute inset-x-4 bottom-1.5 h-0.5 rounded-full bg-primary" />}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {open === "services" && (
            <div id="mega-services" onMouseEnter={() => enter("services")} className="header-drop absolute inset-x-0 top-full border-y border-border bg-surface shadow-lg">
              <div className="container-page grid gap-8 py-8 xl:grid-cols-[1fr_340px]">
                <div className="grid gap-x-8 gap-y-6 md:grid-cols-2 xl:grid-cols-4">
                  {data.serviceGroups.map((g) => (
                    <div key={g.key}>
                      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">{g.title}</p>
                      <ul className="space-y-0.5">
                        {g.items.map((s) => (
                          <li key={s.slug}>
                            <Link
                              href={`/hizmetler/${s.slug}`}
                              onMouseEnter={() => setPreview(s)}
                              onFocus={() => setPreview(s)}
                              className="group flex min-h-11 items-center gap-3 rounded-xl px-2 py-1.5 transition-colors hover:bg-cream"
                            >
                              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                                <ServiceIcon name={s.icon} className="size-[1.125rem]" />
                              </span>
                              <span className="text-[0.9375rem] font-medium text-foreground">{s.title}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                {preview && (
                  <Link href={`/hizmetler/${preview.slug}`} className="group relative hidden min-h-[300px] overflow-hidden rounded-[1.5rem] bg-ink xl:block">
                    <Image key={preview.image} src={preview.image} alt="" fill sizes="340px" className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
                    <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                    <span className="absolute inset-x-0 bottom-0 p-6 text-white">
                      <span className="block font-display text-xl font-bold">{preview.title}</span>
                      <span className="mt-1.5 block text-sm leading-relaxed text-white/75">{preview.excerpt}</span>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
                        Hizmeti incele <ArrowUpRight aria-hidden="true" className="size-4" />
                      </span>
                    </span>
                  </Link>
                )}
              </div>
              <div className="border-t border-border bg-cream">
                <div className="container-page flex min-h-14 items-center justify-between gap-4 text-sm">
                  <span className="text-muted">Aradığınız uygulama listede yok mu? Keşifte birlikte planlayalım.</span>
                  <Link href="/hizmetler" className="inline-flex min-h-11 items-center gap-1 font-semibold text-primary hover:underline">
                    Tüm hizmetler <ArrowUpRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {open === "regions" && (
            <div id="mega-regions" onMouseEnter={() => enter("regions")} className="header-drop absolute inset-x-0 top-full border-y border-border bg-surface shadow-lg">
              <div className="container-page grid gap-8 py-8 xl:grid-cols-[340px_1fr]">
                <div className="relative hidden min-h-[260px] overflow-hidden rounded-[1.5rem] bg-ink xl:block">
                  <Image src={data.regionImage} alt="" fill sizes="340px" className="object-cover opacity-75" />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <span className="block font-display text-xl font-bold">İstanbul Anadolu Yakası</span>
                    <span className="mt-1.5 block text-sm text-white/75">14 ilçe ve tüm mahallelerinde keşif ve uygulama.</span>
                  </span>
                </div>
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">Hizmet verdiğimiz ilçeler</p>
                  <ul className="grid grid-cols-2 gap-1 sm:grid-cols-3 xl:grid-cols-4">
                    {data.districts.map((d) => (
                      <li key={d.slug}>
                        <Link href={`/hizmet-bolgeleri/${d.slug}`} className="group flex min-h-11 items-center gap-2 rounded-xl px-3 text-[0.9375rem] font-medium hover:bg-cream">
                          <MapPin aria-hidden="true" className="size-4 text-primary" />
                          {d.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href="/hizmet-bolgeleri" className="mt-5 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-primary hover:underline">
                    Tüm bölgeler ve mahalleler <ArrowUpRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-2">
          {data.phone && (
            <a href={data.phone.href} className="hidden min-h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold text-foreground hover:bg-foreground/5 2xl:inline-flex">
              <Phone aria-hidden="true" className="size-4 text-primary" />
              {data.phone.label}
            </a>
          )}
          <Link
            href="/teklif-al"
            className="cta-ring relative hidden min-h-11 items-center gap-2 overflow-hidden rounded-full bg-primary px-5 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgb(196_13_13/0.8)] transition-colors hover:bg-primary-strong sm:inline-flex"
          >
            <span aria-hidden="true" className="cta-shine" />
            Ücretsiz Keşif İste
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
          <button
            type="button"
            onClick={() => setMobile(true)}
            aria-label="Menüyü aç"
            aria-expanded={mobile}
            className="grid size-12 place-items-center rounded-full border border-border bg-surface lg:hidden"
          >
            <Menu aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>

      {/* Portal: başlığın backdrop-filter'ı fixed paneli kendi yüksekliğine hapsetmesin */}
      {mobile && createPortal(
        <div className="fixed inset-0 z-[80] lg:hidden" role="dialog" aria-modal="true" aria-label="Menü">
          <button type="button" aria-label="Menüyü kapat" className="fade-in absolute inset-0 bg-black/50" onClick={() => setMobile(false)} />
          <div className="mobile-panel absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-surface shadow-lg">
            <div className="flex h-[var(--header-h)] items-center justify-between border-b border-border px-5">
              <Logo className="h-12 sm:h-12" />
              <button type="button" onClick={() => setMobile(false)} aria-label="Menüyü kapat" className="grid size-12 place-items-center rounded-full border border-border">
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
            <nav aria-label="Mobil menü" className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="space-y-1">
                {data.nav.map((item) => (
                  <li key={item.href}>
                    {item.children ? (
                      <details className="group">
                        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between rounded-xl px-3 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                          {item.label}
                          <ChevronDown aria-hidden="true" className="size-5 transition-transform group-open:rotate-180" />
                        </summary>
                        <ul className="mb-2 ml-3 border-l border-border pl-3">
                          {item.children === "services"
                            ? data.serviceGroups.flatMap((g) => g.items).map((s) => (
                                <li key={s.slug}>
                                  <Link href={`/hizmetler/${s.slug}`} className="flex min-h-11 items-center rounded-lg px-2 text-[0.9375rem] text-foreground/85">
                                    {s.title}
                                  </Link>
                                </li>
                              ))
                            : data.districts.map((d) => (
                                <li key={d.slug}>
                                  <Link href={`/hizmet-bolgeleri/${d.slug}`} className="flex min-h-11 items-center rounded-lg px-2 text-[0.9375rem] text-foreground/85">
                                    {d.name}
                                  </Link>
                                </li>
                              ))}
                          <li>
                            <Link href={item.href} className="flex min-h-11 items-center rounded-lg px-2 text-[0.9375rem] font-semibold text-primary">
                              Tümünü gör
                            </Link>
                          </li>
                        </ul>
                      </details>
                    ) : (
                      <Link href={item.href} className="flex min-h-12 items-center rounded-xl px-3 text-lg font-semibold">
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
            <div className="grid gap-2 border-t border-border p-5">
              <Link href="/teklif-al" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary font-semibold text-white">
                Ücretsiz Keşif İste <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
              <div className="grid grid-cols-2 gap-2">
                {data.phone && (
                  <a href={data.phone.href} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border font-semibold">
                    <Phone aria-hidden="true" className="size-4" /> Ara
                  </a>
                )}
                {data.whatsapp && (
                  <a href={data.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border font-semibold">
                    <WhatsAppIcon aria-hidden="true" className="size-4" /> WhatsApp
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </header>
  );
}
