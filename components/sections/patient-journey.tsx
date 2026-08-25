'use client';

import { useEffect, useRef, useState } from 'react';
import { useBatchReveal } from '@/lib/use-reveal';
import { Stethoscope, ScanLine, Syringe, HeartPulse } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    icon: Stethoscope,
    title: 'Consult',
    description:
      'Meet your specialist in a private consultation. We listen first, then build a care plan around your life — not the other way around.',
    detail: 'Same-day appointments available',
  },
  {
    number: '02',
    icon: ScanLine,
    title: 'Diagnose',
    description:
      'Advanced imaging and lab work give your physician a precise picture. Results are reviewed by a multi-disciplinary team within 24 hours.',
    detail: 'Results in under 24 hours',
  },
  {
    number: '03',
    icon: Syringe,
    title: 'Treat',
    description:
      'Your treatment begins — surgical, medical, or therapeutic — in our state-of-the-art facilities with a dedicated care team at your side.',
    detail: 'Personalized care protocols',
  },
  {
    number: '04',
    icon: HeartPulse,
    title: 'Recover',
    description:
      'Rehabilitation, follow-up, and ongoing wellness support. We stay with you long after you leave our doors, because recovery is a journey.',
    detail: 'Lifetime follow-up support',
  },
];

function JourneyStep({
  step,
  index,
  isActive,
}: {
  step: (typeof STEPS)[number];
  index: number;
  isActive: boolean;
}) {
  const Icon = step.icon;
  const isEven = index % 2 === 0;

  return (
    <div
      className={`reveal relative flex flex-col md:flex-row items-center gap-8 ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
      data-reveal-delay={index * 150}
    >
      {/* Content card */}
      <div className="flex-1 w-full">
        <div
          className={`glass-card rounded-3xl p-7 md:p-8 transition-all duration-500 ${
            isActive ? 'border-teal-500/30 shadow-lg shadow-teal-500/10' : ''
          }`}
        >
          <div className="flex items-center gap-4 mb-5">
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-500 ${
                isActive
                  ? 'gradient-teal shadow-lg shadow-teal-500/30'
                  : 'glass border border-white/10'
              }`}
            >
              <Icon
                className={`h-7 w-7 transition-colors duration-500 ${
                  isActive ? 'text-navy-900' : 'text-teal-400'
                }`}
              />
            </div>
            <span className="font-display text-5xl font-bold text-white/10 leading-none">
              {step.number}
            </span>
          </div>
          <h3 className="font-display text-2xl font-bold text-white mb-3">
            {step.title}
          </h3>
          <p className="text-slate-400 leading-relaxed mb-4">
            {step.description}
          </p>
          <div className="flex items-center gap-2 text-sm">
            <div className="h-1.5 w-1.5 rounded-full bg-teal-500 animate-pulse" />
            <span className="font-medium text-teal-400">{step.detail}</span>
          </div>
        </div>
      </div>

      {/* Center node */}
      <div className="relative flex-shrink-0 hidden md:block">
        <div
          className={`relative z-10 flex h-6 w-6 rounded-full transition-all duration-500 ${
            isActive
              ? 'bg-teal-500 shadow-lg shadow-teal-500/50 scale-125'
              : 'bg-navy-600 border-2 border-white/10'
          }`}
        >
          {isActive && (
            <span className="absolute inset-0 rounded-full bg-teal-500 animate-ping opacity-75" />
          )}
        </div>
      </div>

      {/* Spacer for alternating layout */}
      <div className="flex-1 hidden md:block" />
    </div>
  );
}

export function PatientJourney() {
  const containerRef = useBatchReveal<HTMLDivElement>();
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const sectionHeight = rect.height;

      if (rect.top < windowHeight && rect.bottom > 0) {
        const progress = Math.max(
          0,
          Math.min(1, (windowHeight - rect.top) / (windowHeight + sectionHeight * 0.5))
        );
        const stepIndex = Math.min(
          STEPS.length - 1,
          Math.floor(progress * STEPS.length)
        );
        setActiveStep(stepIndex);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative py-24 md:py-32 px-4 md:px-8 mesh-bg grain overflow-hidden"
      aria-label="Patient Journey"
    >
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full bg-teal-500/5 blur-[120px] pointer-events-none" />

      <div ref={containerRef} className="max-w-5xl mx-auto relative">
        {/* Header */}
        <div className="reveal text-center mb-20">
          <span className="text-eyebrow text-teal-400 inline-flex items-center gap-2">
            <span className="h-px w-8 bg-teal-500" />
            Patient Journey
            <span className="h-px w-8 bg-teal-500" />
          </span>
          <h2 className="font-display text-section-title text-white mt-6 max-w-3xl mx-auto">
            Four steps.{' '}
            <span className="gradient-text">Zero guesswork.</span>
          </h2>
          <p className="text-slate-400 text-lg mt-6 max-w-2xl mx-auto">
            From your first consultation to long-term recovery, every step is
            designed to feel clear, calm, and completely in your control.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-teal-500/20 to-transparent hidden md:block" />

          <div className="flex flex-col gap-12 md:gap-20">
            {STEPS.map((step, i) => (
              <JourneyStep
                key={step.number}
                step={step}
                index={i}
                isActive={activeStep === i}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
