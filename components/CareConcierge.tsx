"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { conciergeSteps } from "@/lib/data";
import { Reveal } from "./Motion";

export function CareConcierge() {
  const [step, setStep] = useState(0);
  const [selections, setSelections] = useState<string[]>([]);
  const total = conciergeSteps.length;
  const current = conciergeSteps[step];
  const isComplete = step === total - 1 && selections.length === total;

  const select = (value: string) => {
    const next = [...selections];
    next[step] = value;
    setSelections(next);
  };

  const next = () => {
    if (step < total - 1) setStep(step + 1);
  };
  const back = () => {
    if (step > 0) setStep(step - 1);
  };

  return (
    <section id="appointment" className="relative overflow-hidden bg-[radial-gradient(circle_at_80%_18%,rgba(175,207,193,0.12),transparent_30%),linear-gradient(135deg,#123F35,#1A5145)] py-24 text-ivory sm:py-32">
      <div className="pointer-events-none absolute -left-28 bottom-0 h-80 w-80 rounded-full bg-ivory/6 blur-3xl" />
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
            09 / Care Concierge
          </p>
          <h2 className="max-w-2xl text-[clamp(2rem,5vw,3.5rem)] font-light leading-[1.05] tracking-tight text-ivory">
            Let&apos;s find the right{" "}
            <span className="font-display italic">care.</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Left: steps + progress */}
          <div>
            {/* Organic progress dots */}
            <div className="flex items-center gap-3">
              {conciergeSteps.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setStep(i)}
                  data-cursor=""
                  className="group flex items-center gap-3"
                >
                  <span
                    className={`grid h-7 w-7 place-items-center rounded-full text-[11px] font-semibold transition-all duration-300 ${
                      i === step
                        ? "bg-ivory text-botanical"
                        : i < step
                        ? "bg-eucalyptus text-botanical"
                        : "neu-dark-raised text-muted"
                    }`}
                  >
                    {i < step ? <Check className="h-3 w-3" /> : i + 1}
                  </span>
                  {i < conciergeSteps.length - 1 && (
                    <span className="h-px w-6 bg-eucalyptus/20 sm:w-10" />
                  )}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="mt-8"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted">
                  Step {step + 1} of {total}
                </p>
                <h3 className="mt-2 text-2xl font-medium text-ivory">
                  {current.label}
                </h3>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {current.options.map((opt) => {
                    const selected = selections[step] === opt;
                    return (
                      <button
                        key={opt}
                        onClick={() => select(opt)}
                        data-cursor=""
                        className={`rounded-full px-5 py-3 text-[14px] font-medium transition-all duration-300 ${
                          selected
                            ? "bg-ivory text-botanical shadow-[0_10px_26px_rgba(5,26,22,0.22)]"
                            : "neu-dark-raised text-muted hover:text-ivory"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex gap-3">
              <button
                onClick={back}
                disabled={step === 0}
                data-cursor=""
                className="rounded-full border border-eucalyptus/[0.18] bg-ivory/[0.07] px-5 py-3 text-[13px] font-semibold text-ivory transition-all hover:bg-ivory/[0.1] disabled:opacity-40"
              >
                Back
              </button>
              <button
                onClick={next}
                disabled={!selections[step] || step === total - 1}
                data-cursor=""
                className="group flex items-center gap-2 rounded-full bg-ivory px-6 py-3 text-[13px] font-semibold text-botanical transition-all hover:bg-[#DDE8E1] disabled:opacity-40 active:scale-95"
              >
                Continue
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Right: glass summary card */}
          <div className="lg:pl-8">
            <div className="glass sticky top-28 rounded-[2rem] p-6 sm:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted">
                Your Care Summary
              </p>
              <div className="mt-5 space-y-4">
                {conciergeSteps.map((s, i) => (
                  <div
                    key={s.id}
                    className="flex items-center justify-between border-b border-eucalyptus/15 pb-3"
                  >
                    <span className="text-[13px] text-muted">{s.label}</span>
                    <span className="text-[13px] font-semibold text-ivory">
                      {selections[i] || "—"}
                    </span>
                  </div>
                ))}
              </div>

              {isComplete ? (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  data-cursor="CONFIRM"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-ivory px-5 py-3.5 text-[14px] font-semibold text-botanical transition-all hover:bg-[#DDE8E1] active:scale-95"
                >
                  Preview appointment request
                  <Check className="h-4 w-4" />
                </motion.button>
              ) : (
                <p className="mt-6 text-[11px] leading-relaxed text-muted">
                  Complete all steps to preview a fictional appointment request
                  for this concept website.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
