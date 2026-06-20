import { X, Phone } from "lucide-react";

const limits = [
  "Psikolog değildir.",
  "Tanı koymaz.",
  "Tedavi sunmaz.",
  "Acil kriz hattı değildir.",
];

export default function BoundariesSection() {
  return (
    <section className="bg-sand/40">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 py-16 sm:py-24">
        <h2 className="font-display text-3xl sm:text-4xl text-ink text-center">
          Nora ne değildir?
        </h2>

        <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
          {limits.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 rounded-2xl bg-white/70 border border-ink/[0.06] px-5 py-4"
            >
              <span className="inline-flex items-center justify-center h-7 w-7 rounded-full bg-ink/[0.06] shrink-0">
                <X size={14} className="text-ink-soft" strokeWidth={2} />
              </span>
              <span className="text-[15px] text-ink">{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex items-start sm:items-center gap-3 max-w-xl mx-auto rounded-2xl bg-navy text-cream px-5 sm:px-6 py-5">
          <Phone size={20} className="shrink-0 mt-0.5 sm:mt-0" strokeWidth={1.75} />
          <p className="text-sm leading-relaxed">
            Kendine veya bir başkasına zarar verme riski varsa, yalnız kalma
            ve hemen 112 Acil Çağrı Merkezi&apos;ne başvur.
          </p>
        </div>
      </div>
    </section>
  );
}
