"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { services } from "@/lib/constants";
import { TireIcon, WrenchIcon, SpareIcon, HighwayIcon } from "./icons";

const iconMap = {
  tire: TireIcon,
  wrench: WrenchIcon,
  spare: SpareIcon,
  highway: HighwayIcon,
};

export default function Services() {
  return (
    <section id="hizmetler" className="relative bg-charcoal py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-ember">
            Hizmetlerimiz
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Tek Adreste Tüm Lastik İhtiyaçlarınız
          </h2>
          <p className="mt-4 text-mist/75">
            Tüm araç tipleri için sıfır ve çıkma lastikten yerinde tamire, stepne
            hizmetine kadar Şanlıurfa'da 7/24 yanınızdayız.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group relative overflow-hidden rounded-2xl border border-white/8 bg-charcoal2 p-6 transition-colors hover:border-ember/40"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ember/12 text-ember transition-colors group-hover:bg-ember/20">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mist/70">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-14 grid grid-cols-1 overflow-hidden rounded-3xl border border-white/8 lg:grid-cols-2"
        >
          <div className="relative min-h-[260px]">
            <Image
              src="/images/mechanic-repair.jpg"
              alt="Konfor Oto Lastik ekibinden bir teknisyen yerinde lastik tamiri yaparken"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent lg:bg-gradient-to-r" />
          </div>
          <div className="flex flex-col justify-center bg-charcoal2 p-8 sm:p-10">
            <h3 className="font-display text-2xl font-semibold text-white">
              Aracınızı Getirmenize Gerek Yok
            </h3>
            <p className="mt-3 text-mist/75">
              Şanlıurfa merkez, tüm ilçeler ve otoban güzergahında bulunduğunuz
              yere geliyoruz. Ekibimiz gerekli ekipmanla yanınızda, lastiğinizi
              yerinde değiştiriyor veya tamir ediyor.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
