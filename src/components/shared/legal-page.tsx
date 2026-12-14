import { PageHero } from "@/components/shared/page-hero";
import { getSiteSettings } from "@/server/settings";
import { verified } from "@/lib/contact";

/** Yasal metin iskeleti: başlık + taslak uyarısı + bölümler. */
export async function LegalPage({ title, path, lead, sections }: { title: string; path: string; lead: string; sections: { h: string; p: React.ReactNode }[] }) {
  const s = await getSiteSettings();
  const legal = verified(s.legalName) ?? s.businessName;
  return (
    <>
      <PageHero crumbs={[{ name: title, path }]} eyebrow="Yasal" title={title} lead={lead} />
      <div className="container-page section-y">
        <div className="prose-ufuk mx-auto max-w-[72ch]">
          <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm">
            Bu metin taslaktır; işletmenin ticari unvanı ve adres bilgileri tamamlandığında hukuki kontrolden geçirilerek güncellenecektir.
          </p>
          <p>Veri sorumlusu: <strong>{legal}</strong>{verified(s.address) ? `, ${verified(s.address)}` : ""}{verified(s.email) ? ` · ${verified(s.email)}` : ""}</p>
          {sections.map((x) => (
            <section key={x.h}>
              <h2>{x.h}</h2>
              {typeof x.p === "string" ? <p>{x.p}</p> : x.p}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
