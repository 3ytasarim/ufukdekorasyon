import { services } from "@/content/services";

/** Hizmet adlarının aktığı şerit (dekoratif; ekran okuyucudan gizli). */
export function Marquee() {
  const items = [...services, ...services];
  return (
    <div aria-hidden="true" className="relative overflow-hidden border-y border-border bg-surface py-5 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className="animate-marquee flex w-max gap-10">
        {items.map((s, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-xl font-bold tracking-[-0.02em] text-foreground/80">
            {s.title}
            <span className="size-2 rotate-45 bg-primary" />
          </span>
        ))}
      </div>
    </div>
  );
}
