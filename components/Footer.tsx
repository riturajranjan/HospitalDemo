"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react";
import { nav } from "@/lib/data";
import { Magnetic } from "./Motion";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0B3129] pt-20 text-ivory">
      {/* Curved upper boundary */}
      <svg
        viewBox="0 0 1440 80"
        className="absolute -top-px left-0 w-full"
        preserveAspectRatio="none"
      >
        <path
          d="M0 0 Q720 60 1440 0 L1440 80 L0 80 Z"
          fill="#0B3129"
          opacity="0"
        />
        <path
          d="M0 40 Q360 0 720 30 T1440 20"
          stroke="rgba(175,207,193,0.16)"
          strokeWidth="1"
          fill="none"
        />
      </svg>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Editorial statement */}
        <div className="border-b border-eucalyptus/15 pb-16 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-3xl text-[clamp(2rem,6vw,4rem)] font-light leading-[1.05] tracking-tight text-ivory"
          >
            Better care begins with better{" "}
            <span className="font-display italic">connection.</span>
          </motion.h2>
          <Magnetic strength={0.15} className="mt-8 inline-block">
            <a
              href="#appointment"
              data-cursor="BOOK"
              className="group flex items-center gap-2 rounded-full bg-ivory px-7 py-4 text-sm font-semibold text-botanical shadow-[0_10px_26px_rgba(5,26,22,0.24)] transition-all hover:bg-[#DDE8E1] active:scale-95"
            >
              Book an appointment
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Magnetic>
        </div>

        {/* Compact multi-column */}
        <div className="grid gap-8 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-2xl bg-ivory text-botanical">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                  <path
                    d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span>
                <span className="block text-[14px] font-semibold uppercase tracking-[0.12em] text-ivory">
                  Mirevael
                </span>
                <span className="block text-[10px] uppercase tracking-[0.18em] text-muted">
                  Hospital
                </span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-muted">
              Medicine made more human. Specialist care, diagnostics and
              thoughtful attention for every stage of life.
            </p>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    data-cursor=""
                    className="text-[13px] text-muted transition-colors hover:text-eucalyptus"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted">
              Services
            </p>
            <ul className="mt-4 space-y-2.5">
              {["Emergency Care", "Health Checkups", "Find a Doctor", "Patient Portal", "Insurance"].map((s) => (
                <li key={s}>
                  <a href="#" data-cursor="" className="text-[13px] text-muted transition-colors hover:text-eucalyptus">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted">
              Contact
            </p>
            <ul className="mt-4 space-y-3">
              <li className="flex items-center gap-2 text-[13px] text-muted">
                <Phone className="h-3.5 w-3.5 text-sage" /> +1 555 013 2048
              </li>
              <li className="flex items-center gap-2 text-[13px] text-muted">
                <Mail className="h-3.5 w-3.5 text-sage" /> hello@mirevael.example
              </li>
              <li className="flex items-start gap-2 text-[13px] text-muted">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sage" /> 42 Verdant Loop, Demo District
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-eucalyptus/15 py-6 sm:flex-row">
          <p className="text-[12px] text-muted">
            © {new Date().getFullYear()} Mirevael Hospital. Concept website for demonstration purposes.
          </p>
          <div className="flex gap-5">
            {["Privacy", "Terms", "Accessibility"].map((l) => (
              <a key={l} href="#" data-cursor="" className="text-[12px] text-muted transition-colors hover:text-eucalyptus">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Large faint wordmark */}
      <div className="relative mt-4 overflow-hidden">
        <p className="select-none whitespace-nowrap text-center text-[clamp(4rem,18vw,16rem)] font-light leading-none tracking-tighter text-eucalyptus/[0.035]">
          MIREVAEL
        </p>
      </div>
    </footer>
  );
}
