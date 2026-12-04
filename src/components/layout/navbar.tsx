'use client';

import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { NAV_ITEMS, PROFILE } from '@/data/profile';
import { useActiveSection } from '@/hooks/use-active-section';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { cn } from '@/lib/utils';
import { MOTION_EASE } from '@/styles/design-tokens';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS, 'home');
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <motion.header
      initial={reducedMotion ? false : { y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: reducedMotion ? 0 : 0.55, ease: MOTION_EASE }}
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-all duration-300',
        scrolled
          ? 'border-b border-slate-800/80 bg-[#05070d]/85 py-3 shadow-[0_12px_40px_-20px_rgba(2,6,23,0.95)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent py-4',
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          className="group flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          aria-label="Aman Gupta — Back to top"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-gradient-to-br from-blue-500/20 via-slate-900 to-violet-500/20 font-display text-sm font-bold tracking-wider text-white shadow-[0_0_24px_-6px_rgba(34,211,238,0.5)] transition-transform duration-200 group-hover:scale-105">
            {PROFILE.initials}
          </span>
          <div className="hidden sm:block">
            <span className="block font-display text-sm font-semibold tracking-tight text-white">
              {PROFILE.name}
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
              SWE • GenAI
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={cn(
                  'relative rounded-lg px-3 py-2 text-xs font-medium tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 xl:text-sm',
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100',
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 32,
                      duration: reducedMotion ? 0 : undefined,
                    }}
                    className="absolute inset-0 -z-10 rounded-lg border border-cyan-400/30 bg-slate-800/75 shadow-[0_0_18px_-6px_rgba(34,211,238,0.4)]"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeDownloadName}
            className="inline-flex h-9 items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-3.5 text-xs font-medium text-cyan-200 transition-all hover:border-cyan-300/60 hover:bg-cyan-400/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:h-10 sm:px-4 sm:text-sm"
          >
            <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-200 transition-colors hover:border-slate-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.25, ease: MOTION_EASE }}
            className="overflow-hidden border-t border-slate-800/80 bg-[#060913]/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2 px-4 py-4 sm:px-6">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={handleNavClick}
                    className={cn(
                      'flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'border-cyan-400/40 bg-cyan-400/10 text-white'
                        : 'border-slate-800/70 bg-slate-900/40 text-slate-300 hover:border-slate-700 hover:text-white',
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
