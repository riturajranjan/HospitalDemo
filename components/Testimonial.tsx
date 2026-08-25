"use client";

import { motion } from "framer-motion";
import { Play, Quote } from "lucide-react";
import { testimonial } from "@/lib/data";
import { Reveal } from "./Motion";

export function Testimonial() {
  return (
    <section id="stories" className="relative overflow-hidden bg-[radial-gradient(circle_at_26%_18%,rgba(175,207,193,0.12),transparent_28%),#123F35] py-24 text-ivory sm:py-32">
      {/* Botanical bloom */}
      <div className="pointer-events-none absolute inset-0">
        <div className="botanical-bloom absolute left-[20%] top-[10%] h-80 w-80 rounded-full bg-eucalyptus/[0.18]" />
        <div className="botanical-bloom absolute right-[15%] bottom-[15%] h-72 w-72 rounded-full bg-ivory/[0.08]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
            07 / Voice of Care
          </p>
        </Reveal>

        <div className="mt-8 grid items-center gap-6 lg:grid-cols-12">
          {/* Patient image ~55% */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-7"
          >
            <div className="relative aspect-[4/3] overflow-hidden border border-eucalyptus/15 mask-organic lg:aspect-[5/4]">
              <img
                src={testimonial.img}
                alt={testimonial.patient}
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>

          {/* Frosted glass story panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative lg:col-span-5 lg:-ml-12"
          >
            <div className="glass rounded-[2rem] p-7 sm:p-9">
              <Quote className="h-8 w-8 text-eucalyptus" />
              <blockquote className="mt-4 text-[clamp(1.5rem,3vw,2.25rem)] font-light leading-[1.15] tracking-tight text-ivory">
                &ldquo;They treated me like a{" "}
                <span className="font-display italic text-eucalyptus">person</span>, not a case
                number.&rdquo;
              </blockquote>
              <p className="mt-5 text-[15px] leading-relaxed text-muted">
                {testimonial.story}
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-eucalyptus/15 pt-5">
                <div>
                  <p className="text-[14px] font-semibold text-ivory">
                    {testimonial.patient}
                  </p>
                  <p className="text-[12px] text-muted">{testimonial.treatment}</p>
                </div>
                <button
                  data-cursor="PLAY"
                  className="group flex items-center gap-2 rounded-full bg-ivory px-4 py-2.5 text-[12px] font-semibold text-botanical transition-all hover:bg-[#DDE8E1]"
                >
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-botanical text-ivory">
                    <Play className="h-3 w-3" />
                  </span>
                  Watch Story
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
