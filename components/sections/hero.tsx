'use client';

import { useEffect, useRef, useState, lazy, Suspense } from 'react';
import { Calendar, ChevronDown, Play } from 'lucide-react';
import { MagneticButton } from '@/components/providers/magnetic-button';

const HeroScene3D = lazy(() =>
  import('@/components/three/hero-scene-3d').then((m) => ({
    default: m.HeroScene3D,
  }))
);

const HEADLINE_LINES = [
  'Where Healing',
  'Meets Precision',
];

export function Hero() {
  const [mounted, setMounted] = useState(false);
  const [show3D, setShow3D] = useState(false);
  const headlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);

    // Only load 3D on capable devices
    const isMobile = window.innerWidth < 768;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!isMobile && !prefersReducedMotion) {
      setShow3D(true);
    }
  }, []);

  // Masked line-by-line stagger reveal
  useEffect(() => {
    if (!mounted) return;
    const lines = headlineRef.current?.querySelectorAll('.headline-line');
    if (!lines) return;

    lines.forEach((line, i) => {
      const inner = line.querySelector('.headline-inner') as HTMLElement;
      if (inner) {
        inner.style.transition = `transform 1s cubic-bezier(0.16, 1, 0.3, 1) ${i * 200 + 300}ms`;
        requestAnimationFrame(() => {
          inner.style.transform = 'translateY(0)';
        });
      }
    });
  }, [mounted]);

  const scrollToNext = () => {
    const el = document.querySelector('#trust-bar');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden mesh-bg grain"
      aria-label="Cenametic Hospital — Where healing meets precision"
    >
      {/* 3D Scene / Mobile fallback */}
      <div className="absolute inset-0 z-0">
        {show3D ? (
          <Suspense fallback={<HeroFallback />}>
            <HeroScene3D />
          </Suspense>
        ) : (
          <HeroFallback />
        )}
      </div>

      {/* Gradient overlays for text legibility */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-navy-900/60 via-navy-900/30 to-navy-900 pointer-events-none" />
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-navy-900/70 via-transparent to-navy-900/40 pointer-events-none" />

      {/* Content */}
      <div className="relative z-20 flex min-h-screen flex-col justify-center px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <div
            className="flex items-center gap-3 mb-8 opacity-0"
            style={{
              animation: mounted
                ? 'fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s forwards'
                : 'none',
            }}
          >
            <span className="h-px w-12 bg-teal-500" />
            <span className="text-eyebrow text-teal-400">
              Multi-Specialty Hospital · Est. 1998
            </span>
          </div>

          {/* Headline with masked line reveal */}
          <h1
            ref={headlineRef}
            className="font-display text-hero text-white mb-8"
          >
            {HEADLINE_LINES.map((line, i) => (
              <span
                key={i}
                className="headline-line block overflow-hidden"
                style={{ padding: '0.05em 0' }}
              >
                <span
                  className="headline-inner block"
                  style={{ transform: 'translateY(110%)' }}
                >
                  {i === 1 ? (
                    <span className="gradient-text">{line}</span>
                  ) : (
                    line
                  )}
                </span>
              </span>
            ))}
          </h1>

          {/* Subheadline */}
          <p
            className="font-body text-lg md:text-xl text-slate-300 max-w-2xl mb-10 leading-relaxed opacity-0"
            style={{
              animation: mounted
                ? 'fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.8s forwards'
                : 'none',
            }}
          >
            A 600-bed multi-specialty center combining world-class physicians,
            advanced technology, and compassionate care — delivering outcomes
            you can trust, with precision you can feel.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row gap-4 opacity-0"
            style={{
              animation: mounted
                ? 'fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 1s forwards'
                : 'none',
            }}
          >
            <MagneticButton
              className="animated-border rounded-full px-8 py-4 text-base font-semibold text-teal-400 shadow-lg shadow-teal-500/10"
              ariaLabel="Book an appointment"
              onClick={() =>
                document
                  .querySelector('#booking')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              <span className="flex items-center gap-2.5">
                <Calendar className="h-5 w-5" />
                Book an Appointment
              </span>
            </MagneticButton>

            <MagneticButton
              className="rounded-full px-8 py-4 text-base font-semibold text-white glass border border-white/10 hover:border-white/20"
              ariaLabel="Watch hospital tour"
              onClick={() => {}}
            >
              <span className="flex items-center gap-2.5">
                <Play className="h-5 w-5 text-teal-400" />
                Watch Hospital Tour
              </span>
            </MagneticButton>
          </div>

          {/* Quick stats strip */}
          <div
            className="mt-16 flex flex-wrap gap-x-12 gap-y-6 opacity-0"
            style={{
              animation: mounted
                ? 'fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 1.2s forwards'
                : 'none',
            }}
          >
            {[
              { label: 'Beds', value: '600+' },
              { label: 'Specialties', value: '24' },
              { label: 'Doctors', value: '180+' },
              { label: 'Years of Trust', value: '27' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-3xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-slate-400 hover:text-teal-400 transition-colors group"
        aria-label="Scroll to explore"
      >
        <span className="text-xs font-medium tracking-widest uppercase">
          Explore
        </span>
        <ChevronDown className="h-5 w-5 animate-bounce group-hover:animate-none" />
      </button>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}

/**
 * Mobile / reduced-motion fallback: animated gradient poster.
 */
function HeroFallback() {
  return (
    <div className="absolute inset-0 mesh-bg">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-64 h-64 md:w-96 md:h-96">
          {/* Pulsing gradient orb */}
          <div
            className="absolute inset-0 rounded-full blur-3xl opacity-40 animate-pulse-glow"
            style={{
              background:
                'radial-gradient(circle, rgba(20,224,198,0.4) 0%, rgba(94,234,212,0.2) 50%, transparent 70%)',
            }}
          />
          {/* DNA-like rings */}
          <div className="absolute inset-0 flex items-center justify-center">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="absolute rounded-full border border-teal-500/20 animate-float"
                style={{
                  width: `${(i + 1) * 33}%`,
                  height: `${(i + 1) * 33}%`,
                  animationDelay: `${i * 0.5}s`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
