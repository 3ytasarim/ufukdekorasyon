import { ClipboardList, Hammer, MessagesSquare, Ruler, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

const STEPS = [
  { icon: MessagesSquare, title: "Talebinizi alalım", text: "Form, telefon veya WhatsApp ile ne yaptırmak istediğinizi kısaca anlatın; uygun keşif zamanını birlikte belirleyelim." },
  { icon: Ruler, title: "Yerinde keşif ve ölçü", text: "Mekânı görür, ölçüleri lazerle alır; model, malzeme ve aydınlatma seçeneklerini yerinde konuşuruz." },
  { icon: ClipboardList, title: "Yazılı teklif ve iş programı", text: "Kalem kalem fiyatlandırılmış teklif ve tahmini iş takvimi yazılı olarak iletilir; sürpriz kalem bırakmayız." },
  { icon: Hammer, title: "Korumalı ve planlı uygulama", text: "Eşya ve zeminler korunur, işler planlanan sırayla ilerler; her gün sonunda alan toparlanır." },
  { icon: Sparkles, title: "Kontrol ve temiz teslim", text: "Son temizlik yapılır, kontrol listesiyle birlikte gezilir; eksik varsa tamamlanarak teslim edilir." },
];

export function Process() {
  return (
    <section className="section-y bg-cream" aria-label="Çalışma sürecimiz">
      <div className="container-page grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
          <SectionHeading eyebrow="Nasıl çalışıyoruz?" title="Keşiften teslime" accent="5 net adım." description="Tadilatta en çok yorulan şey belirsizliktir. Bu yüzden her işi aynı şeffaf süreçle yürütüyoruz: ne yapılacağını, hangi sırayla ve ne kadara yapılacağını en baştan yazılı olarak bilirsiniz." />
        </div>
        <ol className="relative space-y-4">
          <span aria-hidden="true" className="absolute bottom-8 left-[2.15rem] top-8 w-px bg-gradient-to-b from-primary via-border-strong to-transparent" />
          {STEPS.map((s, i) => (
            <li key={s.title} data-reveal style={{ "--reveal-i": i } as React.CSSProperties} className="relative flex gap-5 rounded-[var(--radius-card)] border border-border bg-surface p-5 sm:p-6">
              <span className="relative z-10 grid size-11 shrink-0 place-items-center rounded-xl bg-ink text-white dark:bg-primary">
                <s.icon aria-hidden="true" className="size-5" />
              </span>
              <div>
                <p className="text-xs font-semibold tabular-nums tracking-[0.14em] text-primary">ADIM {String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 font-display text-h3 font-bold">{s.title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
