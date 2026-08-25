'use client';

import { useBatchReveal } from '@/lib/use-reveal';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Activity,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  ArrowUp,
} from 'lucide-react';

const DEPARTMENTS_DIRECTORY = [
  { name: 'Cardiology', phone: '+1 (800) 555-1001', floor: 'Tower A · Floor 3' },
  { name: 'Neurology', phone: '+1 (800) 555-1002', floor: 'Tower A · Floor 4' },
  { name: 'Orthopedics', phone: '+1 (800) 555-1003', floor: 'Tower B · Floor 2' },
  { name: 'Oncology', phone: '+1 (800) 555-1004', floor: 'Tower C · Floor 5' },
  { name: 'Pediatrics', phone: '+1 (800) 555-1005', floor: 'Tower B · Floor 1' },
  { name: 'Emergency', phone: '+1 (800) 555-9111', floor: 'Ground Floor · 24×7' },
];

const CONTACT_INFO = [
  {
    icon: MapPin,
    label: 'Visit Us',
    value: '1200 Wellness Boulevard, Medical District, New York, NY 10001',
  },
  {
    icon: Phone,
    label: 'Call Us',
    value: '+1 (800) 555-9000',
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: 'care@cenametichospital.com',
  },
  {
    icon: Clock,
    label: 'OPD Hours',
    value: 'Mon–Sat: 8:00 AM – 8:00 PM · Emergency: 24×7',
  },
];

const FOOTER_LINKS = {
  Hospital: ['About Us', 'Leadership', 'Careers', 'News & Media', 'Awards'],
  Patients: ['Book Appointment', 'Patient Portal', 'Insurance', 'Billing', 'FAQs'],
  Services: ['Cardiology', 'Neurology', 'Oncology', 'Emergency', 'Health Check'],
  Resources: ['Blog', 'Health Library', 'Community', 'Research', 'Education'],
};

const SOCIAL_LINKS = [
  { icon: Facebook, label: 'Facebook' },
  { icon: Twitter, label: 'Twitter' },
  { icon: Instagram, label: 'Instagram' },
  { icon: Linkedin, label: 'LinkedIn' },
];

