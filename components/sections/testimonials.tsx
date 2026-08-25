'use client';

import { useState, useEffect, useCallback } from 'react';
import { useBatchReveal } from '@/lib/use-reveal';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Rajesh Khanna',
    role: 'Cardiac Bypass Patient',
    image:
      'https://images.pexels.com/photos/35681211/pexels-photo-35681211.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    rating: 5,
    quote:
      'From the moment I walked in for my consultation to the day I was discharged, every single person at Cenametic made me feel like I was their only patient. The cardiac team saved my life, and the recovery support has been extraordinary.',
  },
  {
    name: 'Maria Santos',
    role: 'Oncology Survivor',
    image:
      'https://images.pexels.com/photos/16869444/pexels-photo-16869444.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    rating: 5,
    quote:
      'When I was diagnosed with cancer, I was terrified. The oncology team at Cenametic didn&apos;t just treat my disease — they treated me as a person. Three years cancer-free now, and I still get follow-up calls from my care team.',
  },
  {
    name: 'David Okoro',
    role: 'Knee Replacement Patient',
    image:
      'https://images.pexels.com/photos/6102841/pexels-photo-6102841.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    rating: 5,
    quote:
      'I was back on the hiking trail six weeks after my robotic knee replacement. The precision of the surgery and the quality of the physiotherapy program exceeded every expectation I had. Cenametic gave me my mobility back.',
  },
  {
    name: 'Aisha Patel',
    role: 'Pediatric Parent',
    image:
      'https://images.pexels.com/photos/35490803/pexels-photo-35490803.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    rating: 5,
    quote:
      'When my daughter needed emergency surgery at 3 AM, the pediatric and trauma teams were ready. They explained everything to us, kept us calm, and treated our daughter with such gentleness. We will never forget what they did for our family.',
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useBatchReveal<HTMLDivElement>();

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  // Auto-play
  useEffect(() => {
    if (isPaused) return;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const interval = setInterval(next, 6000);
    return () => clearInterval(interval);
  }, [next, isPaused]);

  return (
    <section
      className="relative py-24 md:py-32 px-4 md:px-8 mesh-bg-2 grain overflow-hidden"
      aria-label="Patient Testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-teal-500/5 blur-[120px] pointer-events-none" />

      <div ref={containerRef} className="max-w-5xl mx-auto relative">
        {/* Header */}
        <div className="reveal text-center mb-16">
          <span className="text-eyebrow text-teal-400 inline-flex items-center gap-2">
            <span className="h-px w-8 bg-teal-500" />
            Patient Stories
            <span className="h-px w-8 bg-teal-500" />
          </span>
          <h2 className="font-display text-section-title text-white mt-6 max-w-3xl mx-auto">
            Care that{' '}
            <span className="gradient-text">stays with you.</span>
          </h2>
        </div>

        {/* Slider */}
        <div className="reveal relative">
          {/* Quote icon decoration */}
          <Quote className="absolute -top-6 left-0 h-20 w-20 text-teal-500/10 -scale-x-100" />

          {/* Slides */}
          <div className="relative overflow-hidden rounded-3xl">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {TESTIMONIALS.map((testimonial, i) => (
                <div
                  key={testimonial.name}
                  className="w-full flex-shrink-0 px-1"
                >
                  <div
                    className={`glass-card rounded-3xl p-8 md:p-12 transition-all duration-500 ${
                      i === current
                        ? 'opacity-100 blur-none'
                        : 'opacity-40 blur-sm'
                    }`}
                  >
                    {/* Rating */}
                    <div className="flex gap-1 mb-6">
                      {Array.from({ length: testimonial.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-5 w-5 fill-teal-400 text-teal-400"
                        />
                      ))}
                    </div>

                    {/* Quote */}
                    <blockquote className="font-body text-lg md:text-2xl text-slate-100 leading-relaxed mb-8">
                      &ldquo;{testimonial.quote}&rdquo;
                    </blockquote>

                    {/* Author */}
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="h-14 w-14 rounded-full object-cover ring-2 ring-teal-500/30"
                          loading="lazy"
                        />
                      </div>
                      <div>
                        <div className="font-display font-bold text-white">
                          {testimonial.name}
                        </div>
                        <div className="text-sm text-teal-400">
                          {testimonial.role}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current
                      ? 'w-8 bg-teal-500'
                      : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-3">
              <button
                onClick={prev}
                className="flex h-11 w-11 items-center justify-center rounded-full glass border border-white/10 text-white hover:border-teal-500/30 hover:text-teal-400 transition-all"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={next}
                className="flex h-11 w-11 items-center justify-center rounded-full glass border border-white/10 text-white hover:border-teal-500/30 hover:text-teal-400 transition-all"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
