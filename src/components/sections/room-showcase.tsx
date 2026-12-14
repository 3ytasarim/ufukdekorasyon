"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

export interface Room {
  id: string;
  name: string;
  kicker: string;
  summary: string;
  image: { src: string; alt: string };
  services: { slug: string; title: string }[];
  tip: string;
}

/**
 * Mekân bazlı uygulama vitrini — 21st.dev "Featured Project Hero" bileşeninden uyarlandı:
 * erişilebilir sekmeler (ok tuşları, Home/End), panel giriş animasyonu, proje teknik notu.
 */
export function RoomShowcase({ rooms }: { rooms: Room[] }) {
  const uid = useId();
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const [index, setIndex] = useState(0);
  const room = rooms[index]!;
  const panelId = `${uid}-panel`;

  const select = (i: number, focus = false) => {
    setIndex(i);
    if (focus) tabs.current[i]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Mekân seçin" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-4 [scrollbar-width:thin]">
        {rooms.map((r, i) => (
          <button
            key={r.id}
            ref={(n) => {
              tabs.current[i] = n;
            }}
            type="button"
            role="tab"
            id={`${uid}-tab-${i}`}
            aria-controls={panelId}
            aria-selected={i === index}
            tabIndex={i === index ? 0 : -1}
            onClick={() => select(i)}
            onKeyDown={(e) => {
              if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
              e.preventDefault();
              const next = e.key === "Home" ? 0 : e.key === "End" ? rooms.length - 1 : (i + (e.key === "ArrowRight" ? 1 : -1) + rooms.length) % rooms.length;
              select(next, true);
            }}
            className={
              "inline-flex min-h-12 shrink-0 items-center gap-2.5 rounded-xl border py-2 pl-2 pr-4 text-sm font-medium transition-colors " +
              (i === index ? "border-foreground/80 bg-foreground text-background" : "border-border bg-surface text-muted hover:text-foreground")
            }
          >
            <span className={"grid size-7 place-items-center rounded-lg text-[0.6875rem] tabular-nums " + (i === index ? "bg-primary text-white" : "bg-stone text-muted")}>
              {String(i + 1).padStart(2, "0")}
            </span>
            {r.name}
          </button>
        ))}
      </div>

      <article key={room.id} id={panelId} role="tabpanel" aria-labelledby={`${uid}-tab-${index}`} tabIndex={0} className="panel-enter mt-4 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-14">
        <div className="relative aspect-[5/4] overflow-hidden rounded-[1.75rem] border border-border bg-stone">
          <Image src={room.image.src} alt={room.image.alt} fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
          <span className="glass absolute bottom-4 left-4 rounded-full border border-white/40 px-4 py-2 text-xs font-semibold text-foreground">Temsili görsel</span>
        </div>
        <div>
          <p className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            {room.kicker}
          </p>
          <h3 className="mt-4 font-display text-[clamp(1.875rem,1.4rem+1.8vw,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.04em] text-foreground">{room.name}</h3>
          <p className="mt-4 max-w-[46ch] leading-relaxed text-muted">{room.summary}</p>
          <ul aria-label="Uygun hizmetler" className="mt-6 flex flex-wrap gap-2">
            {room.services.map((s) => (
              <li key={s.slug}>
                <Link href={`/hizmetler/${s.slug}`} className="inline-flex min-h-10 items-center rounded-lg border border-border bg-surface px-3 text-sm text-foreground transition-colors hover:border-primary hover:text-primary">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-7 border-t border-border pt-5">
            <span className="block text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-muted">Usta notu</span>
            <p className="mt-2 max-w-[44ch] text-sm leading-relaxed text-foreground">{room.tip}</p>
          </div>
          <Link href="/teklif-al" className="mt-7 inline-flex min-h-12 items-center gap-6 rounded-xl bg-primary px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90">
            {room.name} için keşif iste <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </article>
    </div>
  );
}
