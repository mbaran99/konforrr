"use client";

import { motion } from "framer-motion";
import { business, phoneHref, whatsappHref, defaultWhatsappMessage } from "@/lib/constants";
import { PhoneIcon, WhatsAppIcon } from "./icons";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-ink py-20">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl border border-ember/20 bg-gradient-to-br from-charcoal2 via-charcoal to-ink p-10 text-center sm:p-14"
        >
          <div className="absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-ember/25 blur-3xl" aria-hidden />
          <p className="text-xs font-semibold uppercase tracking-widest text-ember">
            Şimdi Arayın, Dakikalar İçinde Yanınızda Olalım
          </p>
          <h2 className="relative mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Lastik Sorunu mu Yaşıyorsunuz?
          </h2>
          <p className="relative mt-3 text-mist/75">
            Şanlıurfa'nın her yerinde, gece gündüz 7/24 hizmetinizdeyiz.
          </p>

          <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={phoneHref}
              className="flex items-center justify-center gap-2 rounded-full bg-ember px-7 py-3.5 text-base font-semibold text-white shadow-ember transition-transform hover:scale-[1.02] active:scale-95"
            >
              <PhoneIcon className="h-5 w-5" />
              {business.phoneDisplay}
            </a>
            <a
              href={whatsappHref(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10"
            >
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp'tan Yaz
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
