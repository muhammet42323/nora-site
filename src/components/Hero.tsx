import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import WaveToCalm from "./WaveToCalm";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-mint/60 blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-sky/60 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 pt-14 sm:pt-20 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-8 items-center">
          <div>
            <div className="flex items-center gap-2.5 mb-6">
              <span className="inline-block h-2 w-2 rounded-full bg-navy" />
              <span className="text-sm font-medium text-ink-soft tracking-wide">
                Kişisel iyi oluş alanı
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl text-ink leading-[1.05]">
              Nora
            </h1>
            <p className="font-display italic text-2xl sm:text-3xl text-navy mt-2">
              Kendini Anla
            </p>

            <p className="mt-7 max-w-xl text-xl sm:text-2xl leading-snug text-ink font-display">
              İnsan yazmak istemez. İnsan anlatmak ister.
              <br />
              <span className="text-navy">Nora dinler, toparlar, kendini anlamana yardım eder.</span>
            </p>

            <p className="mt-5 max-w-md text-base text-ink-soft leading-relaxed">
              Yazmak zorunda değilsin. Anlat. Nora toparlasın.
            </p>

            <div id="indir" className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.appStoreUrl}
                className="transition-transform hover:scale-[1.03]"
                aria-label="Yakında App Store'da"
              >
                <Image
                  src="/app-store-badge.svg"
                  alt="Yakında App Store'da"
                  width={180}
                  height={50}
                />
              </a>
              <a
                href={siteConfig.playStoreUrl}
                className="transition-transform hover:scale-[1.03]"
                aria-label="Yakında Google Play'de"
              >
                <Image
                  src="/google-play-badge.svg"
                  alt="Yakında Google Play'de"
                  width={180}
                  height={50}
                />
              </a>
            </div>

            <p className="mt-6 max-w-md text-xs leading-relaxed text-ink-soft/80">
              Nora terapi, tanı veya tedavi hizmeti sunmaz. Profesyonel destek
              yerine geçmez.
            </p>
          </div>

          <div className="relative">
            <div className="relative mx-auto max-w-sm rounded-[2rem] bg-white/70 border border-ink/[0.06] shadow-[0_30px_60px_-20px_rgba(43,59,86,0.25)] p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-mint p-2">
                  <Image
                    src="/pengo-placeholder.svg"
                    alt="Pengo"
                    width={36}
                    height={36}
                    className="rounded-full"
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-ink">Nora dinliyor</p>
                  <p className="text-xs text-ink-soft">şimdi anlat</p>
                </div>
              </div>

              <div className="mt-7">
                <WaveToCalm className="w-full h-16" />
              </div>

              <div className="mt-6 rounded-2xl bg-sky/50 p-4">
                <p className="text-sm leading-relaxed text-ink-soft">
                  &ldquo;Bugün biraz dağınıktım, çok şey üst üste geldi…&rdquo;
                </p>
              </div>

              <div className="mt-3 rounded-2xl bg-navy/[0.04] p-4 border border-navy/10">
                <p className="text-sm leading-relaxed text-navy">
                  Nora topladı: iş yükü ve yorgunluk öne çıkıyor.
                </p>
              </div>
            </div>

            <div
              className="absolute -bottom-6 -left-6 h-20 w-20 rounded-2xl bg-sand/70 animate-drift hidden sm:block"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
