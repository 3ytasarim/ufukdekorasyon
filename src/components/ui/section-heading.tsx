import { cn } from "@/lib/utils";
import { SplitWords } from "@/components/shared/split-words";

/** Bölüm başlığı: üst etiket + bölünmüş H2 + vurgulu kelime + açıklama. */
export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "left",
  className,
  as: Tag = "h2",
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
  dark?: boolean;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p
          data-reveal
          className={cn(
            "mb-5 inline-flex items-center gap-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.18em]",
            dark ? "text-white/70" : "text-muted",
            align === "center" && "justify-center",
          )}
        >
          <span aria-hidden="true" className="h-0.5 w-6 bg-primary" />
          {eyebrow}
        </p>
      )}
      <Tag data-split className={cn("text-h2 font-extrabold", dark ? "text-white" : "text-foreground")}>
        <SplitWords text={title} />
        {accent && (
          <span className="text-accent">
            <SplitWords text={accent} offset={title.split(" ").length} />
          </span>
        )}
      </Tag>
      {description && (
        <p data-reveal style={{ "--reveal-i": 2 } as React.CSSProperties} className={cn("mt-5 text-lead", dark ? "text-white/70" : "text-muted")}>
          {description}
        </p>
      )}
    </div>
  );
}
