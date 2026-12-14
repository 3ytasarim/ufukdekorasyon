"use client";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUp, Check, Copy, Send, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AssistantReply, ChatTurn } from "@/lib/assistant/types";

type Msg = {
  id: number;
  from: "bot" | "user";
  text: string;
  links?: AssistantReply["links"];
  quick?: string[];
  whatsappText?: string | null;
  whatsappHref?: string | null;
};

const STORE = "ufuk_ai_v1";
const AUTO_KEY = "ufuk_ai_auto";
const AUTO_DELAY = 4000;
const WELCOME: Msg = {
  id: 0,
  from: "bot",
  text: "Merhaba, ben UFUK Asistan. Asma tavan, alçıpan, duvar çıtalama, boya ve tadilat hakkında sorularınızı yanıtlayabilirim. Ne yaptırmak istiyorsunuz?",
  quick: ["Salona asma tavan istiyorum", "Odayı alçıpanla bölmek", "Gergi tavan mı alçıpan mı?", "Fiyat nasıl belirleniyor?"],
};

const read = () => {
  try {
    return JSON.parse(window.sessionStorage.getItem(STORE) ?? "null") as Msg[] | null;
  } catch {
    return null;
  }
};
const write = (m: Msg[]) => {
  try {
    window.sessionStorage.setItem(STORE, JSON.stringify(m.slice(-30)));
  } catch {}
};

/** Asistan ikonu: UFUK amblemi (ev + U/F), beyaza boyanmış maske. */
function BrandIcon({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("block bg-current", className)}
      style={{
        WebkitMaskImage: "url(/images/brand/ufuk-icon.png)",
        maskImage: "url(/images/brand/ufuk-icon.png)",
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
      }}
    />
  );
}

