import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  description:
    "Nora'nın hangi verileri işlediği, bu verilerin nasıl korunduğu ve kullanıcı haklarına ilişkin gizlilik politikası.",
  alternates: {
    canonical: `${siteConfig.url}/gizlilik-politikasi`,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Gizlilik Politikası"
      updatedNote="Son güncelleme: Bu sayfa taslak niteliğindedir."
    >
      <p>
        Bu Gizlilik Politikası, Nora mobil uygulamasını (&ldquo;Nora&rdquo;,
        &ldquo;uygulama&rdquo;) kullanırken hangi verilerin işlenebileceğini,
        bu verilerin hangi amaçlarla kullanıldığını ve kullanıcı olarak
        haklarının ne olduğunu açıklamak için hazırlanmıştır.
      </p>

      <h2>Hangi veriler işlenebilir?</h2>
      <p>Nora&apos;yı kullanırken aşağıdaki veri kategorileri işlenebilir:</p>
      <ul>
        <li>
          <strong>Hesap bilgileri:</strong> Hesap oluştururken verdiğin ad,
          e-posta adresi gibi temel bilgiler.
        </li>
        <li>
          <strong>Uygulama içi paylaşımların:</strong> Nora&apos;ya sesli
          veya yazılı olarak anlattığın içerikler ve bu içeriklerden
          türetilen özetler.
        </li>
        <li>
          <strong>Teknik veriler:</strong> Cihaz türü, işletim sistemi,
          uygulama sürümü ve kullanım istatistikleri gibi teknik bilgiler.
        </li>
      </ul>

      <h2>Abonelik ve ödeme bilgileri</h2>
      <p>
        Abonelik ve ödeme işlemleri Nora tarafından değil, App Store ve
        Google Play üzerinden işlenir. Kart bilgilerin Nora&apos;ya
        ulaşmaz; bu bilgiler ilgili mağaza platformunun gizlilik
        politikasına tabidir.
      </p>

      <h2>Veriler hangi amaçlarla işlenir?</h2>
      <ul>
        <li>Hizmeti sunmak ve uygulamanın temel işlevlerini sağlamak</li>
        <li>Kullanıcı deneyimini iyileştirmek ve kişiselleştirmek</li>
        <li>Teknik sorunları tespit etmek ve gidermek</li>
        <li>Yasal yükümlülükleri yerine getirmek</li>
      </ul>

      <h2>Açık rıza ve aydınlatma</h2>
      <p>
        Kişisel verilerin işlenmesi, ilgili mevzuat kapsamında açık rızana
        veya diğer hukuki sebeplere dayanılarak gerçekleştirilir. Hesap
        oluşturma sürecinde bu konuda ayrıca bilgilendirilirsin.
      </p>

      <h2>Verinin saklanması</h2>
      <p>
        Veriler, işlenme amacının gerektirdiği süre boyunca veya yasal
        saklama süreleri çerçevesinde güvenli ortamlarda saklanır.
      </p>

      <h2>Verinin silinmesi</h2>
      <p>
        Hesabını ve ilişkili verilerini istediğin zaman silme talebinde
        bulunabilirsin. Bu talebi{" "}
        <a href={`mailto:${siteConfig.supportEmail}`}>
          {siteConfig.supportEmail}
        </a>{" "}
        adresine e-posta göndererek veya{" "}
        <a href="/veri-silme">Hesap ve Veri Silme</a> sayfasındaki formu
        kullanarak iletebilirsin.
      </p>

      <h2>Üçüncü taraf servisler</h2>
      <p>
        Nora, hizmeti sunabilmek için sınırlı sayıda üçüncü taraf altyapı
        sağlayıcısından (örneğin bulut depolama veya analiz hizmetleri)
        destek alabilir. Bu sağlayıcılarla paylaşılan veriler, hizmetin
        sunumu için gerekli olanla sınırlıdır.
      </p>

      <h2>Kullanıcının hakları</h2>
      <p>
        İlgili mevzuat kapsamında; verilerinin işlenip işlenmediğini
        öğrenme, işlenmişse buna ilişkin bilgi talep etme, verilerinin
        düzeltilmesini veya silinmesini isteme haklarına sahipsin.
      </p>

      <h2>İletişim</h2>
      <p>
        Gizlilik politikasıyla ilgili sorularını{" "}
        <a href={`mailto:${siteConfig.supportEmail}`}>
          {siteConfig.supportEmail}
        </a>{" "}
        adresine iletebilirsin.
      </p>

      <p className="mt-10 rounded-2xl bg-sand/40 px-5 py-4 text-sm">
        Bu metin taslaktır; yayına alınmadan önce hukuk danışmanı tarafından
        kontrol edilmelidir.
      </p>
    </LegalPageLayout>
  );
}
