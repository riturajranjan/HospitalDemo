"use client";

import { motion } from "framer-motion";
import { Phone, MapPin, Plus } from "lucide-react";
import { Reveal } from "./Motion";

export function Emergency() {
  return (
    <section id="emergency" className="relative overflow-hidden bg-botanical py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-eucalyptus/15 bg-[#0D3029] px-6 py-16 text-ivory shadow-[0_22px_70px_rgba(5,26,22,0.32)] sm:px-12 sm:py-20">
          {/* Abstract 3D medical cross glow */}
          <div className="pointer-events-none absolute inset-0">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-eucalyptus/12 blur-3xl"
            />
            <div className="absolute right-12 top-12 opacity-20">
              <div className="relative">
                <span className="absolute left-1/2 top-0 h-16 w-5 -translate-x-1/2 rounded-full bg-peach" />
                <span className="absolute left-0 top-1/2 h-5 w-16 -translate-y-1/2 rounded-full bg-peach" />
              </div>
            </div>
            <div className="botanical-bloom absolute bottom-0 left-0 h-64 w-64 rounded-full bg-eucalyptus/10" />
          </div>

          <div className="relative">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full bg-ivory/10 px-4 py-1.5 ring-1 ring-ivory/20">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-peach opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-peach" />
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory/80">
                  Demo emergency pathway
                </span>
              </div>
            </Reveal>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-6 max-w-2xl text-[clamp(2rem,5vw,3.5rem)] font-light leading-[1.05] tracking-tight"
            >
              Urgent care.{" "}
              <span className="font-display italic text-eucalyptus">Immediate attention.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="mt-4 max-w-md text-[15px] leading-relaxed text-ivory/70"
            >
              A concept emergency module showing how urgent access, routing and
              location support could appear in a premium hospital website.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="tel:+15550132048"
                data-cursor="DEMO"
                className="group flex items-center gap-2.5 rounded-full bg-peach px-6 py-3.5 text-sm font-semibold text-[#0D3029] shadow-[0_8px_24px_rgba(201,132,118,0.22)] transition-all hover:brightness-105 active:scale-95"
              >
                <Phone className="h-4 w-4" />
                Demo Emergency Line
              </a>
              <a
                href="#location"
                data-cursor=""
                className="flex items-center gap-2.5 rounded-full bg-ivory/10 px-6 py-3.5 text-sm font-semibold text-ivory ring-1 ring-ivory/20 transition-all hover:bg-ivory/15 active:scale-95"
              >
                <MapPin className="h-4 w-4" />
                View Location
              </a>
            </motion.div>

            <p className="mt-6 flex items-center gap-2 text-[13px] text-ivory/60">
              <Plus className="h-3.5 w-3.5" />
              Demo hotline: +1 555 013 2048 · Concept dispatch only
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
