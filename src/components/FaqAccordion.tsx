"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

const faqs: FaqItem[] = [
  {
    question: "Nora psikolog yerine geçer mi?",
    answer:
      "Hayır. Nora terapi, tanı veya tedavi hizmeti sunmaz ve bir psikolog ya da psikiyatrist yerine geçmez. Nora, kendini anlamana yardımcı olan kişisel bir iyi oluş uygulamasıdır.",
  },
  {
    question: "Verilerim güvende mi?",
    answer:
      "Gizlilik Nora için temel prensiptir. Verilerin yalnızca hizmeti sunmak ve deneyimini iyileştirmek için işlenir; izinsiz üçüncü taraflarla paylaşılmaz. Detaylar için Gizlilik Politikası sayfasını inceleyebilirsin.",
  },
  {
    question: "Hesabımı nasıl silerim?",
    answer:
      `Hesap ve Veri Silme sayfasındaki formu doldurarak veya destek@nora.app adresine e-posta göndererek hesabını ve verilerini silme talebinde bulunabilirsin.`,
  },
  {
    question: "Aboneliğimi nasıl iptal ederim?",
    answer:
      "Abonelik işlemleri App Store ve Google Play üzerinden yönetilir. Aboneliğini iptal etmek için ilgili mağaza uygulamandaki abonelik ayarlarını kullanabilirsin.",
  },
  {
    question: "Acil durumda ne yapmalıyım?",
    answer:
      "Nora bir acil kriz hattı değildir. Kendine veya bir başkasına zarar verme riski varsa yalnız kalma ve hemen 112 Acil Çağrı Merkezi'ne başvur.",
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => {
        const isOpen = openIndex === i;
        return (
          <div
            key={faq.question}
            className="rounded-2xl bg-white/70 border border-ink/[0.06] overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left"
            >
              <span className="text-[15px] sm:text-base font-medium text-ink">
                {faq.question}
              </span>
              <ChevronDown
                size={18}
                className={`shrink-0 text-ink-soft transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                <p className="text-[15px] leading-relaxed text-ink-soft">
                  {faq.answer}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
