import { Lock } from "lucide-react";

export default function PrivacySection() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24">
        <div className="rounded-[2rem] bg-navy text-cream px-7 sm:px-14 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8 items-start">
          <div className="inline-flex items-center justify-center h-12 w-12 rounded-2xl bg-cream/10">
            <Lock size={22} strokeWidth={1.75} />
          </div>
          <div>
            <h2 className="font-display text-3xl sm:text-4xl">
              Anlattıkların sana ait.
            </h2>
            <p className="mt-5 max-w-2xl text-[15px] sm:text-base leading-relaxed text-cream/75">
              Nora&apos;da gizlilik temel prensiptir. Verilerin yalnızca
              hizmeti sunmak ve deneyimini iyileştirmek için işlenir.
              Kullanıcı verileri izinsiz paylaşılmaz. İstediğinde hesabını ve
              verilerini silme talebinde bulunabilirsin.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
