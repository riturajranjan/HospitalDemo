"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { insights } from "@/lib/data";
import { Reveal } from "./Motion";

const cardLayout = [
  "lg:col-span-3 lg:row-span-2 aspect-[4/3] lg:aspect-auto",
  "lg:col-span-2 lg:row-span-2 aspect-[3/4]",
  "lg:col-span-2 aspect-[16/10]",
  "lg:col-span-2 aspect-[16/10]",
  "lg:col-span-1 lg:row-span-2 aspect-[3/4]",
];

export function Insights() {
  return (
    <section className="botanical-light-grain relative overflow-hidden bg-[linear-gradient(145deg,#A0B4AA_0%,#B5C4BC_48%,#98AEA3_100%)] py-20 text-charcoal sm:py-28">
      <div className="pointer-events-none absolute -right-20 bottom-10 h-64 w-64 rounded-full bg-[#103F35]/[0.06] blur-3xl" />
      <p className="pointer-events-none absolute -left-4 top-8 select-none text-[clamp(5rem,18vw,16rem)] font-light leading-none tracking-tight text-[#103F35]/[0.03]">
        WELLNESS
      </p>
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="mb-3 flex items-center gap-3">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#315C50]">
              08 / Health Insights
            </p>
            <span className="h-1.5 w-1.5 rounded-full bg-[#103F35]" />
            <span className="h-px w-12 bg-[#103F35]/30" />
          </div>
          <h2 className="max-w-2xl text-[clamp(2rem,5vw,3.5rem)] font-light leading-[1.05] tracking-tight text-botanical">
            A healthier life starts with{" "}
            <span className="font-display italic text-[#1F5548]">understanding.</span>
          </h2>
        </Reveal>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:auto-rows-[220px] lg:gap-[18px]">
          {insights.map((item, i) => (
            <motion.a
              key={item.id}
              href="#"
              data-cursor="READ"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className={`group relative overflow-hidden rounded-[1.5rem] border border-[rgba(16,63,53,0.12)] shadow-[0_18px_46px_rgba(26,69,57,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:border-eucalyptus/60 ${cardLayout[i]}`}
            >
              <img
                src={item.img}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.018]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,43,36,0.78),rgba(7,43,36,0.15)_55%,transparent)] transition-opacity duration-300 group-hover:opacity-95" />

              {/* Category label slides on hover */}
              <div className="absolute left-4 top-4 overflow-hidden">
                <span className="inline-block rounded-full border border-[#103F35]/10 bg-[rgba(207,219,213,0.72)] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#103F35] backdrop-blur-md transition-transform duration-300 group-hover:translate-y-[4px]">
                  {item.category}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                {i === 0 && (
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-eucalyptus">
                    Featured Insight
                  </p>
                )}
                <p className="text-[12px] text-eucalyptus">{item.read}</p>
                <h3 className={`mt-1 font-medium leading-tight text-ivory ${i === 0 ? "text-2xl sm:text-3xl" : "text-base"}`}>
                  {item.title}
                </h3>
              </div>

              <span className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full bg-[rgba(207,219,213,0.72)] text-botanical opacity-0 transition-all duration-300 group-hover:rotate-[8deg] group-hover:opacity-100">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
