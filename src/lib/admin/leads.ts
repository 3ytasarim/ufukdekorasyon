export const LEAD_STATUS: Record<string, { label: string; cls: string }> = {
  new: { label: "Yeni", cls: "bg-[#c40d0d]/15 text-[#9e0a0a] dark:text-[#ff7a6e]" },
  contacted: { label: "İletişime geçildi", cls: "bg-[#57534e]/15 text-[#44403c] dark:text-[#d6d3d1]" },
  quoted: { label: "Teklif verildi", cls: "bg-amber-500/15 text-amber-700 dark:text-amber-300" },
  completed: { label: "Tamamlandı", cls: "bg-emerald-600/15 text-emerald-700 dark:text-emerald-300" },
  spam: { label: "Spam", cls: "bg-red-500/15 text-red-700 dark:text-red-300" },
};
export const LEAD_STATUSES = ["new", "contacted", "quoted", "completed", "spam"] as const;
export const fmtDate = (d: Date) =>
  new Intl.DateTimeFormat("tr-TR", { dateStyle: "medium", timeStyle: "short", timeZone: "Europe/Istanbul" }).format(d);
