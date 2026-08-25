"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Stethoscope,
  Thermometer,
  HeartPulse,
  FileText,
  Siren,
  type LucideIcon,
} from "lucide-react";
import { intentOptions } from "@/lib/data";
import { Reveal } from "./Motion";

const icons: Record<string, LucideIcon> = {
  Stethoscope,
  Thermometer,
  HeartPulse,
  FileText,
  Siren,
};

export function IntentSection() {
  const [active, setActive] = useState<string | null>(null);
  const activeOption = intentOptions.find((o) => o.id === active);

  return (
    <section id="care" className="relative overflow-hidden bg-[radial-gradient(circle_at_82%_12%,rgba(175,207,193,0.12),transparent_30%),linear-gradient(180deg,#123F35,#184A3F)] py-24 text-ivory sm:py-32">
      <div className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-eucalyptus/10 blur-3xl" />
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
            02 / Patient Care
          </p>
          <h2 className="max-w-2xl text-[clamp(2rem,5vw,3.5rem)] font-light leading-[1.05] tracking-tight text-ivory">
            How can we help{" "}
            <span className="font-display italic">today?</span>
          </h2>
          <p className="mt-4 max-w-md text-[15px] text-muted">
            Tell us what you need and we&apos;ll guide you to the right care.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {intentOptions.map((opt, i) => {
            const Icon = icons[opt.icon];
            const isActive = active === opt.id;
            return (
              <motion.button
                key={opt.id}
                onClick={() => setActive(isActive ? null : opt.id)}
                data-cursor=""
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className={`group relative flex flex-col items-start gap-3 rounded-3xl p-5 text-left transition-all duration-300 ${
                  isActive
                    ? "neu-dark-pressed text-ivory"
                    : "neu-dark-raised text-muted hover:neu-dark-pressed"
                }`}
              >
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-eucalyptus/15 text-eucalyptus transition-transform group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-[14px] font-semibold leading-tight text-ivory">
                  {opt.label}
                </span>
                <span
                  className={`mt-1 h-1 w-6 rounded-full bg-sage transition-all ${
                    isActive ? "w-10 opacity-100" : "opacity-0 group-hover:opacity-60"
                  }`}
                />
              </motion.button>
            );
          })}
        </div>

        {/* Reveal panel */}
        <AnimatePresence>
          {activeOption && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-4 rounded-3xl border border-eucalyptus/[0.18] bg-ivory/[0.07] p-6 backdrop-blur-xl sm:p-8">
                <p className="text-[13px] font-semibold uppercase tracking-[0.15em] text-muted">
                  {activeOption.reveal.heading}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {activeOption.reveal.chips.map((chip, i) => (
                    <motion.button
                      key={chip}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.04 }}
                      data-cursor=""
                      className="rounded-full bg-ivory px-4 py-2 text-[13px] font-medium text-botanical transition-all hover:bg-[#DDE8E1] active:scale-95"
                    >
                      {chip}
                    </motion.button>
                  ))}
                </div>
                <p className="mt-5 text-[11px] leading-relaxed text-muted">
                  This is a navigation aid to help you find the right care. It does
                  not provide a medical diagnosis.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
