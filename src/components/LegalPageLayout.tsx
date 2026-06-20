import { ReactNode } from "react";

export default function LegalPageLayout({
  title,
  updatedNote,
  children,
}: {
  title: string;
  updatedNote?: string;
  children: ReactNode;
}) {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-2xl px-5 sm:px-8 py-14 sm:py-20">
        <h1 className="font-display text-3xl sm:text-4xl text-ink">{title}</h1>
        {updatedNote && (
          <p className="mt-3 text-sm text-ink-soft">{updatedNote}</p>
        )}
        <div className="mt-10 space-y-6 text-[15px] sm:text-base leading-relaxed text-ink-soft [&_h2]:font-display [&_h2]:text-xl [&_h2]:sm:text-2xl [&_h2]:text-ink [&_h2]:mt-10 [&_h2]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_strong]:text-ink [&_strong]:font-medium [&_a]:text-navy [&_a]:underline [&_a]:underline-offset-2">
          {children}
        </div>
      </div>
    </section>
  );
}
