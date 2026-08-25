'use client';

import { useBatchReveal } from '@/lib/use-reveal';
import { Check, Shield, HeartPulse, Sparkles, ArrowRight } from 'lucide-react';

const PACKAGES = [
  {
    name: 'Essential Care',
    price: '$299',
    period: '/year',
    icon: Shield,
    description: 'Preventive health screening for individuals',
    features: [
      'Annual full-body health check',
      'Basic blood panel & ECG',
      'Consultation with general physician',
      'Digital health records access',
      'Priority appointment booking',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Family Wellness',
    price: '$699',
    period: '/year',
    icon: HeartPulse,
    description: 'Comprehensive coverage for the whole family',
    features: [
      'Everything in Essential Care',
      'Coverage for up to 4 family members',
      'Specialist consultations (2 per year)',
      'Pediatric & geriatric screenings',
      'Free home sample collection',
      '24×7 telemedicine support',
    ],
    cta: 'Choose Family',
    popular: true,
  },
  {
    name: 'Premium Lifecare',
    price: '$1,499',
    period: '/year',
    icon: Sparkles,
    description: 'Unlimited access for comprehensive care',
    features: [
      'Everything in Family Wellness',
      'Unlimited specialist consultations',
      'Advanced imaging (MRI, CT, PET)',
      'Dedicated care manager',
      'Worldwide emergency evacuation',
      'Annual dental & vision check',
    ],
    cta: 'Go Premium',
    popular: false,
  },
];

const INSURERS = [
  'BlueCross BlueShield',
  'Aetna',
  'Cigna',
  'UnitedHealth',
  'Humana',
  'MetLife',
  'Allianz Care',
];

function PackageCard({
  pkg,
  index,
}: {
  pkg: (typeof PACKAGES)[number];
  index: number;
}) {
  const Icon = pkg.icon;

  return (
    <div
      className={`reveal group relative rounded-3xl p-8 transition-all duration-500 ${
        pkg.popular
          ? 'glass-strong border-2 border-teal-500/30 md:-translate-y-4'
          : 'glass-card'
      } hover:-translate-y-2`}
      data-reveal-delay={index * 120}
    >
      {/* Popular badge */}
      {pkg.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="gradient-teal rounded-full px-4 py-1.5 text-xs font-bold text-navy-900 shadow-lg shadow-teal-500/30">
            Most Popular
          </span>
        </div>
      )}

      {/* Icon */}
      <div
        className={`flex h-14 w-14 items-center justify-center rounded-2xl mb-6 transition-all duration-500 ${
          pkg.popular
            ? 'gradient-teal shadow-lg shadow-teal-500/20'
            : 'glass border border-white/10'
        }`}
      >
        <Icon
          className={`h-7 w-7 ${pkg.popular ? 'text-navy-900' : 'text-teal-400'}`}
        />
      </div>

      {/* Name & description */}
      <h3 className="font-display text-2xl font-bold text-white mb-2">
        {pkg.name}
      </h3>
      <p className="text-sm text-slate-400 mb-6">{pkg.description}</p>

      {/* Price */}
      <div className="flex items-baseline gap-1 mb-8">
        <span className="font-display text-4xl font-bold text-white">
          {pkg.price}
        </span>
        <span className="text-sm text-slate-400">{pkg.period}</span>
      </div>

      {/* Features */}
      <ul className="flex flex-col gap-3.5 mb-8">
        {pkg.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
            <div
              className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full mt-0.5 ${
                pkg.popular
                  ? 'bg-teal-500/20 border border-teal-500/30'
                  : 'bg-white/5 border border-white/10'
              }`}
            >
              <Check className="h-3 w-3 text-teal-400" strokeWidth={3} />
            </div>
            {feature}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a
        href="#booking"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
        }}
        className={`flex items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold transition-all duration-300 ${
          pkg.popular
            ? 'gradient-teal text-navy-900 shadow-lg shadow-teal-500/20 hover:shadow-teal-500/40'
            : 'glass border border-white/10 text-white hover:border-teal-500/30'
        }`}
      >
        {pkg.cta}
        <ArrowRight className="h-4 w-4" />
      </a>
    </div>
  );
}

export function InsurancePackages() {
  const containerRef = useBatchReveal<HTMLDivElement>();

  return (
    <section
      id="insurance"
      className="relative py-24 md:py-32 px-4 md:px-8 mesh-bg grain overflow-hidden"
      aria-label="Insurance and Health Packages"
    >
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full bg-teal-500/5 blur-[120px] pointer-events-none" />

      <div ref={containerRef} className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="reveal text-center mb-16">
          <span className="text-eyebrow text-teal-400 inline-flex items-center gap-2">
            <span className="h-px w-8 bg-teal-500" />
            Insurance &amp; Health Packages
            <span className="h-px w-8 bg-teal-500" />
          </span>
          <h2 className="font-display text-section-title text-white mt-6 max-w-3xl mx-auto">
            Plans designed for{' '}
            <span className="gradient-text">every stage of life.</span>
          </h2>
          <p className="text-slate-400 text-lg mt-6 max-w-2xl mx-auto">
            Transparent pricing, no hidden fees. We partner with all major
            insurers and offer flexible self-pay packages.
          </p>
        </div>

        {/* Package cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-20">
          {PACKAGES.map((pkg, i) => (
            <PackageCard key={pkg.name} pkg={pkg} index={i} />
          ))}
        </div>

        {/* Insurer logos strip */}
        <div className="reveal">
          <p className="text-center text-eyebrow text-slate-400 mb-6">
            Insurance Partners Accepted
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
            {INSURERS.map((insurer) => (
              <span
                key={insurer}
                className="rounded-xl glass px-5 py-2.5 text-sm font-medium text-slate-300 border border-white/5 hover:border-teal-500/20 hover:text-white transition-all"
              >
                {insurer}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
