"use client";

import { motion } from "framer-motion";
import { business, phoneHref, whatsappHref, defaultWhatsappMessage } from "@/lib/constants";
import { PhoneIcon, WhatsAppIcon, ClockIcon, MapPinIcon, HighwayIcon } from "./icons";
import TireShowcase from "./TireShowcase";

const badges = [
  { icon: ClockIcon, label: "7/24 Açık" },
  { icon: MapPinIcon, label: "Tüm İlçelere Hizmet" },
  { icon: HighwayIcon, label: "Otoban Yol Yardımı" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink pt-24"
    >
      <div className="absolute inset-0 bg-radial-fade" aria-hidden />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(0,0,0,0.4)_100%)]" aria-hidden />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 py-16 md:px-8 lg:grid-cols-2 lg:gap-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="order-2 lg:order-1"
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-ember/30 bg-ember/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-ember">
            Şanlıurfa 7/24 Lastik Servisi
          </p>
          <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
            Yolda Kalmayın,
            <br />
            <span className="text-ember">Konfor</span> Sizi Bulsun.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-mist/85 sm:text-lg">
            {business.description} Sıfır, çıkma lastik ve yerinde tamir — tek
            telefonla kapınızda.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={phoneHref}
              className="flex items-center justify-center gap-2 rounded-full bg-ember px-6 py-3.5 text-base font-semibold text-white shadow-ember transition-transform hover:scale-[1.02] active:scale-95"
            >
              <PhoneIcon className="h-5 w-5" />
              Hemen Ara: {business.phoneDisplay}
            </a>
            <a
              href={whatsappHref(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10"
            >
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp'tan Yaz
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
            {badges.map((badge) => (
              <div key={badge.label} className="flex items-center gap-2 text-sm text-mist/75">
                <badge.icon className="h-4 w-4 text-ember" />
                {badge.label}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="order-1 lg:order-2"
        >
          <TireShowcase />
        </motion.div>
      </div>
    </section>
  );
}
