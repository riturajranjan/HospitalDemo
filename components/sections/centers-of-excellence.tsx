'use client';

import { useRef } from 'react';
import {
  Heart,
  Brain,
  Bone,
  ShieldPlus,
  Baby,
  Ambulance,
  ArrowUpRight,
} from 'lucide-react';
import { useBatchReveal } from '@/lib/use-reveal';

const CENTERS = [
  {
    icon: Heart,
    name: 'Cardiology',
    tagline: 'Heart & Vascular Institute',
    description:
      '24×7 cath lab, complex angioplasties, bypass surgery, and advanced heart-failure management.',
    stat: '15,000+ procedures',
    accent: 'from-rose-500/20 to-teal-500/5',
    iconColor: 'text-rose-400',
  },
  {
    icon: Brain,
    name: 'Neurology',
    tagline: 'Neurosciences & Stroke Unit',
    description:
      'Comprehensive stroke care, neurosurgery, epilepsy monitoring, and neuro-rehabilitation.',
    stat: '8,000+ neurosurgeries',
    accent: 'from-violet-500/20 to-teal-500/5',
    iconColor: 'text-violet-400',
  },
  {
    icon: Bone,
    name: 'Orthopedics',
    tagline: 'Bone & Joint Center',
    description:
      'Robotic joint replacement, sports medicine, spine surgery, and advanced physiotherapy.',
    stat: '12,000+ replacements',
    accent: 'from-amber-500/20 to-teal-500/5',
    iconColor: 'text-amber-400',
  },
  {
    icon: ShieldPlus,
    name: 'Oncology',
    tagline: 'Cancer Care Center',
    description:
      'Precision radiotherapy, medical & surgical oncology, and integrated cancer rehabilitation.',
    stat: '6,000+ survivors',
    accent: 'from-teal-500/20 to-teal-500/5',
    iconColor: 'text-teal-400',
  },
  {
    icon: Baby,
    name: 'Pediatrics',
    tagline: 'Child & Neonatal Care',
    description:
      'Level-III NICU, pediatric intensive care, immunization programs, and child wellness.',
    stat: '30,000+ children treated',
    accent: 'from-sky-500/20 to-teal-500/5',
    iconColor: 'text-sky-400',
  },
  {
    icon: Ambulance,
    name: 'Emergency & Trauma',
    tagline: '24×7 Trauma Center',
    description:
      'Level-I trauma center, air ambulance, rapid-response teams, and golden-hour protocols.',
    stat: '<8 min response time',
    accent: 'from-red-500/20 to-teal-500/5',
    iconColor: 'text-red-400',
  },
];

/**
 * 3D tilt card — tilts based on mouse position using CSS transforms.
 */
function TiltCard({
  center,
  index,
}: {
  center: (typeof CENTERS)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = ref.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    card.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`;
  };

  const handleLeave = () => {
    const card = ref.current;
    if (!card) return;
    card.style.transform =
      'perspective(1000px) rotateY(0) rotateX(0) translateY(0)';
  };

  const Icon = center.icon;

  return (
    <div
      ref={ref}
      className="reveal group relative"
      data-reveal-delay={index * 80}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)' }}
    >
      <div className="glass-card rounded-3xl p-7 h-full flex flex-col gap-5 relative overflow-hidden">
        {/* Gradient accent on hover */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${center.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
        />

        {/* Icon */}
        <div className="relative flex items-start justify-between">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl glass border border-white/10 group-hover:scale-110 group-hover:border-teal-500/30 transition-all duration-500">
            <Icon
              className={`h-7 w-7 ${center.iconColor} group-hover:scale-110 transition-transform duration-500`}
            />
          </div>
          <ArrowUpRight className="h-5 w-5 text-slate-500 group-hover:text-teal-400 group-hover:rotate-45 transition-all duration-500" />
        </div>

        {/* Content */}
        <div className="relative flex flex-col gap-2 flex-1">
          <div>
            <h3 className="font-display text-xl font-bold text-white">
              {center.name}
            </h3>
            <p className="text-xs text-teal-400 font-medium mt-0.5">
              {center.tagline}
            </p>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed mt-1">
            {center.description}
          </p>
        </div>

        {/* Stat footer */}
        <div className="relative flex items-center gap-2 pt-4 border-t border-white/5">
          <div className="h-1.5 w-1.5 rounded-full bg-teal-500 animate-pulse" />
          <span className="text-xs font-semibold text-slate-200">
            {center.stat}
          </span>
        </div>
      </div>
    </div>
  );
}

export function CentersOfExcellence() {
  const containerRef = useBatchReveal<HTMLDivElement>();

  return (
    <section
      id="centers"
      className="relative py-24 md:py-32 px-4 md:px-8 overflow-hidden"
      aria-label="Centers of Excellence"
    >
      {/* Background accent */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-teal-500/5 blur-[120px] pointer-events-none" />

      <div ref={containerRef} className="max-w-7xl mx-auto relative">
        {/* Section header */}
        <div className="reveal text-center mb-16 md:mb-20">
          <span className="text-eyebrow text-teal-400 inline-flex items-center gap-2">
            <span className="h-px w-8 bg-teal-500" />
            Centers of Excellence
            <span className="h-px w-8 bg-teal-500" />
          </span>
          <h2 className="font-display text-section-title text-white mt-6 max-w-3xl mx-auto">
            Six specialties.{' '}
            <span className="gradient-text">One standard.</span>
          </h2>
          <p className="text-slate-400 text-lg mt-6 max-w-2xl mx-auto">
            Each center is staffed by fellowship-trained specialists and
            equipped with technology that rivals the world&apos;s leading
            hospitals.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {CENTERS.map((center, i) => (
            <TiltCard key={center.name} center={center} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
