import type { Metadata } from "next";
import { Mic, Eye, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Nora Psikolog Yerine Geçer mi?",
  description:
    "Nora'nın ne olduğunu ve ne olmadığını açıkça anlatıyoruz: terapi değil, tanı değil, tedavi değil. Kendini anlamana yardımcı olan bir alan.",
  alternates: {
    canonical: `${siteConfig.url}/nora-psikolog-yerine-gecer-mi`,
  },
};

const whatItDoes = [
  {
    icon: Mic,
    title: "Dinler",
    text: "Anlattıklarını yargılamadan dinler, kelimelerini düzeltmeye çalışmaz.",
  },
  {
    icon: Sparkles,
    title: "Toparlar",
    text: "Anlattıklarını senin için bir araya getirir ve anlamlandırmana yardımcı olur.",
  },
  {
    icon: Eye,
    title: "Fark ettirir",
    text: "Zaman içinde tekrar eden duygu ve düşünce kalıplarını görmeni sağlar.",
  },
];

const whatItIsNot = [
  "Psikolog değildir.",
  "Tanı koymaz.",
  "Tedavi sunmaz.",
  "Psikolojik danışmanlık vermez.",
  "Acil kriz hattı değildir.",
];

export default function NoraVsTherapyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Nora psikolog yerine geçer mi?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "Hayır. Nora terapi, tanı veya tedavi hizmeti sunmaz ve bir psikolog ya da psikiyatrist yerine geçmez.",
        },
      },
    ],
  };

  return (
    <section className="bg-cream">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-2xl px-5 sm:px-8 py-14 sm:py-20">
        <h1 className="font-display text-3xl sm:text-4xl text-ink leading-tight">
          Nora Psikolog Yerine Geçer mi?
        </h1>
        <p className="mt-5 text-lg sm:text-xl font-display italic text-navy">
          Hayır, geçmez. Ve bunu açıkça söylemek bizim için önemli.
        </p>

        <p className="mt-8 text-base leading-relaxed text-ink-soft">
          Nora; terapi, tanı veya tedavi hizmeti sunmayan kişisel bir iyi
          oluş uygulamasıdır. Amacımız bir psikolog ya da psikiyatrist
          yerine geçmek değil; kendini anlaman için küçük ve güvenli bir
          alan açmak.
        </p>

        <h2 className="mt-12 font-display text-2xl text-ink">
          Nora ne yapar?
        </h2>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {whatItDoes.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-white/70 border border-ink/[0.06] p-5"
              >
                <Icon size={20} className="text-navy" strokeWidth={1.75} />
                <h3 className="mt-3 font-display text-lg text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>

        <h2 className="mt-12 font-display text-2xl text-ink">
          Nora ne yapmaz?
        </h2>
        <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {whatItIsNot.map((item) => (
            <li
              key={item}
              className="rounded-xl bg-sand/40 px-4 py-3 text-[15px] text-ink-soft"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-10 rounded-2xl bg-navy text-cream px-5 sm:px-6 py-5">
          <p className="text-sm leading-relaxed">
            Kendine veya bir başkasına zarar verme riski varsa, yalnız kalma
            ve hemen 112 Acil Çağrı Merkezi&apos;ne başvur.
          </p>
        </div>

        <p className="mt-10 text-base leading-relaxed text-ink-soft">
          Profesyonel desteğe ihtiyaç duyduğunu hissediyorsan, bu ihtiyacı
          Nora ile geciktirmemen önemlidir. Bir uzmana ulaşmak her zaman en
          doğru adımdır.
        </p>
      </div>
    </section>
  );
}
