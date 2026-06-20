import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Kullanım Şartları",
  description:
    "Nora uygulamasının kullanım koşulları, sorumluluk sınırları ve kullanıcı yükümlülükleri.",
  alternates: {
    canonical: `${siteConfig.url}/kullanim-sartlari`,
  },
};

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="Kullanım Şartları"
      updatedNote="Son güncelleme: Bu sayfa taslak niteliğindedir."
    >
      <p>
        Bu Kullanım Şartları, Nora mobil uygulamasını kullanırken geçerli
        olan koşulları açıklar. Uygulamayı kullanarak bu şartları kabul
        etmiş olursun.
      </p>

      <h2>Nora nedir?</h2>
      <p>
        Nora, kullanıcıların kendini daha iyi anlamasına yardımcı olan
        kişisel bir iyi oluş uygulamasıdır.{" "}
        <strong>
          Nora; terapi, tanı, tedavi, psikolojik danışmanlık veya acil
          destek hizmeti sunmaz.
        </strong>{" "}
        Uygulama, bir psikolog veya psikiyatrist yerine geçmez.
      </p>

      <h2>Acil durumlar</h2>
      <p>
        Kendine veya başka birine zarar verme riski olduğunu düşünüyorsan
        ya da acil bir kriz durumundaysan, Nora&apos;yı kullanmak yerine
        derhal 112 Acil Çağrı Merkezi&apos;ne başvurmalısın veya en yakın
        sağlık kuruluşuna gitmelisin.
      </p>

      <h2>Kullanım sorumluluğu</h2>
      <p>
        Nora&apos;yı kullanmak tamamen kendi sorumluluğundadır. Uygulamadan
        elde ettiğin içgörüler, profesyonel bir değerlendirmenin yerine
        geçmez ve tıbbi veya psikolojik bir tavsiye olarak yorumlanmamalıdır.
      </p>

      <h2>Abonelik koşulları</h2>
      <p>
        Aboneliklerin satın alınması, yenilenmesi ve iptali App Store ve
        Google Play platformlarının kendi koşulları çerçevesinde yönetilir.
        Ödeme ve faturalandırmaya ilişkin sorunlar için ilgili mağaza
        platformunun destek kanallarına başvurman gerekebilir.
      </p>

      <h2>Hizmette değişiklik ve sonlandırma</h2>
      <p>
        Nora, sunduğu özellikleri zaman zaman değiştirebilir, güncelleyebilir
        veya hizmeti tamamen sonlandırabilir. Bu değişiklikler önceden
        haber verilmeden yapılabilir.
      </p>

      <h2>Yasaklı kullanım</h2>
      <p>
        Uygulamayı hukuka aykırı amaçlarla kullanmak, başkalarının haklarını
        ihlal etmek veya uygulamanın güvenliğini tehlikeye atacak şekilde
        kullanmak yasaktır.
      </p>

      <h2>Sorumluluk sınırları</h2>
      <p>
        Nora, uygulamanın kullanımından doğabilecek dolaylı zararlardan
        sorumlu tutulamaz. Uygulama &ldquo;olduğu gibi&rdquo; sunulur ve
        kesintisiz veya hatasız çalışacağına dair bir garanti verilmez.
      </p>

      <h2>İletişim</h2>
      <p>
        Kullanım şartlarıyla ilgili sorularını{" "}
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
