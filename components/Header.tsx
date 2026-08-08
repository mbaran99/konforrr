"use client";

import { business, phoneHref, whatsappHref, defaultWhatsappMessage } from "@/lib/constants";
import { PhoneIcon, WhatsAppIcon } from "./icons";

const navLinks = [
  { href: "#hizmetler", label: "Hizmetler" },
  { href: "#neden-biz", label: "Neden Biz" },
  { href: "#bolge", label: "Hizmet Bölgesi" },
  { href: "#iletisim", label: "İletişim" },
];

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ember/15 text-ember">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
              <circle cx="12" cy="12" r="3" fill="currentColor" />
            </svg>
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-white">
            Konfor <span className="text-ember">Oto Lastik</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-mist/80 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappHref(defaultWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full border border-white/10 px-4 py-3 text-sm font-medium text-mist transition-colors hover:border-white/20 hover:text-white sm:flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp
          </a>
          <a
            href={phoneHref}
            className="flex min-h-[44px] items-center gap-2 rounded-full bg-ember px-4 py-3 text-sm font-semibold text-white shadow-ember transition-transform hover:scale-[1.03] active:scale-95"
          >
            <PhoneIcon className="h-4 w-4" />
            <span className="hidden sm:inline">{business.phoneDisplay}</span>
            <span className="sm:hidden">Ara</span>
          </a>
        </div>
      </div>
    </header>
  );
}
