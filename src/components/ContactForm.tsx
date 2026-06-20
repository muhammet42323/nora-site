"use client";

import { useState, FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-3xl bg-mint/50 border border-mint-deep/40 px-6 py-10 text-center">
        <CheckCircle2 size={32} className="mx-auto text-navy" strokeWidth={1.75} />
        <h3 className="mt-4 font-display text-xl text-ink">
          Mesajın gönderildi.
        </h3>
        <p className="mt-2 text-sm text-ink-soft leading-relaxed max-w-sm mx-auto">
          En kısa sürede e-posta adresinden seninle iletişime geçeceğiz.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white/70 border border-ink/[0.06] p-6 sm:p-8 space-y-5"
    >
      <div>
        <label htmlFor="contact-email" className="block text-sm font-medium text-ink mb-1.5">
          E-posta
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          className="w-full rounded-xl border border-ink/15 bg-cream px-4 py-3 text-[15px] text-ink placeholder:text-ink-soft/50 focus:border-navy focus:outline-none"
          placeholder="ornek@eposta.com"
        />
      </div>

      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-ink mb-1.5">
          Konu
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          className="w-full rounded-xl border border-ink/15 bg-cream px-4 py-3 text-[15px] text-ink placeholder:text-ink-soft/50 focus:border-navy focus:outline-none"
          placeholder="Mesajının konusu"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-ink mb-1.5">
          Mesaj
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          className="w-full rounded-xl border border-ink/15 bg-cream px-4 py-3 text-[15px] text-ink placeholder:text-ink-soft/50 focus:border-navy focus:outline-none resize-none"
          placeholder="Sana nasıl yardımcı olabiliriz?"
        />
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center rounded-full bg-navy px-6 py-3.5 text-sm font-medium text-cream hover:bg-navy-deep transition-colors"
      >
        Gönder
      </button>
    </form>
  );
}
