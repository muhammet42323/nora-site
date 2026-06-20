import Link from "next/link";
import Image from "next/image";
import { legalLinks, siteConfig } from "@/lib/site-config";

export default function Footer() {
  return (
    <footer className="bg-navy text-cream/90">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr] gap-10">
          <div>
            <div className="flex items-center gap-2">
              <div className="rounded-full bg-cream/10 p-1.5">
                <Image
                  src="/pengo-placeholder.svg"
                  alt=""
                  width={28}
                  height={28}
                  className="rounded-full"
                />
              </div>
              <span className="font-display text-xl text-cream">Nora</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/70">
              {siteConfig.description}
            </p>
            <p className="mt-5 max-w-sm text-xs leading-relaxed text-cream/55">
              {siteConfig.legalDisclaimer}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-medium text-cream/90">Yasal</h3>
            <ul className="mt-4 space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/65 hover:text-cream transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium text-cream/90">İletişim</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/65">
              <li>
                <a
                  href={`mailto:${siteConfig.supportEmail}`}
                  className="hover:text-cream transition-colors"
                >
                  {siteConfig.supportEmail}
                </a>
              </li>
              <li>{siteConfig.url.replace("https://", "")}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-cream/10 pt-6">
          <p className="text-xs text-cream/50">
            © {new Date().getFullYear()} Nora. Tüm hakları saklıdır.
          </p>
          <p className="text-xs text-cream/50">
            Acil durumlarda 112 Acil Çağrı Merkezi&apos;ni arayın.
          </p>
        </div>
      </div>
    </footer>
  );
}
