import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import logo from "../../../public/images/brand/ufuk-logo.png";
import logoLight from "../../../public/images/brand/ufuk-logo-light.png";

/** UFUK logosu. `tone="light"` koyu zeminler için (yazı beyaz, amblem kırmızı). Koyu modda otomatik açık sürüm. */
export function Logo({ className, tone = "auto", priority = false }: { className?: string; tone?: "auto" | "light"; priority?: boolean }) {
  const img = "h-full w-auto object-contain";
  return (
    <Link href="/" aria-label="UFUK Tadilat ve Dekorasyon — ana sayfa" className={cn("relative inline-flex h-11 shrink-0 items-center sm:h-12", className)}>
      {tone === "light" ? (
        <Image src={logoLight} alt="UFUK Tadilat ve Dekorasyon logosu" sizes="260px" preload={priority} className={img} />
      ) : (
        <>
          <Image src={logo} alt="UFUK Tadilat ve Dekorasyon logosu" sizes="260px" preload={priority} className={cn(img, "dark:hidden")} />
          <Image src={logoLight} alt="" aria-hidden="true" sizes="260px" className={cn(img, "hidden dark:block")} />
        </>
      )}
    </Link>
  );
}
