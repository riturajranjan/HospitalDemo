'use client';

import { useState, useMemo } from 'react';
import { useBatchReveal } from '@/lib/use-reveal';
import { GraduationCap, ArrowUpRight, Stethoscope } from 'lucide-react';

const DOCTORS = [
  {
    name: 'Dr. Aanya Sharma',
    specialty: 'Cardiology',
    experience: 22,
    education: 'MD Cardiology, AIIMS',
    image:
      'https://images.pexels.com/photos/32115905/pexels-photo-32115905.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Dr. Marcus Chen',
    specialty: 'Neurology',
    experience: 18,
    education: 'MD Neurology, Johns Hopkins',
    image:
      'https://images.pexels.com/photos/5531446/pexels-photo-5531446.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Dr. Priya Nair',
    specialty: 'Oncology',
    experience: 15,
    education: 'DM Oncology, Tata Memorial',
    image:
      'https://images.pexels.com/photos/16552437/pexels-photo-16552437.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Dr. James Okonkwo',
    specialty: 'Orthopedics',
    experience: 20,
    education: 'MS Ortho, Royal College London',
    image:
      'https://images.pexels.com/photos/18788957/pexels-photo-18788957.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Dr. Sofia Reyes',
    specialty: 'Pediatrics',
    experience: 12,
    education: 'MD Pediatrics, Stanford',
    image:
      'https://images.pexels.com/photos/33067699/pexels-photo-33067699.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Dr. Robert Kim',
    specialty: 'Emergency',
    experience: 16,
    education: 'MD Emergency Med, UCLA',
    image:
      'https://images.pexels.com/photos/29995617/pexels-photo-29995617.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Dr. Elena Volkov',
    specialty: 'Cardiology',
    experience: 14,
    education: 'MD Cardiology, Karolinska',
    image:
      'https://images.pexels.com/photos/15752232/pexels-photo-15752232.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Dr. Vikram Mehta',
    specialty: 'Neurology',
    experience: 19,
    education: 'MCh Neurosurgery, NIMHANS',
    image:
      'https://images.pexels.com/photos/6129573/pexels-photo-6129573.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

const FILTERS = [
  'All',
  'Cardiology',
  'Neurology',
  'Oncology',
  'Orthopedics',
  'Pediatrics',
  'Emergency',
];

function DoctorCard({
  doctor,
  index,
}: {
  doctor: (typeof DOCTORS)[number];
  index: number;
}) {
  return (
    <div
      className="reveal group relative rounded-2xl overflow-hidden glass-card"
      data-reveal-delay={(index % 3) * 100}
    >
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={doctor.image}
          alt={`${doctor.name}, ${doctor.specialty} specialist`}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/40 to-transparent" />

        {/* Hover reveal info */}
        <div className="absolute inset-x-0 bottom-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
          <div className="flex items-center gap-2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <span className="rounded-full bg-teal-500/20 border border-teal-500/30 px-3 py-1 text-xs font-medium text-teal-400">
              {doctor.specialty}
            </span>
          </div>
          <h3 className="font-display text-lg font-bold text-white">
            {doctor.name}
          </h3>

          {/* Details revealed on hover */}
          <div className="overflow-hidden max-h-0 group-hover:max-h-32 transition-all duration-500">
            <div className="flex items-center gap-2 mt-3 text-sm text-slate-300">
              <Stethoscope className="h-4 w-4 text-teal-400 flex-shrink-0" />
              <span>{doctor.experience} years experience</span>
            </div>
            <div className="flex items-center gap-2 mt-2 text-sm text-slate-300">
              <GraduationCap className="h-4 w-4 text-teal-400 flex-shrink-0" />
              <span className="truncate">{doctor.education}</span>
            </div>
          </div>

          {/* Profile link */}
          <a
            href="#booking"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-teal-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          >
            View profile
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function OurDoctors() {
  const [filter, setFilter] = useState('All');
  const containerRef = useBatchReveal<HTMLDivElement>();

  const filtered = useMemo(() => {
    if (filter === 'All') return DOCTORS;
    return DOCTORS.filter((d) => d.specialty === filter);
  }, [filter]);

  return (
    <section
      id="doctors"
      className="relative py-24 md:py-32 px-4 md:px-8 mesh-bg grain overflow-hidden"
      aria-label="Our Doctors"
    >
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-teal-500/5 blur-[100px] pointer-events-none" />

      <div ref={containerRef} className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-eyebrow text-teal-400 inline-flex items-center gap-2">
              <span className="h-px w-8 bg-teal-500" />
              Our Doctors
            </span>
            <h2 className="font-display text-section-title text-white mt-6 max-w-2xl">
              Specialists who{' '}
              <span className="gradient-text">listen first.</span>
            </h2>
            <p className="text-slate-400 text-lg mt-4 max-w-xl">
              Fellowship-trained, board-certified, and deeply human. Meet the
              people behind your care.
            </p>
          </div>
        </div>

        {/* Filter pills */}
        <div className="reveal flex flex-wrap gap-2.5 mb-10">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                filter === f
                  ? 'gradient-teal text-navy-900 shadow-lg shadow-teal-500/20'
                  : 'glass text-slate-300 hover:text-white border border-white/10 hover:border-teal-500/30'
              }`}
              aria-pressed={filter === f}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Doctor grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
          {filtered.map((doctor, i) => (
            <DoctorCard key={doctor.name} doctor={doctor} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
