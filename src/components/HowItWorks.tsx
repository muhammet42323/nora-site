const steps = [
  {
    number: "01",
    title: "Anlat",
    text: "Yazmak yerine konuş. Aklından geçeni olduğu gibi anlat.",
  },
  {
    number: "02",
    title: "Nora toparlasın",
    text: "Nora söylediklerini dinler ve senin için bir araya getirir.",
  },
  {
    number: "03",
    title: "Kendini daha iyi anla",
    text: "Tekrar eden duygu ve düşüncelerini zamanla daha net görürsün.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-sky/40">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 py-16 sm:py-24">
        <h2 className="font-display text-3xl sm:text-4xl text-ink text-center">
          Nasıl çalışır
        </h2>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6">
          {steps.map((step, i) => (
            <div key={step.number} className="relative text-center sm:text-left">
              <span className="font-display text-5xl text-navy/15 leading-none">
                {step.number}
              </span>
              <h3 className="mt-3 font-display text-xl text-ink">{step.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft max-w-xs mx-auto sm:mx-0">
                {step.text}
              </p>
              {i < steps.length - 1 && (
                <div
                  className="hidden sm:block absolute top-7 left-[calc(100%+1rem)] w-8 h-px bg-navy/20"
                  aria-hidden="true"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
