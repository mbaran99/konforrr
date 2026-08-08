"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { whyUs } from "@/lib/constants";

export default function WhyUs() {
  return (
    <section id="neden-biz" className="relative overflow-hidden bg-ink py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 md:px-8 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/8"
        >
          <Image
            src="/images/highway-night.jpg"
            alt="Gece otobanda uzun pozlama ile araç ışıkları"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/10 bg-ink/70 p-5 backdrop-blur-md">
            <p className="font-display text-lg font-semibold text-white">
              Otobanda mı kaldınız?
            </p>
            <p className="mt-1 text-sm text-mist/75">
              Tek çağrı yeterli, ekibimiz yol yardımına çıkıyor.
            </p>
          </div>
        </motion.div>

        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-ember">
            Neden Konfor Oto Lastik
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Şanlıurfa'nın Güvendiği Lastik Ekibi
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {whyUs.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="border-l-2 border-ember/40 pl-4"
              >
                <h3 className="font-display text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-mist/70">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
