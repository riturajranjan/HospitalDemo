'use client';

import { useEffect, useState } from 'react';
import { Menu, X, Phone, Activity, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { label: 'Centers of Excellence', href: '#centers' },
  { label: 'Our Doctors', href: '#doctors' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Patient Journey', href: '#journey' },
  { label: 'Insurance', href: '#insurance' },
  { label: 'Contact', href: '#contact' },
];

const EMERGENCY_NUMBER = '+1 (800) 555-9111';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled ? 'py-2' : 'py-4'
        )}
      >
        <nav
          className={cn(
            'mx-auto flex items-center justify-between px-4 md:px-8 transition-all duration-500',
            scrolled
              ? 'glass-strong rounded-full mx-4 md:mx-auto md:max-w-7xl py-2.5 px-4 md:px-6'
              : 'bg-transparent py-2 max-w-7xl'
          )}
          aria-label="Primary navigation"
        >
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex items-center gap-2.5 group"
            aria-label="Cenametic Hospital home"
          >
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl gradient-teal shadow-lg shadow-teal-500/20 transition-transform group-hover:scale-110">
              <Activity className="h-5 w-5 text-navy-900" strokeWidth={2.5} />
            </div>
            <span className="font-display text-lg font-bold tracking-tight text-white">
              Cenametic
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-sm font-medium text-slate-300 transition-colors hover:text-teal-400 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-teal-400 transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          {/* Right side actions */}
          <div className="flex items-center gap-3">
            {/* Emergency pill */}
            {/* <a
              href={`tel:${EMERGENCY_NUMBER.replace(/\s/g, '')}`}
              className="hidden sm:flex items-center gap-2 rounded-full bg-red-500/10 border border-red-500/30 px-3.5 py-2 text-sm font-semibold text-red-400 transition-all hover:bg-red-500/20 hover:border-red-500/50 animate-pulse-glow"
              aria-label={`Emergency 24×7 — call ${EMERGENCY_NUMBER}`}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
              </span>
              Emergency 24×7
              <span className="hidden md:inline text-red-300/80 font-normal">
                {EMERGENCY_NUMBER}
              </span>
            </a> */}

            {/* Book appointment CTA */}
            <a
              href="#booking"
              onClick={(e) => handleNavClick(e, '#booking')}
              className="hidden sm:inline-flex items-center gap-2 rounded-full gradient-teal px-5 py-2.5 text-sm font-semibold text-navy-900 shadow-lg shadow-teal-500/20 transition-all hover:shadow-teal-500/40 hover:scale-105"
            >
              <Calendar className="h-4 w-4" />
              Book Appointment
            </a>

            {/* Mobile menu toggle */}
            <button
              className="lg:hidden flex h-10 w-10 items-center justify-center rounded-xl glass text-white"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={cn(
          'fixed inset-0 z-40 lg:hidden transition-all duration-500',
          mobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        )}
      >
        <div
          className="absolute inset-0 bg-navy-950/80 backdrop-blur-xl"
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={cn(
            'absolute top-20 left-4 right-4 glass-strong rounded-3xl p-6 transition-all duration-500',
            mobileOpen ? 'translate-y-0' : '-translate-y-8'
          )}
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-teal-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-3">
            <a
              href={`tel:${EMERGENCY_NUMBER.replace(/\s/g, '')}`}
              className="flex items-center justify-center gap-2 rounded-full bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm font-semibold text-red-400"
            >
              <Phone className="h-4 w-4" />
              Emergency 24×7 — {EMERGENCY_NUMBER}
            </a>
            <a
              href="#booking"
              onClick={(e) => handleNavClick(e, '#booking')}
              className="flex items-center justify-center gap-2 rounded-full gradient-teal px-4 py-3 text-sm font-semibold text-navy-900"
            >
              <Calendar className="h-4 w-4" />
              Book Appointment
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