export function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [copied, setCopied] = useState<number | null>(null);
  const [teaser, setTeaser] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const nextId = useRef(1);
  const autoOpened = useRef(false);

  // Oturum içi sohbeti geri yükle
  useEffect(() => {
    const t = window.setTimeout(() => {
      const saved = read();
      if (saved?.length) {
        setMsgs(saved);
        nextId.current = Math.max(...saved.map((m) => m.id)) + 1;
      }
    }, 0);
    return () => window.clearTimeout(t);
  }, []);

  // 4 sn sonra kendiliğinden aç (oturum başına bir kez). Mobilde tam ekran panel yerine karşılama balonu.
  useEffect(() => {
    let done = false;
    try {
      done = window.sessionStorage.getItem(AUTO_KEY) === "1";
    } catch {}
    // Form sayfalarında kendiliğinden açılma (kullanıcının yazdığı alanı bölmesin)
    if (done || window.location.pathname.startsWith("/teklif-al")) return;
    const t = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(AUTO_KEY, "1");
      } catch {}
      // Kullanıcı o sırada bir alana yazıyorsa paneli açma; yalnız balon göster
      const typing = document.activeElement?.matches("input, textarea, select, [contenteditable]");
      if (window.matchMedia("(min-width: 640px)").matches && !typing) {
        autoOpened.current = true;
        setOpen(true);
      } else setTeaser(true);
    }, Math.max(800, AUTO_DELAY - performance.now()));
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy, open]);

  useEffect(() => {
    if (!open) return;
    // Kendiliğinden açıldıysa odağı çalma; kullanıcı açtıysa yazı alanına odaklan
    const t = window.setTimeout(() => {
      if (!autoOpened.current) inputRef.current?.focus();
      autoOpened.current = false;
    }, 250);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const send = useCallback(
    async (raw: string) => {
      const text = raw.trim();
      if (!text || busy) return;
      const userMsg: Msg = { id: nextId.current++, from: "user", text };
      const history: ChatTurn[] = msgs
        .filter((m) => m.id !== 0)
        .map((m) => ({ role: m.from === "user" ? "user" : "assistant", text: m.text }));
      const withUser = [...msgs, userMsg];
      setMsgs(withUser);
      setInput("");
      setBusy(true);
      try {
        const res = await fetch("/api/asistan", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: text, history: history.slice(-10) }),
        });
        const data = (await res.json()) as Partial<AssistantReply> & { error?: string };
        const bot: Msg = {
          id: nextId.current++,
          from: "bot",
          text: data.text ?? data.error ?? "Bir sorun oluştu, lütfen tekrar deneyin.",
          links: data.links,
          quick: data.quick,
          whatsappText: data.whatsappText,
          whatsappHref: data.whatsappHref,
        };
        const next = [...withUser, bot];
        setMsgs(next);
        write(next);
      } catch {
        setMsgs([...withUser, { id: nextId.current++, from: "bot", text: "Bağlantı kurulamadı. Lütfen tekrar deneyin." }]);
      } finally {
        setBusy(false);
      }
    },
    [busy, msgs],
  );

  const reset = () => {
    setMsgs([WELCOME]);
    try {
      window.sessionStorage.removeItem(STORE);
    } catch {}
  };

  const copy = async (m: Msg) => {
    if (!m.whatsappText) return;
    try {
      await navigator.clipboard.writeText(m.whatsappText);
      setCopied(m.id);
      window.setTimeout(() => setCopied(null), 2000);
    } catch {}
  };

  const last = msgs[msgs.length - 1];

  return (
    <div className="fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] right-4 z-[70] flex flex-col items-end gap-3 sm:right-6 lg:bottom-6">
      {/* Sohbet paneli */}
      {open && (
          <section
            role="dialog"
            aria-modal="false"
            aria-label="UFUK Asistan"
            className="ai-pop fixed inset-x-3 bottom-3 top-20 flex origin-bottom-right flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#141414] text-white shadow-[0_40px_80px_-20px_rgb(0_0_0/0.6)] sm:absolute sm:inset-auto sm:bottom-[4.75rem] sm:right-0 sm:h-[min(640px,calc(100svh-8rem))] sm:w-[400px]"
          >
            {/* Başlık */}
            <header className="relative overflow-hidden px-5 pb-4 pt-5">
              <div aria-hidden="true" className="animate-aurora-a absolute -left-16 -top-20 size-56 rounded-full bg-[#c40d0d]/45 blur-3xl" />
              <div aria-hidden="true" className="animate-aurora-b absolute -right-16 -top-10 size-48 rounded-full bg-[#7a0808]/50 blur-3xl" />
              <div className="relative flex items-center gap-3">
                <span className="relative grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-[#e01b1b] to-[#9e0a0a] text-white shadow-lg">
                  <BrandIcon className="size-6" />
                  <span className="absolute -right-0.5 -top-0.5 size-3 rounded-full border-2 border-[#141414] bg-[#4ade80]" />
                </span>
                <div className="flex-1">
                  <p className="flex items-center gap-1.5 font-display text-lg font-bold">
                    UFUK <span className="text-[#ff7a6e]">Asistan</span>
                    <Sparkles aria-hidden="true" className="size-4 text-[#ffb4ac]" />
                  </p>
                  <p className="text-xs text-white/60">Yapay zekâ destekli tadilat asistanı</p>
                </div>
                <button
                  type="button"
                  onClick={reset}
                  className="rounded-full px-2.5 py-1.5 text-xs font-medium text-white/60 hover:bg-white/10 hover:text-white"
                >
                  Yeni sohbet
                </button>
                <button
                  type="button"
                  aria-label="Asistanı kapat"
                  onClick={() => setOpen(false)}
                  className="grid size-10 place-items-center rounded-full bg-white/10 hover:bg-white/20"
                >
                  <X aria-hidden="true" className="size-5" />
                </button>
              </div>
            </header>

            {/* Mesajlar */}
            <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto overscroll-contain bg-[#1b1a19] px-4 py-5" aria-live="polite">
              {msgs.map((m) => (
                <div key={m.id} className={cn("flex flex-col gap-2", m.from === "user" ? "items-end" : "items-start")}>
                  <div
                    className={cn(
                      "max-w-[86%] whitespace-pre-line rounded-2xl px-4 py-3 text-[0.9375rem] leading-relaxed",
                      m.from === "user"
                        ? "rounded-br-md bg-gradient-to-br from-[#d91414] to-[#a10b0b] text-white"
                        : "rounded-bl-md border border-white/10 bg-white/[0.06] text-white/90",
                    )}
                  >
                    {m.text}
                  </div>

                  {m.whatsappText && (
                    <div className="w-[92%] overflow-hidden rounded-2xl border border-[#4ade80]/30 bg-[#0f2e25]">
                      <p className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#86efac]">
                        <WhatsAppIcon aria-hidden="true" className="size-4" /> Hazırlanan WhatsApp mesajı
                      </p>
                      <p className="px-4 py-3 text-sm leading-relaxed text-white/85">{m.whatsappText}</p>
                      <div className="flex gap-2 px-3 pb-3">
                        {m.whatsappHref ? (
                          <a
                            href={m.whatsappHref}
                            target="_blank"
                            rel="noopener"
                            className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#25d366] font-semibold text-[#052e16] transition-transform hover:-translate-y-0.5"
                          >
                            <WhatsAppIcon aria-hidden="true" className="size-4" /> WhatsApp ile gönder
                          </a>
                        ) : (
                          <Link
                            href="/teklif-al"
                            onClick={() => setOpen(false)}
                            className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#c40d0d] px-3 text-sm font-semibold text-white hover:bg-[#9e0a0a]"
                          >
                            Teklif formuna geç →
                          </Link>
                        )}
                        <button
                          type="button"
                          onClick={() => copy(m)}
                          aria-label="Mesajı kopyala"
                          className="grid size-11 place-items-center rounded-xl bg-white/10 hover:bg-white/20"
                        >
                          {copied === m.id ? <Check aria-hidden="true" className="size-4 text-[#86efac]" /> : <Copy aria-hidden="true" className="size-4" />}
                        </button>
                      </div>
                    </div>
                  )}

                  {m.links && m.links.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {m.links.map((l) => (
                        <Link
                          key={l.href}
                          href={l.href}
                          onClick={() => setOpen(false)}
                          className="inline-flex min-h-9 items-center rounded-full border border-[#ff7a6e]/40 bg-[#ff7a6e]/10 px-3.5 text-sm font-medium text-[#ffb4ac] transition-colors hover:bg-[#ff7a6e]/20"
                        >
                          {l.label} →
                        </Link>
                      ))}
                    </div>
                  )}

                  {m === last && m.from === "bot" && m.quick && m.quick.length > 0 && !busy && (
                    <div className="flex flex-wrap gap-2">
                      {m.quick.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => send(q)}
                          className="min-h-9 rounded-full border border-white/15 bg-white/[0.04] px-3.5 text-sm text-white/85 transition-colors hover:border-[#ff7a6e]/50 hover:bg-white/10"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {busy && (
                <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.06] px-4 py-3.5 w-fit" aria-label="Yanıt yazılıyor">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="size-2 animate-bounce rounded-full bg-[#ff7a6e]" style={{ animationDelay: `${i * 0.15}s` }} />
                  ))}
                </div>
              )}
            </div>

            {/* Giriş */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="border-t border-white/10 bg-[#141414] p-3"
            >
              <div className="flex items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.06] p-1.5 pl-4 focus-within:border-[#ff7a6e]">
                <label htmlFor="ai-input" className="sr-only">
                  Mesajınız
                </label>
                <input
                  id="ai-input"
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  maxLength={500}
                  autoComplete="off"
                  placeholder="Sorunuzu yazın…"
                  className="min-h-10 flex-1 bg-transparent text-[0.9375rem] text-white outline-none placeholder:text-white/45"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || busy}
                  aria-label="Gönder"
                  className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-[#e01b1b] to-[#9e0a0a] text-white transition-opacity disabled:opacity-40"
                >
                  <Send aria-hidden="true" className="size-4" />
                </button>
              </div>
              <p className="mt-2 px-1 text-[0.6875rem] leading-snug text-white/45">
                Yanıtlar yapay zekâ ile üretilir ve bilgilendirme amaçlıdır. Paylaştığınız bilgiler yalnızca talebinizi yanıtlamak için
                kullanılır; <Link href="/kvkk-aydinlatma-metni" className="underline hover:text-white/70">KVKK aydınlatma metni</Link>.
              </p>
            </form>
          </section>
        )}

      {/* Yukarı çık */}
      {showTop && !open && !teaser && (
          <button
            type="button"
            aria-label="Sayfanın başına dön"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="ai-pop grid size-12 place-items-center rounded-full border border-border bg-surface/90 text-foreground shadow-md backdrop-blur-md transition-colors hover:bg-ink hover:text-white"
          >
            <ArrowUp aria-hidden="true" className="size-5" />
          </button>
        )}

      {/* WhatsApp kısayolu sağdaki sabit iletişim düğmelerinde */}

      {/* Mobil karşılama balonu */}
      {teaser && !open && (
          // Akış dışında (absolute): balon çıkınca başlatıcı yerinden oynamaz (CLS 0)
          <div className="ai-pop absolute bottom-full right-0 mb-3 w-[260px] max-w-[calc(100vw-2rem)] rounded-2xl rounded-br-md border border-border bg-surface p-4 pr-9 text-sm text-foreground shadow-lg"
          >
            <button type="button" onClick={() => { setTeaser(false); setOpen(true); }} className="text-left">
              <span className="block font-semibold">Merhaba! Ben UFUK Asistan.</span>
              <span className="mt-1 block text-muted">Yaptırmak istediğiniz işi yazın, model ve süreç konusunda yönlendireyim.</span>
            </button>
            <button
              type="button"
              aria-label="Karşılama mesajını kapat"
              onClick={() => setTeaser(false)}
              className="absolute right-1.5 top-1.5 grid size-8 place-items-center rounded-full text-muted hover:bg-sunken"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>
        )}

      {/* Asistan başlatıcı */}
      <button
        ref={launcherRef}
        type="button"
        onClick={() => {
          setTeaser(false);
          setOpen((v) => !v);
        }}
        aria-expanded={open}
        aria-label={open ? "Asistanı kapat" : "UFUK Asistan'ı aç"}
        className={cn(
          "ai-launcher group relative h-14 items-center gap-2.5 rounded-full bg-gradient-to-br from-[#d91414] to-[#8c0909] pl-2 pr-5 text-white shadow-[0_18px_40px_-12px_rgb(196_13_13/0.8)] transition-transform hover:-translate-y-0.5",
          open ? "hidden sm:flex" : "flex",
        )}
      >
        <span className="relative grid size-10 place-items-center rounded-full bg-white/15">
          {!open && <span aria-hidden="true" className="absolute inset-0 animate-pulse-ring rounded-full bg-white/40" />}
          {open ? <X aria-hidden="true" className="relative size-5" /> : <BrandIcon className="relative size-6" />}
        </span>
        <span className="font-display text-[0.9375rem] font-bold tracking-[-0.01em]">
          UFUK <span className="text-[#ffd2cd]">Asistan</span>
        </span>
      </button>
    </div>
  );
}
