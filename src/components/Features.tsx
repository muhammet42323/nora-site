import { Mic, Eye, Sparkles, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Mic,
    title: "Sesli anlat",
    text: "Yazmak zor geliyorsa konuş. Nora seni yargılamadan dinler.",
  },
  {
    icon: Eye,
    title: "Kendini daha net gör",
    text: "Nora, anlattıklarından tekrar eden duygu ve düşünceleri fark etmene yardımcı olur.",
  },
  {
    icon: Sparkles,
    title: "Kişisel içgörüler",
    text: "Zaman içinde seni en çok yoran konuları ve duygusal döngülerini daha iyi görebilirsin.",
  },
  {
    icon: ShieldCheck,
    title: "Güvenli sınırlar",
    text: "Nora terapi yerine geçmez. Gerekli durumlarda profesyonel destek alman gerektiğini açıkça hatırlatır.",
  },
];

export default function Features() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl text-ink">
            Nora seninle nasıl çalışır
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-3xl bg-white/70 border border-ink/[0.06] p-7 hover:border-navy/20 transition-colors"
              >
                <div className="inline-flex items-center justify-center h-11 w-11 rounded-2xl bg-sky">
                  <Icon size={20} className="text-navy" strokeWidth={1.75} />
                </div>
                <h3 className="mt-5 font-display text-xl text-ink">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-ink-soft">
                  {feature.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