export function ContactFooter() {
  const containerRef = useBatchReveal<HTMLDivElement>();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="contact"
      className="relative pt-24 md:pt-32 px-4 md:px-8 mesh-bg-2 grain overflow-hidden"
      aria-label="Contact and Footer"
    >
      <div className="absolute top-0 left-1/3 w-[600px] h-[400px] rounded-full bg-teal-500/5 blur-[120px] pointer-events-none" />

      <div ref={containerRef} className="max-w-7xl mx-auto relative">
        {/* Contact header */}
        <div className="reveal text-center mb-16">
          <span className="text-eyebrow text-teal-400 inline-flex items-center gap-2">
            <span className="h-px w-8 bg-teal-500" />
            Get in Touch
            <span className="h-px w-8 bg-teal-500" />
          </span>
          <h2 className="font-display text-section-title text-white mt-6 max-w-3xl mx-auto">
            We&apos;re here when{' '}
            <span className="gradient-text">you need us.</span>
          </h2>
        </div>

        {/* Contact info cards */}
        <div className="reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {CONTACT_INFO.map((info) => {
            const Icon = info.icon;
            return (
              <div
                key={info.label}
                className="glass-card rounded-2xl p-6 flex flex-col gap-3"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/10 border border-teal-500/20">
                  <Icon className="h-5 w-5 text-teal-400" />
                </div>
                <div className="text-xs font-semibold text-teal-400 uppercase tracking-wider">
                  {info.label}
                </div>
                <div className="text-sm text-slate-300 leading-relaxed">
                  {info.value}
                </div>
              </div>
            );
          })}
        </div>

        {/* Map + Department directory */}
        <div className="reveal grid grid-cols-1 lg:grid-cols-2 gap-6 mb-20">
          {/* Map placeholder */}
          <div className="glass-card rounded-3xl overflow-hidden h-[360px] relative">
            <div className="absolute inset-0 mesh-bg">
              {/* Stylized map grid */}
              <svg
                className="w-full h-full opacity-30"
                viewBox="0 0 400 360"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <defs>
                  <pattern
                    id="mapGrid"
                    width="40"
                    height="40"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M40 0L0 0 0 40"
                      fill="none"
                      stroke="rgba(20,224,198,0.15)"
                      strokeWidth="0.5"
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#mapGrid)" />
                {/* Roads */}
                <path
                  d="M0 180 L400 180 M200 0 L200 360 M0 100 L400 220 M0 280 L400 120"
                  fill="none"
                  stroke="rgba(20,224,198,0.2)"
                  strokeWidth="2"
                />
                {/* Location pin */}
                <circle
                  cx="200"
                  cy="180"
                  r="8"
                  fill="#14e0c6"
                  opacity="0.8"
                >
                  <animate
                    attributeName="r"
                    values="8;20;8"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.8;0;0.8"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle cx="200" cy="180" r="6" fill="#14e0c6" />
              </svg>
            </div>
            <div className="absolute bottom-6 left-6 right-6 glass-strong rounded-2xl p-4">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-teal-400 flex-shrink-0" />
                <div>
                  <div className="text-sm font-semibold text-white">
                    Cenametic Hospital
                  </div>
                  <div className="text-xs text-slate-400">
                    1200 Wellness Boulevard, New York
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Department directory */}
          <div className="glass-card rounded-3xl p-6 md:p-8">
            <h3 className="font-display text-lg font-bold text-white mb-5">
              Department Directory
            </h3>
            <div className="flex flex-col gap-3">
              {DEPARTMENTS_DIRECTORY.map((dept) => (
                <div
                  key={dept.name}
                  className="flex items-center justify-between gap-4 rounded-xl bg-white/[0.02] border border-white/5 px-4 py-3 hover:border-teal-500/20 transition-all group"
                >
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-white">
                      {dept.name}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {dept.floor}
                    </div>
                  </div>
                  <a
                    href={`tel:${dept.phone.replace(/\s/g, '')}`}
                    className="flex items-center gap-2 text-sm text-teal-400 hover:text-teal-300 transition-colors flex-shrink-0"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{dept.phone}</span>
                    <span className="sm:hidden">Call</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative border-t border-white/5 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-0">
          {/* Large brand wordmark */}
          <div className="reveal mb-16 text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl gradient-teal shadow-lg shadow-teal-500/20">
                <Activity className="h-7 w-7 text-navy-900" strokeWidth={2.5} />
              </div>
            </div>
            <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white/10 select-none">
              CENAMETIC
            </h2>
            <p className="text-sm text-slate-500 mt-4 max-w-md mx-auto">
              Multi-specialty healthcare, delivered with cinematic precision.
              Your health, our promise.
            </p>
          </div>

          {/* Footer links */}
          <div className="reveal grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {Object.entries(FOOTER_LINKS).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-xs font-semibold text-teal-400 uppercase tracking-wider mb-4">
                  {category}
                </h4>
                <ul className="flex flex-col gap-2.5">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-slate-400 hover:text-white transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="reveal flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-white/5">
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
              <p className="text-xs text-slate-500">
                &copy; 2026 Cenametic Hospital. All rights reserved.
              </p>
              <div className="flex gap-4 text-xs text-slate-500">
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  HIPAA Notice
                </a>
              </div>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href="#"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full glass border border-white/10 text-slate-400 hover:text-teal-400 hover:border-teal-500/30 transition-all"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Back to top */}
          <div className="flex justify-center mt-8">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-teal-400 transition-colors group"
              aria-label="Back to top"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full glass border border-white/10 group-hover:border-teal-500/30 transition-all">
                <ArrowUp className="h-4 w-4" />
              </span>
              Back to top
            </button>
          </div>
        </div>
      </footer>
    </section>
  );
}
