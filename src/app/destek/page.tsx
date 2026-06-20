import type { Metadata } from "next";
import FaqAccordion from "@/components/FaqAccordion";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Destek",
  description:
    "Nora hakkında sıkça sorulan sorular ve iletişim formu. Sana yardımcı olmak için buradayız.",
  alternates: {
    canonical: `${siteConfig.url}/destek`,
  },
};

export default function SupportPage() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 py-14 sm:py-20">
        <h1 className="font-display text-3xl sm:text-4xl text-ink">
          Nora Destek
        </h1>
        <p className="mt-4 max-w-xl text-base text-ink-soft leading-relaxed">
          Sorularını yanıtlamak ve sana yardımcı olmak için buradayız.
        </p>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-12">
          <div>
            <h2 className="font-display text-xl sm:text-2xl text-ink mb-5">
              Sık sorulan sorular
            </h2>
            <FaqAccordion />
          </div>

          <div>
            <h2 className="font-display text-xl sm:text-2xl text-ink mb-5">
              Bize yaz
            </h2>
            <ContactForm />
            <p className="mt-4 text-sm text-ink-soft">
              Doğrudan ulaşmak için:{" "}
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="text-navy underline underline-offset-2"
              >
                {siteConfig.supportEmail}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
