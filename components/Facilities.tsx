"use client";

import { motion } from "framer-motion";
import { facilities } from "@/lib/data";
import { Reveal } from "./Motion";

export function Facilities() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_78%_18%,rgba(175,207,193,0.1),transparent_26%),#184A3F] py-24 text-ivory sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
            05 / Facilities
          </p>
          <h2 className="max-w-2xl text-[clamp(2rem,5vw,3.5rem)] font-light leading-[1.05] tracking-tight text-ivory">
            Designed for better{" "}
            <span className="font-display italic">care.</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3 lg:grid-rows-2">
          {/* Large — Advanced Diagnostics */}
          <FacilityCard facility={facilities[0]} className="lg:col-span-2 lg:row-span-1 aspect-[16/9]" mask="mask-arch" delay={0} />
          {/* Small — Critical Care */}
          <FacilityCard facility={facilities[1]} className="lg:col-span-1 lg:row-span-1 aspect-[4/5] lg:aspect-auto" mask="mask-pebble" delay={0.1} />
          {/* Small — Modular Surgery */}
          <FacilityCard facility={facilities[2]} className="lg:col-span-1 lg:row-span-1 aspect-[4/5] lg:aspect-auto" mask="mask-organic" delay={0.2} />
          {/* Wide — Healing Rooms */}
          <FacilityCard facility={facilities[3]} className="lg:col-span-2 lg:row-span-1 aspect-[16/9]" mask="mask-arch" delay={0.3} />
        </div>
      </div>
    </section>
  );
}

function FacilityCard({
  facility,
  className,
  mask,
  delay,
}: {
  facility: (typeof facilities)[number];
  className: string;
  mask: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden border border-eucalyptus/15 shadow-[0_18px_48px_rgba(5,26,22,0.25)] transition-all duration-300 hover:border-eucalyptus/35 ${mask} ${className}`}
      data-cursor="VIEW"
    >
      <img
        src={facility.img}
        alt={facility.label}
        className="h-full w-full object-cover saturate-[0.82] transition-transform duration-[1.5s] ease-out group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-botanical/75 via-botanical/20 to-transparent" />

      {/* Light sweep */}
      <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-ivory/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

      {/* Label */}
      <div className="absolute bottom-5 left-5 rounded-3xl border border-eucalyptus/15 bg-botanical/45 px-4 py-3 backdrop-blur-xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-ivory/70">
          Facility
        </p>
        <p className="text-lg font-medium text-ivory">{facility.label}</p>
      </div>
    </motion.div>
  );
}
