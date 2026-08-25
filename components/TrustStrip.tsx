"use client";

import { motion } from "framer-motion";
import { trustItems } from "@/lib/data";

export function TrustStrip() {
  return (
    <section className="relative z-10 bg-botanical py-10">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 rounded-full border border-eucalyptus/[0.18] bg-ivory/[0.06] py-5 px-6 backdrop-blur-xl"
        >
          {trustItems.map((item, i) => (
            <div key={item} className="flex items-center gap-6">
              {i > 0 && (
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-eucalyptus opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sage" />
                </span>
              )}
              <span className="text-[13px] font-medium tracking-wide text-ivory/80 sm:text-sm">
                {item}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
