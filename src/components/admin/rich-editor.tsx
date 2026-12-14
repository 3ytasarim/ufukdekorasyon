"use client";

import { useEditor, EditorContent, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import Placeholder from "@tiptap/extension-placeholder";
import { useRef, useState } from "react";
import {
  AlignCenter, AlignLeft, AlignRight, Bold, Heading2, Heading3, ImagePlus, Italic, Link2, Link2Off, List, ListOrdered,
  Loader2, Minus, Pilcrow, Quote, Redo2, Strikethrough, Underline, Undo2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { uploadImage } from "./upload";

/** Blog metin editörü (TipTap). Değer HTML olarak gizli input'a yazılır; sunucu ayrıca temizler. */
export function RichEditor({ name, initialHtml, invalid }: { name: string; initialHtml: string; invalid?: boolean }) {
  const [html, setHtml] = useState(initialHtml);
  const [words, setWords] = useState(0);
  const editor = useEditor({
    immediatelyRender: false,
    // Araç çubuğundaki aktif durumlar seçimle birlikte güncellensin
    shouldRerenderOnTransaction: true,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: { openOnClick: false, autolink: true, defaultProtocol: "https", HTMLAttributes: { rel: null, target: null } },
      }),
      Image.configure({ HTMLAttributes: { loading: "lazy" } }),
      TextAlign.configure({ types: ["heading", "paragraph"], alignments: ["left", "center", "right"] }),
      Placeholder.configure({ placeholder: "Yazınızı buraya yazın… Ara başlıklar için H2/H3 kullanın; içindekiler tablosu bunlardan oluşur." }),
    ],
    content: initialHtml,
    editorProps: { attributes: { class: "tiptap prose-ufuk min-h-[420px] px-5 py-4 outline-none sm:px-8 sm:py-6", "aria-label": "Yazı içeriği", role: "textbox", "aria-multiline": "true" } },
    onCreate: ({ editor }) => setWords(countWords(editor)),
    onUpdate: ({ editor }) => {
      setHtml(editor.isEmpty ? "" : editor.getHTML());
      setWords(countWords(editor));
    },
  });

  return (
    <div className={cn("overflow-hidden rounded-2xl border bg-surface", invalid ? "border-red-500" : "border-border")}>
      <input type="hidden" name={name} value={html} />
      {editor ? <Toolbar editor={editor} /> : <div className="h-[49px] border-b border-border bg-cream" />}
      <EditorContent editor={editor} />
      <div className="flex justify-between border-t border-border bg-cream px-4 py-2 text-xs text-muted">
        <span>{words.toLocaleString("tr-TR")} kelime · ~{Math.max(1, Math.round(words / 200))} dk okuma</span>
        <span className="hidden sm:inline">Kısayollar: Ctrl+B kalın · Ctrl+I italik · Ctrl+K bağlantı</span>
      </div>
    </div>
  );
}

function countWords(editor: Editor) {
  const t = editor.getText().trim();
  return t ? t.split(/\s+/).length : 0;
}

