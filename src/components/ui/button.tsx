import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "dark" | "outline" | "ghost" | "light";

const base =
  "group/btn relative inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-full px-6 text-[0.9375rem] font-semibold tracking-[-0.01em] transition-[background-color,color,border-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:translate-y-px";
const variants: Record<Variant, string> = {
  primary: "bg-primary text-primary-foreground shadow-[0_14px_30px_-12px_rgb(196_13_13/0.7)] hover:bg-primary-strong hover:shadow-[0_18px_36px_-12px_rgb(196_13_13/0.8)]",
  dark: "bg-ink text-white hover:bg-black dark:bg-white dark:text-ink dark:hover:bg-white/90",
  outline: "border border-border-strong bg-surface/60 text-foreground hover:border-foreground/40 hover:bg-surface",
  ghost: "text-foreground hover:bg-foreground/5",
  light: "border border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  arrow = false,
  external = false,
  ring = false,
  ...rest
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
  external?: boolean;
  ring?: boolean;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const cls = cn(base, variants[variant], ring && "cta-ring", className);
  const inner = (
    <>
      {ring && <span aria-hidden="true" className="cta-shine" />}
      {children}
      {arrow && (
        <span aria-hidden="true" className="grid size-6 place-items-center rounded-full bg-white/15 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">
          <ArrowUpRight className="size-3.5" />
        </span>
      )}
    </>
  );
  if (external || /^(https?:|tel:|mailto:)/.test(href)) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}
