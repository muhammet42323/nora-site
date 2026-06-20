import type { Metadata } from "next";
import DataDeletionForm from "@/components/DataDeletionForm";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Hesap ve Veri Silme",
  description:
    "Nora hesabını ve ilişkili verilerini silmek için talep gönder.",
  alternates: {
    canonical: `${siteConfig.url}/veri-silme`,
  },
};

export default function DataDeletionPage() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-2xl px-5 sm:px-8 py-14 sm:py-20">
        <h1 className="font-display text-3xl sm:text-4xl text-ink">
          Hesap ve Veri Silme
        </h1>
        <p className="mt-4 text-base text-ink-soft leading-relaxed">
          Kullanıcılar Nora hesabını ve ilişkili verilerini silmek için{" "}
          <a
            href={`mailto:${siteConfig.supportEmail}`}
            className="text-navy underline underline-offset-2"
          >
            {siteConfig.supportEmail}
          </a>{" "}
          adresine e-posta gönderebilir. Aşağıdaki formu kullanarak da talep
          oluşturabilirsin.
        </p>

        <div className="mt-10">
          <DataDeletionForm />
        </div>
      </div>
    </section>
  );
}
