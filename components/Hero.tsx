"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { ArrowRight, Heart, Activity, Clock } from "lucide-react";
import { Magnetic, TextReveal } from "./Motion";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const [lensPos, setLensPos] = useState({ x: 50, y: 50, active: false });

  // depth shift on pointer
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const dx = useSpring(useTransform(mx, [-0.5, 0.5], [10, -10]), {
    stiffness: 60,
    damping: 20,
  });
  const dy = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), {
    stiffness: 60,
    damping: 20,
  });

  const onSectionMove = (e: React.MouseEvent) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    mx.set(px);
    my.set(py);
  };

  const onImgMove = (e: React.MouseEvent) => {
    const el = imgRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setLensPos({ x, y, active: true });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={onSectionMove}
      className="relative grain overflow-hidden bg-[radial-gradient(circle_at_26%_32%,rgba(242,241,235,0.08),transparent_30%),radial-gradient(circle_at_72%_40%,rgba(175,207,193,0.16),transparent_34%),linear-gradient(135deg,#123F35,#1A5145)] pb-12 pt-28 text-ivory sm:pt-32 lg:min-h-[780px] xl:min-h-[820px]"
    >
      {/* Botanical bloom */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          style={{ x: dx, y: dy }}
          className="absolute inset-0"
        >
          <div className="botanical-bloom absolute left-[7%] top-[18%] h-[360px] w-[360px] rounded-full bg-ivory/10 animate-bloom-1" />
          <div className="botanical-bloom absolute right-[9%] top-[14%] h-[430px] w-[430px] rounded-full bg-eucalyptus/25 animate-bloom-2" />
          <div className="botanical-bloom absolute left-[34%] bottom-[4%] h-[410px] w-[410px] rounded-full bg-sage/20 animate-bloom-3" />
          <div className="botanical-bloom absolute right-[25%] bottom-[11%] h-[320px] w-[320px] rounded-full bg-ivory/[0.08] animate-bloom-1" />
        </motion.div>
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-4">
        <div className="relative z-10 max-w-[560px] pt-2 lg:pb-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-eucalyptus/20 bg-ivory/[0.06] px-4 py-1.5 backdrop-blur-xl"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-sage animate-pulse-dot" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
              Care that feels closer
            </span>
          </motion.div>

          <h1 className="max-w-[620px] text-5xl font-light leading-[0.96] text-ivory sm:text-6xl lg:text-7xl">
            <TextReveal text="Healthcare, made" delay={0.3} />
            <br />
            <TextReveal text="more " delay={0.45} />
            <span className="font-display italic font-normal text-eucalyptus">
              human.
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-5 max-w-[480px] text-pretty text-[15px] leading-relaxed text-muted sm:text-base"
          >
            Specialist care, intelligent diagnostics and thoughtful attention —
            built around every stage of your health.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.6 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <Magnetic strength={0.2}>
              <a
                href="#appointment"
                data-cursor="START"
                className="group flex items-center gap-2 rounded-full bg-ivory px-6 py-3.5 text-sm font-semibold text-botanical shadow-[0_12px_30px_rgba(5,26,22,0.25)] transition-all hover:bg-[#DDE8E1] active:scale-95"
              >
                Start your care journey
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <a
              href="#expertise"
              data-cursor=""
              className="flex items-center gap-2 rounded-full border border-eucalyptus/20 bg-ivory/[0.07] px-6 py-3.5 text-sm font-semibold text-ivory backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-eucalyptus/35 hover:bg-ivory/[0.1] active:scale-95"
            >
              Find a specialist
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="mt-6 flex max-w-[520px] flex-wrap items-center gap-x-3 gap-y-2 text-[12px] font-semibold text-ivory/80 sm:text-[13px]"
          >
            <span>Demo urgent care</span>
            <span className="h-1 w-1 rounded-full bg-eucalyptus" />
            <span>Fictional specialists</span>
            <span className="h-1 w-1 rounded-full bg-eucalyptus" />
            <span>Sample diagnostics</span>
          </motion.div>
        </div>

        <div className="relative min-h-[560px] sm:min-h-[650px] lg:min-h-[660px]">
          <div className="relative mx-auto h-[560px] max-w-[680px] sm:h-[650px] lg:h-[670px]">
            <motion.div
              style={{ x: dx, y: dy }}
              className="botanical-bloom absolute left-[16%] top-[13%] h-[390px] w-[420px] rounded-full bg-eucalyptus/20 animate-bloom-2"
            />
            <motion.div
              style={{ x: dx, y: dy }}
              className="botanical-bloom absolute right-[9%] top-[24%] h-[340px] w-[360px] rounded-full bg-ivory/10 animate-bloom-1"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.92, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: -5 }}
              transition={{ delay: 0.28, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-[10%] top-[8%] h-[78%] w-[72%] border border-eucalyptus/15 bg-[linear-gradient(145deg,rgba(115,152,138,0.42),rgba(26,81,69,0.78)_48%,rgba(175,207,193,0.22))] shadow-[28px_34px_70px_rgba(5,26,22,0.3),-18px_-18px_45px_rgba(175,207,193,0.08)]"
              style={{
                borderRadius: "43% 57% 50% 50% / 38% 47% 53% 62%",
              }}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: 8 }}
              animate={{ opacity: 1, scale: 1, rotate: 8 }}
              transition={{ delay: 0.42, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="glass absolute right-[7%] top-[12%] h-[72%] w-[62%]"
              style={{
                borderRadius: "58% 42% 48% 52% / 42% 58% 42% 58%",
              }}
            />

            <motion.div
              ref={imgRef}
              onMouseMove={onImgMove}
              onMouseLeave={() => setLensPos((p) => ({ ...p, active: false }))}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="group absolute left-[13%] top-[6%] h-[82%] w-[72%] overflow-hidden border border-ivory/20 bg-botanical"
              style={{
                borderRadius: "40% 60% 56% 44% / 42% 38% 62% 58%",
                boxShadow:
                  "24px 34px 70px rgba(5,26,22,0.34), -12px -14px 38px rgba(175,207,193,0.08)",
              }}
              data-cursor="VIEW"
            >
              <img
                src="https://images.pexels.com/photos/32115905/pexels-photo-32115905.jpeg?auto=compress&cs=tinysrgb&w=1000"
                alt="Mirevael specialist doctor"
                className="h-full w-full object-cover object-[54%_37%] transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-x-[14%] bottom-[7%] h-8 rounded-full bg-black/35 blur-2xl" />
              {/* Care Lens overlay */}
              <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: lensPos.active ? 1 : 0,
                  background: `radial-gradient(circle 140px at ${lensPos.x}% ${lensPos.y}%, rgba(169,206,192,0.25), transparent 70%)`,
                }}
              />
              {/* anatomical grid hint */}
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(24,60,52,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(24,60,52,0.04) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                  maskImage: `radial-gradient(circle 120px at ${lensPos.x}% ${lensPos.y}%, black, transparent 70%)`,
                  WebkitMaskImage: `radial-gradient(circle 120px at ${lensPos.x}% ${lensPos.y}%, black, transparent 70%)`,
                }}
              />
            </motion.div>

            <Pebble
              className="absolute left-0 top-[11%] w-[205px] sm:left-[2%]"
              delay={0.9}
              depth={-30}
              mx={mx}
              my={my}
            >
              <div className="flex items-center gap-3">
                <img
                  src="https://images.pexels.com/photos/7904457/pexels-photo-7904457.jpeg?auto=compress&cs=tinysrgb&w=200"
                  alt="Dr. Maya Shah"
                  className="h-11 w-11 rounded-full object-cover shadow-[0_4px_12px_rgba(24,60,52,0.16)]"
                />
                <div>
                  <p className="text-[13px] font-semibold text-ivory">
                    Dr. Maya Shah
                  </p>
                  <p className="text-[11px] text-muted">Cardiologist</p>
                </div>
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-muted">
                <span className="h-2 w-2 rounded-full bg-sage animate-pulse-dot shadow-[0_0_0_4px_rgba(139,170,150,0.2)]" />
                Sample slot · 4:30 PM
              </p>
            </Pebble>

            <Pebble
              className="absolute right-0 top-[29%] w-[210px] sm:right-[2%]"
              delay={1.05}
              depth={20}
              mx={mx}
              my={my}
              surfaceClassName="border border-eucalyptus/20 bg-ivory/[0.08] shadow-[12px_16px_34px_rgba(5,26,22,0.22),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-eucalyptus/15 text-eucalyptus">
                  <Heart className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold text-ivory">
                    Heart Care
                  </p>
                  <p className="text-[11px] text-muted">
                    Concept pathway
                  </p>
                </div>
              </div>
            </Pebble>

            <Pebble
              className="absolute bottom-[17%] left-[2%] w-[190px] sm:left-[8%]"
              delay={1.2}
              depth={-15}
              mx={mx}
              my={my}
            >
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-eucalyptus/15 text-eucalyptus">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-base font-semibold text-ivory">24/7</p>
                  <p className="text-[11px] text-muted">Demo response model</p>
                </div>
                <Activity className="ml-auto h-4 w-4 text-sage" />
              </div>
            </Pebble>
          </div>
        </div>
      </div>
    </section>
  );
}

interface PebbleProps {
  children: React.ReactNode;
  className?: string;
  surfaceClassName?: string;
  delay: number;
  depth: number;
  mx: MotionValue<number>;
  my: MotionValue<number>;
}

function Pebble({
  children,
  className,
  surfaceClassName = "glass",
  delay,
  depth,
  mx,
  my,
}: PebbleProps) {
  const x = useSpring(useTransform(mx, [-0.5, 0.5], [depth * 0.5, -depth * 0.5]), {
    stiffness: 50,
    damping: 20,
  });
  const y = useSpring(useTransform(my, [-0.5, 0.5], [depth * 0.5, -depth * 0.5]), {
    stiffness: 50,
    damping: 20,
  });

  return (
    <motion.div
      style={{ x, y }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`z-20 ${className}`}
    >
      <div
        className={`${surfaceClassName} care-pebble-2 px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-eucalyptus/35 hover:bg-ivory/[0.1]`}
        data-cursor=""
      >
        {children}
      </div>
    </motion.div>
  );
}
