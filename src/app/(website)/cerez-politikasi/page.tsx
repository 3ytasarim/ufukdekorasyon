import { LegalPage } from "@/components/shared/legal-page";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({ title: ["Çerez Politikası"], description: "UFUK Tadilat ve Dekorasyon web sitesinde kullanılan çerezler.", path: "/cerez-politikasi", noindex: true });

export default function Page() {
  return (
    <LegalPage
      title="Çerez Politikası"
      path="/cerez-politikasi"
      lead="Sitemizde kullanılan çerezler ve tarayıcı depolaması."
      sections={[
        { h: "Zorunlu çerezler", p: "Ziyaretçi sayfalarında çerez kullanılmamaktadır. Yönetim paneline giriş yapan yetkililer için yalnızca oturumu sürdüren, güvenli ve yalnız sunucunun okuyabildiği (httpOnly) bir oturum çerezi kullanılır." },
        { h: "Tarayıcı depolaması", p: "Yapay zekâ asistanını kullanırsanız sohbet geçmişi yalnızca sizin tarayıcınızda (localStorage) tutulur; sunucuya kaydedilmez. Tarayıcı ayarlarından dilediğiniz zaman silebilirsiniz." },
        { h: "Analiz ve reklam çerezleri", p: "Şu anda analiz veya reklam çerezi kullanılmamaktadır. İleride eklenirse bu sayfa güncellenecek ve onayınız alınacaktır." },
      ]}
    />
  );
}
