"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { specialities } from "@/lib/data";
import { Reveal } from "./Motion";

export function BodyMap() {
  const [active, setActive] = useState(0);
  const sp = specialities[active];

  return (
    <section
      id="expertise"
      className="botanical-light-grain relative overflow-hidden bg-[radial-gradient(circle_at_18%_45%,rgba(40,101,88,0.18),transparent_34%),radial-gradient(circle_at_82%_20%,rgba(217,223,217,0.22),transparent_30%),linear-gradient(135deg,#B7C8C0_0%,#AFC2B9_55%,#C2CEC7_100%)] py-20 text-charcoal sm:py-28"
    >
      <div className="pointer-events-none absolute -right-24 top-8 h-72 w-72 rounded-full bg-[#103F35]/[0.05] blur-3xl" />
      <div className="pointer-events-none absolute left-4 top-24 h-44 w-44 rounded-[42%_58%_56%_44%/50%_44%_56%_50%] border border-[#103F35]/10 opacity-40" />
      <div className="pointer-events-none absolute left-16 top-36 h-28 w-28 rounded-[58%_42%_44%_56%/44%_56%_44%_56%] border border-[#103F35]/10 opacity-30" />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="mb-3 flex items-center gap-3">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#315C50]">
              01 / Specialities
            </p>
            <span className="h-1.5 w-1.5 rounded-full bg-[#103F35]" />
            <span className="h-px w-12 bg-[#103F35]/30" />
          </div>
          <h2 className="max-w-2xl text-[clamp(2rem,5vw,3.5rem)] font-light leading-[1.05] tracking-tight text-botanical">
            Care designed around{" "}
            <span className="font-display italic text-[#1F5548]">you.</span>
          </h2>
        </Reveal>

        <div className="mt-9 grid gap-7 lg:grid-cols-[0.72fr_0.78fr_1.08fr] lg:items-center">
          {/* Body silhouette */}
          <div className="relative order-2 lg:order-1">
            <div className="absolute left-1/2 top-8 h-[330px] w-[315px] -translate-x-1/2 rounded-[42%_58%_56%_44%/50%_44%_56%_50%] border border-[#103F35]/10 bg-[rgba(86,124,110,0.18)] shadow-[inset_18px_18px_42px_rgba(16,63,53,0.09),inset_-16px_-16px_36px_rgba(217,223,217,0.18)]" />
            <div className="absolute inset-x-8 top-16 h-64 rounded-full bg-[#BFD4CA]/30 blur-3xl" />
            <div className="relative mx-auto aspect-[3/4] max-w-[310px]">
              {/* Abstract body silhouette */}
              <svg
                viewBox="0 0 200 280"
                className="h-full w-full"
                fill="none"
              >
                <defs>
                  <linearGradient id="bodyGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(86,124,110,0.62)" />
                    <stop offset="100%" stopColor="rgba(86,124,110,0.42)" />
                  </linearGradient>
                </defs>
                {/* Head */}
                <ellipse cx="100" cy="32" rx="26" ry="30" fill="url(#bodyGrad)" />
                {/* Neck */}
                <rect x="90" y="58" width="20" height="14" fill="url(#bodyGrad)" rx="6" />
                {/* Torso */}
                <path
                  d="M60 78 Q100 70 140 78 L148 150 Q140 158 130 156 L128 175 Q100 180 72 175 L70 156 Q60 158 52 150 Z"
                  fill="url(#bodyGrad)"
                />
                {/* Arms */}
                <path d="M58 82 Q42 120 38 168 Q40 178 48 178 Q52 130 62 95 Z" fill="url(#bodyGrad)" />
                <path d="M142 82 Q158 120 162 168 Q160 178 152 178 Q148 130 138 95 Z" fill="url(#bodyGrad)" />
                {/* Legs */}
                <path d="M74 175 L68 270 Q74 276 82 272 L88 178 Z" fill="url(#bodyGrad)" />
                <path d="M126 175 L132 270 Q126 276 118 272 L112 178 Z" fill="url(#bodyGrad)" />

                {/* Active region highlight */}
                <motion.circle
                  key={sp.id}
                  cx={sp.region.x * 2}
                  cy={sp.region.y * 2.8}
                  r="22"
                  fill="#174C40"
                  opacity="0.94"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 0.94 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.circle
                  key={sp.id + "-ring"}
                  cx={sp.region.x * 2}
                  cy={sp.region.y * 2.8}
                  r="22"
                  fill="none"
                  stroke="rgba(175,207,193,0.78)"
                  strokeWidth="2.5"
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1.55, opacity: [0, 0.72, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                />

                {/* Connection path to panel */}
                <motion.path
                  d={`M${sp.region.x * 2} ${sp.region.y * 2.8} Q 180 140 200 140`}
                  stroke="#356D5E"
                  strokeWidth="1.8"
                  strokeDasharray="4 4"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>

              {/* Floating doctor portrait */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={sp.id}
                  initial={{ opacity: 0, y: 12, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="absolute bottom-4 left-0 rounded-[1.35rem] border border-[#103F35]/15 bg-[rgba(207,219,213,0.72)] px-3 py-2.5 shadow-[0_14px_34px_rgba(26,69,57,0.16)] backdrop-blur-xl"
                >
                  <div className="flex items-center gap-2.5">
                    <img
                      src={sp.doctor.img}
                      alt={sp.doctor.name}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-[12px] font-semibold text-botanical">{sp.doctor.name}</p>
                      <p className="text-[10px] text-[#526D64]">{sp.doctor.role}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Selected speciality panel */}
          <div className="order-3 lg:order-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={sp.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="relative overflow-hidden rounded-[1.5rem] border border-[rgba(16,63,53,0.14)] bg-[rgba(218,228,222,0.52)] p-6 shadow-[0_22px_60px_rgba(26,69,57,0.16),inset_0_1px_0_rgba(235,242,238,0.34),inset_0_-18px_32px_rgba(16,63,53,0.04)] backdrop-blur-xl"
              >
                <span className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-[#D9DFD9]/80 to-transparent" />
                <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#315C50]">
                  Selected care path
                </p>
                <h3 className="mt-2 text-3xl font-medium text-[#103F35]">{sp.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-[#3F6559]">{sp.desc}</p>
                <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <div className="rounded-2xl bg-[#94AAA0]/28 px-4 py-3 shadow-[inset_0_1px_0_rgba(235,242,238,0.22)]">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#315C50]">
                      Demo network
                    </p>
                    <p className="mt-1 text-[14px] font-semibold text-botanical">
                      {sp.count} fictional specialists
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[rgba(40,101,88,0.16)] px-4 py-3 shadow-[inset_0_1px_0_rgba(235,242,238,0.18)]">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#315C50]">
                      Sample access
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-[14px] font-semibold text-botanical">
                      <Clock className="h-3.5 w-3.5" />
                      Concept slot
                    </p>
                  </div>
                </div>
                <a
                  href="#doctors"
                  data-cursor=""
                  className="group mt-6 inline-flex items-center gap-2 rounded-full bg-[#103F35] px-5 py-3 text-[13px] font-semibold text-ivory shadow-[0_12px_28px_rgba(18,63,53,0.2)] transition-all hover:bg-[#185044]"
                >
                  {sp.cta}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Speciality navigator */}
          <div className="order-1 lg:order-3">
            {/* Mobile horizontal selector */}
            <div className="no-scrollbar -mx-6 mb-6 flex gap-2 overflow-x-auto px-6 pb-2 lg:hidden">
              {specialities.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setActive(i)}
                  className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-medium transition-all ${
                    active === i
                      ? "bg-[linear-gradient(135deg,#103F35,#1A5749)] text-ivory"
                      : "border border-[#103F35]/10 bg-[rgba(207,219,213,0.62)] text-[#315C50]"
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>

            {/* Desktop vertical navigator */}
            <div className="hidden flex-col gap-2 lg:flex">
              {specialities.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setActive(i)}
                  data-cursor=""
                  className={`group relative flex items-center justify-between overflow-hidden rounded-2xl px-5 py-3 text-left transition-all duration-300 ${
                    active === i
                      ? "bg-[linear-gradient(135deg,#103F35,#1A5749)] text-ivory shadow-[inset_0_1px_0_rgba(255,255,255,0.14),inset_0_0_26px_rgba(175,207,193,0.1)]"
                      : "border border-[#103F35]/10 bg-[rgba(207,219,213,0.62)] text-[#315C50] hover:translate-x-[3px] hover:bg-[rgba(196,211,204,0.72)]"
                  }`}
                >
                  <span className="pointer-events-none absolute inset-x-0 top-0 h-px -translate-x-full bg-gradient-to-r from-transparent via-eucalyptus/70 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
                  <span>
                    <span className="block text-[15px] font-medium">{s.name}</span>
                    {active === i && (
                      <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.16em] text-eucalyptus">
                        Selected
                      </span>
                    )}
                  </span>
                  <span
                    className={`grid h-7 w-7 place-items-center rounded-full transition-all ${
                      active === i ? "bg-eucalyptus/15 text-eucalyptus" : "text-sage/70"
                    }`}
                  >
                    {active === i ? (
                      <span className="h-2 w-2 rounded-full bg-eucalyptus" />
                    ) : (
                      <ArrowRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
