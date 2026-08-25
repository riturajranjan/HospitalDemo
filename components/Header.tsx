"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Menu, X, Siren, Stethoscope, Calendar } from "lucide-react";
import { nav } from "@/lib/data";
import { Magnetic } from "./Motion";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 px-4 pt-3 sm:px-6"
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full transition-all duration-500 ${
            scrolled
              ? "border border-eucalyptus/20 bg-botanical/85 py-2 px-3 shadow-[0_14px_34px_rgba(5,26,22,0.26)] backdrop-blur-xl sm:px-4 gap-2"
              : "border border-eucalyptus/[0.18] bg-botanical/[0.78] py-3 px-4 shadow-[0_14px_34px_rgba(5,26,22,0.22)] backdrop-blur-xl sm:px-6 gap-4"
          }`}
        >
          {/* Logo */}
          <a
            href="#"
            data-cursor=""
            className="flex items-center gap-2.5 shrink-0"
          >
            <span className="relative grid h-9 w-9 place-items-center rounded-2xl bg-ivory text-botanical">
              <span className="absolute inset-0 rounded-2xl bg-eucalyptus/35 blur-md" />
              <svg viewBox="0 0 24 24" className="relative h-5 w-5" fill="none">
                <path
                  d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="hidden sm:block">
              <span className="block text-[14px] font-semibold uppercase leading-none tracking-[0.12em] text-ivory">
                Mirevael
              </span>
              <span className="block text-[10px] uppercase tracking-[0.18em] text-muted">
                Hospital
              </span>
            </span>
          </a>

          {/* Center floating nav rail */}
          <nav
            className={`hidden items-center gap-1 rounded-full border border-eucalyptus/15 bg-black/10 px-2 py-1.5 transition-all duration-500 lg:flex ${
              scrolled ? "scale-95" : "scale-100"
            }`}
          >
            {nav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                data-cursor=""
                className="relative rounded-full px-4 py-1.5 text-[13px] font-medium text-muted transition-colors hover:text-eucalyptus"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button
              data-cursor=""
              aria-label="Search"
              className="hidden h-9 w-9 place-items-center rounded-full border border-eucalyptus/15 bg-ivory/[0.07] text-ivory transition-all hover:border-eucalyptus/35 hover:bg-ivory/[0.1] sm:grid"
            >
              <Search className="h-4 w-4" />
            </button>
            <a
              href="#emergency"
              data-cursor=""
              className="hidden items-center gap-1.5 rounded-full border border-eucalyptus/15 bg-ivory/[0.07] px-3.5 py-2 text-[12px] font-semibold text-ivory transition-all hover:border-eucalyptus/35 hover:bg-ivory/[0.1] sm:flex"
            >
              <Siren className="h-3.5 w-3.5" />
              Emergency
            </a>
            <Magnetic strength={0.25}>
              <a
                href="#appointment"
                data-cursor="BOOK"
                className="flex items-center gap-1.5 rounded-full bg-ivory px-4 py-2.5 text-[13px] font-semibold text-botanical shadow-[0_8px_20px_rgba(5,26,22,0.24)] transition-all hover:bg-[#DDE8E1] active:scale-95"
              >
                <Calendar className="h-3.5 w-3.5" />
                Book Visit
              </a>
            </Magnetic>
            <button
              aria-label="Menu"
              onClick={() => setMenuOpen(true)}
              data-cursor=""
              className="grid h-9 w-9 place-items-center rounded-full border border-eucalyptus/15 bg-ivory/[0.07] text-ivory lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-botanical/95 backdrop-blur-md lg:hidden"
          >
            <div className="flex items-center justify-between p-6">
              <span className="text-lg font-semibold uppercase tracking-[0.12em] text-ivory">
                Mirevael
              </span>
              <button
                aria-label="Close"
                onClick={() => setMenuOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full border border-eucalyptus/20 bg-ivory/[0.08] text-ivory"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-col gap-2 px-6 pt-6">
              {nav.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="rounded-2xl border border-eucalyptus/15 bg-ivory/[0.07] px-5 py-4 text-lg font-medium text-ivory"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile bottom action dock */}
      <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 lg:hidden">
        <div className="mx-auto flex max-w-sm items-center justify-around rounded-full border border-eucalyptus/20 bg-botanical/85 py-2.5 px-3 shadow-[0_12px_30px_rgba(5,26,22,0.28)] backdrop-blur-xl">
          <a
            href="#emergency"
            data-cursor=""
            className="flex flex-col items-center gap-0.5 rounded-full px-4 py-1.5 text-[11px] font-semibold text-ivory"
          >
            <Siren className="h-4 w-4" />
            Emergency
          </a>
          <a
            href="#doctors"
            data-cursor=""
            className="flex flex-col items-center gap-0.5 rounded-full px-4 py-1.5 text-[11px] font-semibold text-ivory"
          >
            <Stethoscope className="h-4 w-4" />
            Doctor
          </a>
          <a
            href="#appointment"
            data-cursor=""
            className="flex items-center gap-1.5 rounded-full bg-ivory px-5 py-2 text-[12px] font-semibold text-botanical"
          >
            <Calendar className="h-3.5 w-3.5" />
            Book
          </a>
        </div>
      </div>
    </>
  );
}
