import { LegalPage } from "@/components/shared/legal-page";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({ title: ["KVKK Aydınlatma Metni"], description: "UFUK Tadilat ve Dekorasyon kişisel verilerin korunması aydınlatma metni.", path: "/kvkk-aydinlatma-metni", noindex: true });

export default function Page() {
  return (
    <LegalPage
      title="KVKK Aydınlatma Metni"
      path="/kvkk-aydinlatma-metni"
      lead="6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında, teklif ve iletişim formları ile paylaştığınız veriler hakkında bilgilendirme."
      sections={[
        { h: "İşlenen veriler", p: "Teklif formunda paylaştığınız ad soyad, telefon numarası, isteğe bağlı e-posta adresi, ilçe/mahalle bilgisi, mekân türü, talep ettiğiniz hizmet ve mesajınız. Kötüye kullanımı önlemek için IP adresiniz geri döndürülemez biçimde özetlenerek (hash) saklanır." },
        { h: "İşleme amacı", p: "Keşif ve fiyat talebinizi yanıtlamak, sizinle iletişime geçmek ve talebinizle ilgili kayıtları tutmak. Verileriniz pazarlama amacıyla kullanılmaz ve üçüncü kişilere satılmaz." },
        { h: "Hukuki sebep", p: "KVKK m.5/2-c (bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması) ve m.5/2-f (veri sorumlusunun meşru menfaati)." },
        { h: "Aktarım", p: "Veriler, sitenin barındırıldığı sunucu ve veritabanı hizmet sağlayıcılarında saklanır. Yasal zorunluluk dışında başka kişi veya kurumlarla paylaşılmaz." },
        { h: "Saklama süresi", p: "Talebiniz sonuçlandıktan sonra ilgili mevzuattaki süreler boyunca saklanır, ardından silinir veya anonim hâle getirilir." },
        { h: "Haklarınız", p: "KVKK m.11 uyarınca verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini isteme, itiraz etme ve zararın giderilmesini talep etme haklarına sahipsiniz. Başvurularınızı iletişim sayfasındaki kanallardan iletebilirsiniz." },
      ]}
    />
  );
}
