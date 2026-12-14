import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Yönetim Paneli", template: "%s | UFUK Tadilat Yönetim" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-svh bg-sunken">{children}</div>;
}
