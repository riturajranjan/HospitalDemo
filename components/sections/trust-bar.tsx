'use client';

import { useCountUp } from '@/lib/use-count-up';
import { useBatchReveal } from '@/lib/use-reveal';
import { Award, Users, Building2, Stethoscope } from 'lucide-react';

const STATS = [
  {
    icon: Building2,
    target: 600,
    suffix: '+',
    label: 'Inpatient Beds',
    sublabel: 'Across 4 towers',
  },
  {
    icon: Stethoscope,
    target: 180,
    suffix: '+',
    label: 'Specialist Doctors',
    sublabel: 'Across 24 departments',
  },
  {
    icon: Users,
    target: 2500000,
    suffix: '+',
    label: 'Patients Treated',
    sublabel: 'Since 1998',
  },
  {
    icon: Award,
    target: 27,
    suffix: '',
    label: 'Years of Service',
    sublabel: 'Uninterrupted care',
  },
];

const ACCREDITATIONS = [
  'JCI Accredited',
  'NABH Certified',
  'NABL Certified Labs',
  'ISO 9001:2015',
  'Green OT Certified',
];

function StatCard({
  stat,
  index,
}: {
  stat: (typeof STATS)[number];
  index: number;
}) {
  const { ref, display } = useCountUp(stat.target, 2200, stat.suffix);
  const Icon = stat.icon;

  return (
    <div
      className="reveal glass-card rounded-2xl p-6 md:p-8 flex flex-col gap-4"
      data-reveal-delay={index * 100}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500/10 border border-teal-500/20">
        <Icon className="h-6 w-6 text-teal-400" />
      </div>
      <div>
        <span
          ref={ref}
          className="font-display text-3xl md:text-4xl font-bold text-white block"
        >
          {display}
        </span>
        <div className="mt-1 text-sm font-medium text-slate-200">
          {stat.label}
        </div>
        <div className="text-xs text-slate-400 mt-0.5">{stat.sublabel}</div>
      </div>
    </div>
  );
}

/**
 * Self-drawing ECG / heartbeat SVG line.
 * Uses stroke-dasharray + dashoffset animation triggered on view.
 */
function ECGLine() {
  const pathRef = useBatchReveal<HTMLDivElement>();

  return (
    <div ref={pathRef} className="reveal w-full overflow-hidden">
      <svg
        viewBox="0 0 1200 100"
        className="w-full h-20 md:h-24"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ecgGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#14e0c6" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#5eead4" stopOpacity="1" />
            <stop offset="100%" stopColor="#14e0c6" stopOpacity="0.2" />
          </linearGradient>
          <filter id="ecgGlow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* Base line */}
        <line
          x1="0"
          y1="50"
          x2="1200"
          y2="50"
          stroke="rgba(20,224,198,0.1)"
          strokeWidth="1"
        />
        {/* ECG path */}
        <path
          d="M0,50 L150,50 L170,50 L180,20 L195,80 L210,50 L240,50 L260,50 L275,50 L285,15 L300,85 L315,50 L400,50 L420,50 L430,25 L445,75 L460,50 L500,50 L520,50 L530,50 L540,10 L555,90 L570,50 L650,50 L670,50 L680,30 L695,70 L710,50 L780,50 L800,50 L810,20 L825,80 L840,50 L900,50 L920,50 L930,50 L940,15 L955,85 L970,50 L1050,50 L1070,50 L1080,25 L1095,75 L1110,50 L1200,50"
          fill="none"
          stroke="url(#ecgGrad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#ecgGlow)"
          className="ecg-path"
          style={{
            strokeDasharray: '3000',
            strokeDashoffset: '3000',
            animation: 'ecgDraw 4s ease-in-out 0.5s forwards, ecgPulse 2.5s ease-in-out 4.5s infinite',
          }}
        />
      </svg>
    </div>
  );
}

export function TrustBar() {
  const containerRef = useBatchReveal<HTMLDivElement>();

  return (
    <section
      id="trust-bar"
      className="relative py-20 md:py-28 px-4 md:px-8 mesh-bg-2 grain overflow-hidden"
      aria-label="Hospital accreditations and statistics"
    >
      <div ref={containerRef} className="max-w-7xl mx-auto">
        {/* Accreditation badges */}
        <div className="reveal flex flex-wrap items-center justify-center gap-3 md:gap-4 mb-16">
          <span className="text-eyebrow text-slate-400 mr-2">
            Accredited &amp; Certified
          </span>
          {ACCREDITATIONS.map((badge) => (
            <span
              key={badge}
              className="rounded-full glass px-4 py-2 text-xs font-medium text-slate-200 border border-white/10"
            >
              {badge}
            </span>
          ))}
        </div>

        {/* ECG line */}
        <ECGLine />

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-16">
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
