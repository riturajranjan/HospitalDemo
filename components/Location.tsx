"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation, Car, Pill, LogIn } from "lucide-react";
import { Reveal } from "./Motion";

const pebbles = [
  { label: "Emergency Entry", icon: LogIn, pos: "left-[12%] top-[20%]" },
  { label: "Main Entrance", icon: Navigation, pos: "right-[18%] top-[35%]" },
  { label: "Parking", icon: Car, pos: "left-[30%] bottom-[18%]" },
  { label: "Pharmacy", icon: Pill, pos: "right-[28%] bottom-[25%]" },
];

export function Location() {
  return (
    <section
      id="location"
      className="botanical-light-grain relative overflow-hidden bg-[radial-gradient(circle_at_75%_50%,rgba(225,233,228,0.25),transparent_32%),linear-gradient(110deg,#B5C6BD,#A9BDB4)] pb-24 pt-20 text-charcoal sm:pb-32 sm:pt-28"
    >
      <div className="pointer-events-none absolute right-10 top-16 h-28 w-28 rounded-full border-[18px] border-[#103F35]/[0.045]" />
      <svg className="pointer-events-none absolute -right-16 bottom-16 h-72 w-72 text-[#103F35]/[0.055]" viewBox="0 0 240 240" fill="none">
        <path d="M25 120 C45 58 102 26 156 45 C210 64 232 128 196 177 C160 226 91 222 52 185 C24 158 16 144 25 120Z" stroke="currentColor" strokeWidth="1.2" />
        <path d="M55 122 C70 78 111 55 150 68 C190 82 205 128 178 162 C151 197 101 194 73 167 C54 148 48 138 55 122Z" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(to_bottom,transparent,#0B3129)]" />
      <svg className="pointer-events-none absolute bottom-0 left-0 h-16 w-full text-[#0B3129]" viewBox="0 0 1440 80" preserveAspectRatio="none" fill="currentColor">
        <path d="M0 48 C280 16 520 64 792 34 C1050 6 1240 24 1440 0 L1440 80 L0 80 Z" />
      </svg>
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="mb-3 flex items-center gap-3">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#315C50]">
              10 / Location
            </p>
            <span className="h-1.5 w-1.5 rounded-full bg-[#103F35]" />
            <span className="h-px w-12 bg-[#103F35]/30" />
          </div>
          <h2 className="max-w-2xl text-[clamp(2rem,5vw,3.5rem)] font-light leading-[1.05] tracking-tight text-botanical">
            Arrive with{" "}
            <span className="font-display italic text-[#1F5548]">ease.</span>
          </h2>
        </Reveal>

        <div className="mt-9 grid gap-6 lg:grid-cols-[0.84fr_1.16fr]">
          {/* Left: details */}
          <Reveal>
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] border border-eucalyptus/20 bg-[linear-gradient(145deg,#103F35,#0B332B)] p-7 text-ivory shadow-[0_24px_68px_rgba(26,69,57,0.28),inset_0_1px_0_rgba(175,207,193,0.14)] sm:p-9">
              <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-eucalyptus/70 to-transparent" />
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-eucalyptus/20 bg-ivory/[0.08] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-eucalyptus">
                  <span className="h-2 w-2 rounded-full bg-eucalyptus shadow-[0_0_0_4px_rgba(175,207,193,0.14)]" />
                  Concept status
                </div>
                <h3 className="text-xl font-medium text-ivory">Mirevael Hospital</h3>
                <p className="mt-2 flex items-start gap-2 text-[15px] leading-relaxed text-muted">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-eucalyptus" />
                  42 Verdant Loop, Demo District, Portfolio City 00000
                </p>
              </div>

              <div className="mt-8 space-y-3">
                <div className="flex items-center justify-between rounded-2xl border border-eucalyptus/15 bg-ivory/[0.07] px-4 py-3">
                  <span className="text-[13px] text-muted">Sample OPD hours</span>
                  <span className="text-[13px] font-semibold text-ivory">8 AM – 8 PM</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-eucalyptus/15 bg-ivory/[0.07] px-4 py-3">
                  <span className="text-[13px] text-muted">Emergency model</span>
                  <span className="text-[13px] font-semibold text-ivory">24 / 7</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-eucalyptus/15 bg-ivory/[0.07] px-4 py-3">
                  <span className="text-[13px] text-muted">Sample pharmacy</span>
                  <span className="text-[13px] font-semibold text-ivory">6 AM – 11 PM</span>
                </div>
              </div>

              <a
                href="#"
                data-cursor=""
                className="group mt-6 flex items-center justify-center gap-2 rounded-full bg-ivory px-5 py-3 text-[13px] font-semibold text-botanical transition-all hover:bg-[#DDE8E1] active:scale-95"
              >
                <Navigation className="h-3.5 w-3.5" />
                View demo map
              </a>
            </div>
          </Reveal>

          {/* Right: map with glass pebbles */}
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden border border-[rgba(16,63,53,0.14)] shadow-[0_22px_60px_rgba(26,69,57,0.18)] mask-organic lg:aspect-auto lg:h-full">
              {/* Stylized map background */}
              <div className="absolute inset-0 bg-[rgba(207,219,213,0.45)]" />
              <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full">
                <defs>
                  <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M40 0 L0 0 0 40" fill="none" stroke="#103F35" strokeWidth="0.5" opacity="0.16" />
                  </pattern>
                </defs>
                <rect width="400" height="300" fill="url(#mapGrid)" />
                {/* Roads */}
                <path d="M0 150 Q200 120 400 160" stroke="#103F35" strokeWidth="10" fill="none" opacity="0.15" strokeLinecap="round" />
                <path d="M180 0 Q200 150 160 300" stroke="#103F35" strokeWidth="7" fill="none" opacity="0.13" strokeLinecap="round" />
                <path d="M0 80 L400 100" stroke="#103F35" strokeWidth="5" fill="none" opacity="0.11" />
                <path d="M30 214 Q142 168 200 150 T372 132" stroke="#103F35" strokeWidth="4" fill="none" opacity="0.28" strokeLinecap="round" strokeDasharray="7 9" />
                {/* Building */}
                <rect x="160" y="120" width="80" height="60" rx="8" fill="#123F35" opacity="0.88" />
                <rect x="175" y="135" width="50" height="30" rx="4" fill="#AFCFC1" opacity="0.5" />
                <circle cx="200" cy="150" r="28" fill="none" stroke="#103F35" opacity="0.18" strokeWidth="2" />
                <circle cx="200" cy="150" r="10" fill="#103F35" opacity="0.95" />
                <path d="M195 150h10M200 145v10" stroke="#D9DFD9" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full border border-botanical/30 animate-ping" />

              {/* Glass info pebbles */}
              {pebbles.map((p, i) => {
                const Icon = p.icon;
                return (
                  <motion.div
                    key={p.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.12 }}
                    className={`absolute ${p.pos}`}
                  >
                    <div className="care-pebble-2 flex items-center gap-2 border border-[rgba(16,63,53,0.14)] bg-[rgba(207,219,213,0.62)] px-3 py-2 shadow-[0_10px_24px_rgba(26,69,57,0.14)] backdrop-blur-xl">
                      <span className="grid h-7 w-7 place-items-center rounded-full bg-[#103F35]/10 text-[#103F35]">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-[11px] font-semibold text-[#103F35]">{p.label}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
