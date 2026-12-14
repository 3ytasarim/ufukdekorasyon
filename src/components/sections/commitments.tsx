import { BadgeCheck, Brush, FileText, Layers3, ScanLine, ShieldCheck } from "lucide-react";
import { Photo } from "@/components/ui/photo";
import { SectionHeading } from "@/components/ui/section-heading";
import { media } from "@/content/media";

const ITEMS = [
  { icon: ScanLine, title: "Lazerle hizalama", text: "Duvar, tavan ve çıta hatları lazer terazisiyle işaretlenir; göz kararı çalışılmaz." },
  { icon: Layers3, title: "Doğru malzeme", text: "Islak hacimde suya, riskli alanda yangına dayanıklı levha; ihtiyaca uygun profil ve dolgu." },
  { icon: Brush, title: "Derz ve macun işçiliği", text: "Bantlama, kat kat macun ve zımpara ile boyaya hazır, düz yüzey." },
  { icon: ShieldCheck, title: "Eşya ve zemin koruması", text: "Örtü, koruyucu karton ve bantla çalışılır; toz kontrol altında tutulur." },
  { icon: FileText, title: "Yazılı teklif", text: "Kapsam, malzeme ve iş programı kalem kalem yazılı olarak paylaşılır." },
  { icon: BadgeCheck, title: "Kontrollü teslim", text: "Teslimde kontrol listesiyle birlikte gezilir, eksikler tamamlanır." },
];

/** "Neden UFUK?" — doğrulanabilir çalışma ilkeleri (rakam/yıl iddiası yok). */
export function Commitments() {
  return (
    <section className="container-page section-y" aria-label="Çalışma ilkelerimiz">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-center">
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-panel)] bg-stone">
            <Photo asset={media.drywallFrame} sizes="(min-width:1024px) 40vw, 100vw" />
          </div>
          <div className="absolute -bottom-6 -right-2 max-w-[260px] rounded-2xl border border-border bg-surface p-5 shadow-md sm:-right-6">
            <p className="font-display text-lg font-bold">Ölçü iki kere alınır.</p>
            <p className="mt-1 text-sm text-muted">Keşifte ve uygulama başlamadan önce; kesimler ancak ondan sonra yapılır.</p>
          </div>
        </div>
        <div>
          <SectionHeading eyebrow="Neden UFUK?" title="İşçiliği görünmeyen yerden" accent="başlatıyoruz." description="Güzel bir tavanın ya da duvarın kalitesi; karkasta, derzde ve hazırlıkta belli olur. Her işte aynı ilkelere bağlı kalıyoruz." />
          <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {ITEMS.map((it, i) => (
              <li key={it.title} data-reveal style={{ "--reveal-i": i % 2 } as React.CSSProperties} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                  <it.icon aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-foreground">{it.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{it.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
