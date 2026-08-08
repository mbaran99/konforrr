"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { districts } from "@/lib/constants";
import { MapPinIcon } from "./icons";

export default function CoverageAreas() {
  return (
    <section id="bolge" className="relative overflow-hidden bg-charcoal py-24">
      <div className="absolute inset-0 opacity-15">
        <Image
          src="/images/tire-stack.jpg"
          alt=""
          fill
          className="object-cover"
          aria-hidden
        />
        <div className="absolute inset-0 bg-charcoal/90" />
      </div>

      <div className="relative mx-auto max-w-5xl px-5 text-center md:px-8">
        <span className="text-xs font-semibold uppercase tracking-widest text-ember">
          Hizmet Bölgesi
        </span>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Şanlıurfa'nın Tüm İlçelerine ve Otobana Ulaşıyoruz
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-mist/75">
          Merkez ilçelerden en uzak noktalara, Şanlıurfa çevre otobanına kadar
          7/24 lastik servisi ve yol yardımı sağlıyoruz.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          {districts.map((district) => (
            <span
              key={district}
              className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-mist/85 transition-colors hover:border-ember/40 hover:text-white"
            >
              <MapPinIcon className="h-3.5 w-3.5 text-ember" />
              {district}
            </span>
          ))}
          <span className="flex items-center gap-1.5 rounded-full border border-ember/30 bg-ember/10 px-4 py-2 text-sm font-medium text-ember">
            + Şanlıurfa Otobanı
          </span>
        </motion.div>
      </div>
    </section>
  );
}
