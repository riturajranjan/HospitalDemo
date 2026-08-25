"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { wellnessPackages } from "@/lib/data";
import { Reveal } from "./Motion";

export function WellnessRings() {
  const [active, setActive] = useState(0);
  const pkg = wellnessPackages[active];

  return (
    <section className="botanical-light-grain relative overflow-hidden bg-[radial-gradient(circle_at_70%_38%,rgba(215,225,219,0.24),transparent_30%),linear-gradient(125deg,#A8BDB3,#B7C8C0_55%,#A4B9AF)] py-20 text-charcoal sm:py-28">
      <div className="pointer-events-none absolute right-8 top-14 h-28 w-28 rounded-full border-[18px] border-[#103F35]/[0.045]" />
      <div className="pointer-events-none absolute -left-16 bottom-10 h-56 w-56 rounded-full border-[28px] border-[#103F35]/[0.035]" />
      <div className="pointer-events-none absolute left-[18%] top-[42%] h-40 w-40 rounded-full border border-[#103F35]/10 opacity-30" />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="mb-3 flex items-center gap-3">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#315C50]">
              06 / Health Checkups
            </p>
            <span className="h-1.5 w-1.5 rounded-full bg-[#103F35]" />
            <span className="h-px w-12 bg-[#103F35]/30" />
          </div>
          <h2 className="max-w-2xl text-[clamp(2rem,5vw,3.5rem)] font-light leading-[1.05] tracking-tight text-botanical">
            Preventive care that fits your{" "}
            <span className="font-display italic text-[#1F5548]">life.</span>
          </h2>
        </Reveal>

        {/* Rings */}
        <div className="no-scrollbar mt-8 flex gap-4 overflow-x-auto pb-4 sm:justify-center sm:overflow-visible">
          {wellnessPackages.map((p, i) => {
            const isActive = active === i;
            return (
              <button
                key={p.id}
                onClick={() => setActive(i)}
                data-cursor=""
                className="group shrink-0"
              >
                <div
                  className={`relative grid h-32 w-32 place-items-center rounded-full border transition-all duration-300 sm:h-36 sm:w-36 ${
                    isActive
                      ? "scale-[1.035] border-eucalyptus bg-[linear-gradient(145deg,#103F35,#1C5A4C)] text-ivory shadow-[0_20px_44px_rgba(18,63,53,0.28),0_0_0_8px_rgba(175,207,193,0.12),inset_0_0_30px_rgba(175,207,193,0.16)]"
                      : "border-[rgba(16,63,53,0.16)] bg-[rgba(203,217,210,0.48)] text-botanical shadow-[9px_12px_28px_rgba(37,74,64,0.15),inset_1px_1px_0_rgba(230,238,234,0.35)] hover:-translate-y-0.5"
                  }`}
                >
                  <span className="pointer-events-none absolute inset-x-5 top-4 h-px -translate-x-full bg-gradient-to-r from-transparent via-eucalyptus/70 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
                  <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full">
                    <circle
                      cx="60"
                      cy="60"
                      r="54"
                      fill="none"
                      stroke={isActive ? "#AFCFC1" : "rgba(43,90,78,0.20)"}
                      strokeWidth="2"
                      strokeDasharray={isActive ? "339" : "0"}
                      strokeLinecap="round"
                      transform="rotate(-90 60 60)"
                    />
                  </svg>
                  <div className="relative text-center">
                    <p className={`text-[13px] font-semibold ${isActive ? "text-ivory" : "text-[#17483D]"}`}>
                      {p.name}
                    </p>
                    <p className={`mt-0.5 text-[10px] ${isActive ? "text-eucalyptus" : "text-[#526D64]"}`}>
                      {p.age}
                    </p>
                  </div>
                  {isActive && (
                    <motion.span
                      layoutId="ring-active-dot"
                      className="absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-eucalyptus text-botanical shadow-[0_8px_18px_rgba(18,63,53,0.18)]"
                    >
                      <Check className="h-3 w-3" />
                    </motion.span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Shared info panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={pkg.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="relative mx-auto mt-5 max-w-3xl"
          >
            <div className="absolute inset-x-3 top-3 h-full rounded-[2rem] bg-[rgba(40,101,88,0.16)]" />
            <div className="relative rounded-[2rem] border border-[rgba(16,63,53,0.13)] bg-[rgba(198,213,206,0.72)] p-6 shadow-[0_22px_60px_rgba(26,69,57,0.14),inset_0_1px_0_rgba(230,238,234,0.3)] backdrop-blur-xl sm:p-8">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="text-xl font-medium text-botanical">{pkg.name} Package</h3>
                <p className="mt-1 text-sm text-[#3F6559]">Recommended: {pkg.age}</p>
                <div className="mt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-sage">
                    Tests included
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {pkg.tests.map((t) => (
                      <li key={t} className="flex items-center gap-2 text-[13px] text-[#173B33]">
                        <span className="h-1.5 w-1.5 rounded-full bg-sage" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-2xl bg-eucalyptus/20 px-4 py-2.5">
                    <span className="text-[13px] text-[#3F6559]">Duration</span>
                    <span className="text-[13px] font-semibold text-botanical">{pkg.duration}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-eucalyptus/[0.14] px-4 py-2.5">
                    <span className="text-[13px] text-[#3F6559]">Preparation</span>
                    <span className="text-[13px] font-semibold text-botanical">{pkg.prep}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-[#2B5A4E]/10 px-4 py-2.5">
                    <span className="text-[13px] text-[#3F6559]">Price</span>
                    <span className="text-2xl font-semibold text-[#103F35]">{pkg.price}</span>
                  </div>
                </div>
                <a
                  href="#appointment"
                  data-cursor="BOOK"
                  className="group mt-4 flex items-center justify-center gap-2 rounded-full bg-[#103F35] px-5 py-3 text-[13px] font-semibold text-ivory transition-all hover:bg-[#185044] active:scale-95"
                >
                  Book package
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
