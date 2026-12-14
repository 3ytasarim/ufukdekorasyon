import { Plus } from "lucide-react";
import { JsonLd } from "@/components/shared/json-ld";
import { faqJsonLd } from "@/lib/seo/jsonld";
import type { FaqItem } from "@/types/content";

/** Erişilebilir SSS (details/summary — JS gerektirmez) + FAQPage şeması. */
export function FaqList({ items, schema = true }: { items: FaqItem[]; schema?: boolean }) {
  return (
    <>
      {schema && <JsonLd data={faqJsonLd(items)} />}
      <div className="divide-y divide-border border-y border-border">
        {items.map((f, i) => (
          <details key={f.q} className="faq-item group" data-reveal style={{ "--reveal-i": i } as React.CSSProperties}>
            <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-5 text-left">
              <h3 className="text-h3 font-bold text-foreground">{f.q}</h3>
              <span className="grid size-10 shrink-0 place-items-center rounded-full border border-border-strong transition-colors group-open:border-primary group-open:bg-primary group-open:text-white">
                <Plus aria-hidden="true" className="faq-icon size-4 transition-transform duration-300" />
              </span>
            </summary>
            <p className="max-w-3xl pb-6 pr-12 leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </>
  );
}
