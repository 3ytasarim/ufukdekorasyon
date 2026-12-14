import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-primary">404</p>
      <h1 className="mt-3 text-h2 font-extrabold">Aradığınız sayfa <span className="text-accent">bulunamadı</span></h1>
      <p className="mt-4 max-w-md text-muted">Sayfa taşınmış ya da kaldırılmış olabilir. Aşağıdaki bağlantılardan devam edebilirsiniz.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/" arrow>Ana sayfa</ButtonLink>
        <ButtonLink href="/hizmetler" variant="outline">Hizmetler</ButtonLink>
        <ButtonLink href="/teklif-al" variant="outline">Teklif al</ButtonLink>
      </div>
    </section>
  );
}
