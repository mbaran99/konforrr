"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useReducedMotion } from "@/lib/useReducedMotion";

const TireModel3D = dynamic(() => import("./TireModel3D"), {
  ssr: false,
  loading: () => <TireFallback />,
});

function TireFallback() {
  return (
    <div className="relative aspect-square w-full max-w-[560px] overflow-hidden rounded-full">
      <Image
        src="/images/hero-tire.jpg"
        alt="Konfor Oto Lastik - lastik detay görseli"
        fill
        priority
        className="object-cover opacity-80"
        sizes="(max-width: 768px) 90vw, 560px"
      />
      <div className="absolute inset-0 bg-radial-fade" />
    </div>
  );
}

export default function TireShowcase() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="relative aspect-square w-full max-w-[560px] mx-auto">
      <div className="absolute inset-0 rounded-full bg-ember/10 blur-3xl" aria-hidden />
      {reducedMotion ? <TireFallback /> : <TireModel3D />}
    </div>
  );
}
