'use client';

import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS, PROFILE, SOCIAL_LINKS } from '@/data/profile';
import { SocialIcon } from '@/components/ui/social-icon';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-slate-800/80 bg-[#04060b] py-14">
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-48 max-w-3xl rounded-full bg-gradient-to-r from-blue-600/10 via-cyan-400/10 to-violet-600/10 blur-3xl animate-pulse-slow"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-start">
          {/* Identity */}
          <div className="max-w-md">
            <a href="#home" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-gradient-to-br from-blue-500/20 via-slate-900 to-violet-500/20 font-display text-sm font-bold text-white">
                {PROFILE.initials}
              </span>
              <div>
                <p className="font-display text-base font-semibold text-white">{PROFILE.name}</p>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                  MANIT Bhopal • 2023–2027
                </p>
              </div>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">{PROFILE.tagline}</p>
          </div>

          {/* Quick Navigation */}
          <div className="grid grid-cols-2 gap-x-10 gap-y-2.5 sm:grid-cols-4">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="text-sm text-slate-400 transition-colors hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Socials + Back to Top */}
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <div className="flex flex-wrap items-center gap-2.5">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-all hover:border-cyan-400/45 hover:bg-slate-800 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <SocialIcon platform={link.platform} className="h-4 w-4" />
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              Back to top
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800/70 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {currentYear} {PROFILE.name}. Crafted with Next.js, Three.js &amp; Motion.</p>
          <p className="font-mono text-[11px] text-slate-500">
            All metrics reflect verified snapshots &amp; academic records.
          </p>
        </div>
      </div>
    </footer>
  );
}
