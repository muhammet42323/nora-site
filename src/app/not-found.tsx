import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-lg px-5 sm:px-8 py-24 text-center">
        <p className="font-display text-6xl text-navy/20">404</p>
        <h1 className="mt-4 font-display text-2xl sm:text-3xl text-ink">
          Bu sayfayı bulamadık.
        </h1>
        <p className="mt-3 text-base text-ink-soft leading-relaxed">
          Aradığın sayfa taşınmış veya kaldırılmış olabilir.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-navy px-6 py-3 text-sm font-medium text-cream hover:bg-navy-deep transition-colors"
        >
          Ana sayfaya dön
        </Link>
      </div>
    </section>
  );
}
