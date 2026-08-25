"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Globe, Clock, Award, X } from "lucide-react";
import { doctors } from "@/lib/data";
import { Reveal } from "./Motion";

export function Doctors() {
  const [active, setActive] = useState<number | null>(null);
  const doc = active !== null ? doctors[active] : null;

  return (
    <section id="doctors" className="relative overflow-hidden bg-[radial-gradient(circle_at_18%_18%,rgba(175,207,193,0.12),transparent_28%),#123F35] py-24 text-ivory sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
            03 / Specialists
          </p>
          <h2 className="max-w-2xl text-[clamp(2rem,5vw,3.5rem)] font-light leading-[1.05] tracking-tight text-ivory">
            Specialists.{" "}
            <span className="font-display italic">Humans first.</span>
          </h2>
        </Reveal>

        {/* Editorial collage */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-12 lg:grid-rows-2">
          {doctors.map((d, i) => (
            <DoctorCard
              key={d.id}
              doctor={d}
              index={i}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </div>

      {/* Doctor story panel */}
      <AnimatePresence>
        {doc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] grid place-items-center bg-botanical/30 p-4 backdrop-blur-md"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-3xl gap-0 overflow-hidden rounded-[2rem] bg-ivory shadow-2xl sm:grid-cols-2"
            >
              <div className="relative aspect-[3/4] overflow-hidden sm:aspect-auto">
                <img
                  src={doc.img}
                  alt={doc.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col p-6 sm:p-8">
                <button
                  aria-label="Close"
                  onClick={() => setActive(null)}
                  className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full neu-raised-sm text-botanical"
                >
                  <X className="h-4 w-4" />
                </button>
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted">
                  {doc.role}
                </p>
                <h3 className="mt-1 text-2xl font-medium text-botanical">{doc.name}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-[13px] text-muted">
                  <Award className="h-3.5 w-3.5" /> {doc.years} experience
                </p>

                <blockquote className="mt-5 border-l-2 border-eucalyptus pl-4 text-[15px] italic leading-relaxed text-charcoal/80">
                  &ldquo;{doc.philosophy}&rdquo;
                </blockquote>

                <div className="mt-6 space-y-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                      Expertise
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {doc.expertise.map((e) => (
                        <span
                          key={e}
                          className="rounded-full bg-eucalyptus/25 px-2.5 py-1 text-[11px] font-medium text-botanical"
                        >
                          {e}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-[13px] text-muted">
                    <Globe className="h-3.5 w-3.5" /> {doc.languages.join(" · ")}
                  </div>
                  <div className="flex items-center gap-1.5 text-[13px] text-muted">
                    <Clock className="h-3.5 w-3.5" /> Demo: {doc.availability}
                  </div>
                </div>

                <div className="mt-auto flex gap-2 pt-6">
                  <a
                    href="#appointment"
                    data-cursor="BOOK"
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-botanical px-5 py-3 text-[13px] font-semibold text-ivory transition-all hover:bg-[#1c463c] active:scale-95"
                  >
                    Book appointment
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    data-cursor=""
                    className="rounded-full neu-raised-sm px-5 py-3 text-[13px] font-semibold text-botanical"
                  >
                    Profile
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function DoctorCard({
  doctor,
  index,
  onClick,
}: {
  doctor: (typeof doctors)[number];
  index: number;
  onClick: () => void;
}) {
  const featured = doctor.featured;
  // Layout: featured takes large left, others fill right
  const layoutClass = featured
    ? "col-span-2 lg:col-span-5 lg:row-span-2 aspect-[3/4] lg:aspect-auto"
    : "col-span-1 lg:col-span-3 lg:row-span-1 aspect-[3/4]";

  return (
    <motion.button
      onClick={onClick}
      data-cursor="OPEN"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden rounded-[1.5rem] border border-eucalyptus/15 shadow-[0_18px_46px_rgba(5,26,22,0.28)] ${layoutClass}`}
    >
      <img
        src={doctor.img}
        alt={doctor.name}
        className="h-full w-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-botanical/85 via-botanical/15 to-transparent" />

      {/* Floating label */}
      <div className="absolute bottom-4 left-4 right-4">
        <div className="glass care-pebble-2 inline-block px-3.5 py-2.5">
          <p className="text-[13px] font-semibold text-ivory">{doctor.name}</p>
          <p className="text-[11px] text-muted">{doctor.role}</p>
          <p className="mt-0.5 text-[10px] text-muted">{doctor.years}</p>
        </div>
      </div>

      <span className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full bg-ivory/80 text-botanical opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <ArrowRight className="h-4 w-4" />
      </span>
    </motion.button>
  );
}
