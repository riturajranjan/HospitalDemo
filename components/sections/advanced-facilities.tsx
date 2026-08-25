'use client';

import { useRef, useEffect, useState } from 'react';
import { useBatchReveal } from '@/lib/use-reveal';
import { Microscope, Monitor, Activity, FlaskConical } from 'lucide-react';

const FACILITIES = [
  {
    title: 'Level-III ICU',
    description:
      '24 intensive care beds with advanced ventilators, continuous renal replacement therapy, and 1:1 nurse-to-patient ratio.',
    image:
      'https://images.pexels.com/photos/30797638/pexels-photo-30797638.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: Activity,
    stat: '24 beds',
  },
  {
    title: 'Modular Operation Theaters',
    description:
      '12 laminar-flow modular OTs with HEPA filtration, robotic-assisted surgery suites, and integrated imaging.',
    image:
      'https://images.pexels.com/photos/17092745/pexels-photo-17092745.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: Monitor,
    stat: '12 theaters',
  },
  {
    title: 'MRI & CT Imaging',
    description:
      '3T MRI, 256-slice CT, digital mammography, and a fully digital PACS radiology workflow with AI-assisted reporting.',
    image:
      'https://images.pexels.com/photos/13176356/pexels-photo-13176356.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: Monitor,
    stat: '3T MRI',
  },
  {
    title: 'Advanced Diagnostics Lab',
    description:
      'NABL-accredited labs with molecular diagnostics, histopathology, genomics, and rapid-turnaround automated analyzers.',
    image:
      'https://images.pexels.com/photos/4483340/pexels-photo-4483340.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: FlaskConical,
    stat: 'NABL accredited',
  },
];

function ParallaxImage({
  facility,
  index,
}: {
  facility: (typeof FACILITIES)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      if (rect.top < windowHeight && rect.bottom > 0) {
        const progress = (windowHeight - rect.top) / (windowHeight + rect.height);
        setOffset((progress - 0.5) * 40);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const Icon = facility.icon;

  return (
    <div
      ref={ref}
      className="reveal group relative rounded-3xl overflow-hidden glass-card"
      data-reveal-delay={(index % 2) * 120}
    >
      {/* Parallax image */}
      <div className="relative aspect-[16/10] md:aspect-[16/9] overflow-hidden">
        <div
          className="absolute inset-0 scale-110"
          style={{
            transform: `translateY(${offset}px) scale(1.1)`,
            transition: 'transform 0.1s linear',
          }}
        >
          <img
            src={facility.image}
            alt={facility.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/20 border border-teal-500/30">
            <Icon className="h-5 w-5 text-teal-400" />
          </div>
          <span className="text-xs font-semibold text-teal-400 uppercase tracking-wider">
            {facility.stat}
          </span>
        </div>
        <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-2">
          {facility.title}
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed max-w-lg">
          {facility.description}
        </p>
      </div>
    </div>
  );
}

export function AdvancedFacilities() {
  const containerRef = useBatchReveal<HTMLDivElement>();

  return (
    <section
      id="facilities"
      className="relative py-24 md:py-32 px-4 md:px-8 mesh-bg-2 grain overflow-hidden"
      aria-label="Advanced Facilities"
    >
      <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] rounded-full bg-teal-500/5 blur-[120px] pointer-events-none" />

      <div ref={containerRef} className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="reveal text-center mb-16">
          <span className="text-eyebrow text-teal-400 inline-flex items-center gap-2">
            <span className="h-px w-8 bg-teal-500" />
            Advanced Facilities
            <span className="h-px w-8 bg-teal-500" />
          </span>
          <h2 className="font-display text-section-title text-white mt-6 max-w-3xl mx-auto">
            Technology that works{' '}
            <span className="gradient-text">while you heal.</span>
          </h2>
          <p className="text-slate-400 text-lg mt-6 max-w-2xl mx-auto">
            Every instrument in our facility is chosen for one reason: to give
            your physician the clearest picture and the steadiest hand.
          </p>
        </div>

        {/* Alternating layout grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {FACILITIES.map((facility, i) => (
            <ParallaxImage key={facility.title} facility={facility} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
