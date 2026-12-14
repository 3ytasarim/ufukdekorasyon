import { LegalPage } from "@/components/shared/legal-page";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({ title: ["Gizlilik Politikası"], description: "UFUK Tadilat ve Dekorasyon web sitesi gizlilik politikası.", path: "/gizlilik-politikasi", noindex: true });

export default function Page() {
  return (
    <LegalPage
      title="Gizlilik Politikası"
      path="/gizlilik-politikasi"
      lead="Bu sitede hangi bilgileri topladığımız ve nasıl koruduğumuz."
      sections={[
        { h: "Topladığımız bilgiler", p: "Yalnızca formlarda kendi isteğinizle paylaştığınız bilgiler ile sitenin çalışması için gereken teknik kayıtlar. Ziyaretçi takibi veya reklam amaçlı analiz aracı kullanılmamaktadır." },
        { h: "Yapay zekâ asistanı", p: "Sitedeki asistana yazdığınız mesajlar yalnızca yanıt üretmek için işlenir ve kalıcı olarak saklanmaz. Asistana telefon, adres gibi kişisel bilgilerinizi yazmamanızı öneririz; teklif için formu kullanın." },
        { h: "Güvenlik", p: "Veriler şifreli bağlantı (HTTPS) üzerinden iletilir; yönetim paneline yalnızca yetkili kişiler güçlü parola ile erişebilir." },
        { h: "Dış bağlantılar", p: "Sitede yer alan WhatsApp gibi dış hizmet bağlantıları kendi gizlilik politikalarına tabidir." },
        { h: "Değişiklikler", p: "Bu politika güncellendiğinde yeni sürüm bu sayfada yayımlanır." },
      ]}
    />
  );
}
