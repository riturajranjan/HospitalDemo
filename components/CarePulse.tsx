"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { carePulseSteps } from "@/lib/data";

export function CarePulse() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const pathLength = useTransform(scrollYProgress, [0.1, 0.85], [0, 1]);
  const xMove = useTransform(scrollYProgress, [0, 1], ["0%", "-55%"]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-botanical py-24 text-ivory sm:py-32"
    >
      {/* Soft botanical bloom on dark */}
      <div className="pointer-events-none absolute inset-0">
        <div className="botanical-bloom absolute left-[10%] top-[20%] h-80 w-80 rounded-full bg-sage/40" />
        <div className="botanical-bloom absolute right-[15%] bottom-[10%] h-72 w-72 rounded-full bg-eucalyptus/30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory/60">
            04 / The Care Pulse
          </p>
          <h2 className="max-w-2xl text-[clamp(2rem,5vw,3.5rem)] font-light leading-[1.05] tracking-tight">
            Every decision{" "}
            <span className="font-display italic text-eucalyptus">connected.</span>
          </h2>
        </motion.div>

        {/* Desktop: horizontal scroll pulse */}
        <div className="relative mt-16 hidden lg:block">
          <div className="relative h-64">
            {/* Pulse line */}
            <svg
              viewBox="0 0 1200 200"
              className="absolute inset-0 h-full w-full"
              preserveAspectRatio="none"
            >
              <path
                d="M0 100 L150 100 L170 60 L190 140 L210 80 L230 120 L250 100 L400 100 L420 50 L440 150 L460 100 L600 100 L620 70 L640 130 L660 100 L800 100 L820 40 L840 160 L860 100 L1000 100 L1020 60 L1040 140 L1060 100 L1200 100"
                fill="none"
                stroke="rgba(169,206,192,0.2)"
                strokeWidth="2"
              />
              <motion.path
                d="M0 100 L150 100 L170 60 L190 140 L210 80 L230 120 L250 100 L400 100 L420 50 L440 150 L460 100 L600 100 L620 70 L640 130 L660 100 L800 100 L820 40 L840 160 L860 100 L1000 100 L1020 60 L1040 140 L1060 100 L1200 100"
                fill="none"
                stroke="#AFCFC1"
                strokeWidth="2.5"
                strokeLinecap="round"
                style={{ pathLength }}
              />
            </svg>

            {/* Step bubbles */}
            <div className="absolute inset-0">
              {carePulseSteps.map((step, i) => {
                const left = `${(i / (carePulseSteps.length - 1)) * 92 + 4}%`;
                return (
                  <motion.div
                    key={step.id}
                    className="absolute flex flex-col items-center"
                    style={{ left, top: "50%", transform: "translate(-50%,-50%)" }}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15, duration: 0.5 }}
                  >
                    <div className="relative">
                      <span className="absolute inset-0 animate-ping rounded-full bg-eucalyptus/30" />
                      <span className="relative grid h-12 w-12 place-items-center rounded-full bg-ivory/10 text-[11px] font-semibold text-eucalyptus backdrop-blur-sm ring-1 ring-ivory/20">
                        {step.step}
                      </span>
                    </div>
                    <p className="mt-3 text-[13px] font-semibold text-ivory">{step.title}</p>
                    <p className="mt-1 max-w-[140px] text-center text-[11px] leading-relaxed text-ivory/60">
                      {step.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile: vertical pulse path */}
        <div className="relative mt-12 lg:hidden">
          <div className="absolute bottom-0 left-6 top-0 w-px bg-ivory/15" />
          <motion.div
            className="absolute bottom-0 left-6 w-px bg-eucalyptus"
            style={{ height: useTransform(scrollYProgress, [0.2, 0.8], ["0%", "100%"]) }}
          />
          <div className="space-y-8">
            {carePulseSteps.map((step, i) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative flex items-start gap-4 pl-16"
              >
                <span className="absolute left-0 grid h-12 w-12 place-items-center rounded-full bg-ivory/10 text-[11px] font-semibold text-eucalyptus ring-1 ring-ivory/20">
                  {step.step}
                </span>
                <div>
                  <p className="text-[15px] font-semibold text-ivory">{step.title}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-ivory/60">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