function Toolbar({ editor }: { editor: Editor }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  const setLink = () => {
    const prev = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("Bağlantı adresi (site içi için /hizmetler/... yazabilirsiniz):", prev ?? "https://");
    if (url === null) return;
    if (!url.trim()) return void editor.chain().focus().extendMarkRange("link").unsetLink().run();
    editor.chain().focus().extendMarkRange("link").setLink({ href: url.trim() }).run();
  };

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const alt = window.prompt("Görsel açıklaması (alt metin) — görme engelliler ve SEO için:", "") ?? "";
    setBusy(true);
    try {
      const img = await uploadImage(file, alt);
      editor.chain().focus().setImage({ src: img.src, alt: alt || undefined }).run();
    } catch (err) {
      window.alert((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const ch = () => editor.chain().focus();
  const ic = "size-4";

  return (
    <div role="toolbar" aria-label="Biçimlendirme" className="sticky top-14 z-10 flex flex-wrap items-center gap-0.5 border-b border-border bg-cream/95 px-2 py-1.5 backdrop-blur lg:top-0">
      <B label="Paragraf" on={() => ch().setParagraph().run()} active={editor.isActive("paragraph")}><Pilcrow className={ic} /></B>
      <B label="Ara başlık (H2)" on={() => ch().toggleHeading({ level: 2 }).run()} active={editor.isActive("heading", { level: 2 })}><Heading2 className={ic} /></B>
      <B label="Alt başlık (H3)" on={() => ch().toggleHeading({ level: 3 }).run()} active={editor.isActive("heading", { level: 3 })}><Heading3 className={ic} /></B>
      <Sep />
      <B label="Kalın" on={() => ch().toggleBold().run()} active={editor.isActive("bold")}><Bold className={ic} /></B>
      <B label="İtalik" on={() => ch().toggleItalic().run()} active={editor.isActive("italic")}><Italic className={ic} /></B>
      <B label="Altı çizili" on={() => ch().toggleUnderline().run()} active={editor.isActive("underline")}><Underline className={ic} /></B>
      <B label="Üstü çizili" on={() => ch().toggleStrike().run()} active={editor.isActive("strike")}><Strikethrough className={ic} /></B>
      <Sep />
      <B label="Madde listesi" on={() => ch().toggleBulletList().run()} active={editor.isActive("bulletList")}><List className={ic} /></B>
      <B label="Numaralı liste" on={() => ch().toggleOrderedList().run()} active={editor.isActive("orderedList")}><ListOrdered className={ic} /></B>
      <B label="Alıntı" on={() => ch().toggleBlockquote().run()} active={editor.isActive("blockquote")}><Quote className={ic} /></B>
      <B label="Ayraç çizgisi" on={() => ch().setHorizontalRule().run()}><Minus className={ic} /></B>
      <Sep />
      <B label="Sola hizala" on={() => ch().setTextAlign("left").run()} active={editor.isActive({ textAlign: "left" })}><AlignLeft className={ic} /></B>
      <B label="Ortala" on={() => ch().setTextAlign("center").run()} active={editor.isActive({ textAlign: "center" })}><AlignCenter className={ic} /></B>
      <B label="Sağa hizala" on={() => ch().setTextAlign("right").run()} active={editor.isActive({ textAlign: "right" })}><AlignRight className={ic} /></B>
      <Sep />
      <B label="Bağlantı ekle" on={setLink} active={editor.isActive("link")}><Link2 className={ic} /></B>
      <B label="Bağlantıyı kaldır" on={() => ch().unsetLink().run()} disabled={!editor.isActive("link")}><Link2Off className={ic} /></B>
      <B label="Görsel yükle" on={() => fileRef.current?.click()} disabled={busy}>{busy ? <Loader2 className={cn(ic, "animate-spin")} /> : <ImagePlus className={ic} />}</B>
      <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif" className="sr-only" tabIndex={-1} onChange={onFile} />
      <span className="ml-auto flex">
        <B label="Geri al" on={() => ch().undo().run()} disabled={!editor.can().undo()}><Undo2 className={ic} /></B>
        <B label="Yinele" on={() => ch().redo().run()} disabled={!editor.can().redo()}><Redo2 className={ic} /></B>
      </span>
    </div>
  );
}

function B({ on, label, active, disabled, children }: { on: () => void; label: string; active?: boolean; disabled?: boolean; children: React.ReactNode }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onMouseDown={(e) => e.preventDefault()}
      onClick={on}
      className={cn(
        "grid size-9 shrink-0 place-items-center rounded-lg text-foreground/75 transition-colors hover:bg-stone hover:text-foreground disabled:opacity-35",
        active && "bg-foreground text-background hover:bg-foreground hover:text-background",
      )}
    >
      {children}
    </button>
  );
}

function Sep() {
  return <span aria-hidden="true" className="mx-1 h-6 w-px shrink-0 bg-border" />;
}
