'use client';

import { IMPACT_STATS } from '@/data/stats';
import { AnimatedCounter } from '@/components/animations/animated-counter';
import { Reveal } from '@/components/animations/reveal';
import { cn } from '@/lib/utils';

const ACCENT_STYLES = {
  blue: {
    bar: 'from-blue-500 to-cyan-400',
    glow: 'group-hover:shadow-[0_20px_50px_-24px_rgba(59,130,246,0.45)]',
    text: 'text-blue-300',
  },
  cyan: {
    bar: 'from-cyan-400 to-teal-300',
    glow: 'group-hover:shadow-[0_20px_50px_-24px_rgba(34,211,238,0.45)]',
    text: 'text-cyan-300',
  },
  violet: {
    bar: 'from-violet-500 to-indigo-400',
    glow: 'group-hover:shadow-[0_20px_50px_-24px_rgba(139,92,246,0.45)]',
    text: 'text-violet-300',
  },
} as const;

export function ImpactStatsSection() {
  return (
    <section aria-label="Verified impact and statistics" className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
              Verified Engineering &amp; Competitive Telemetry
            </p>
            <span className="font-mono text-[11px] text-slate-500">
              Academic &amp; milestone figures (static verified records)
            </span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_STATS.map((stat, index) => {
            const accent = ACCENT_STYLES[stat.accent];
            return (
              <Reveal key={stat.id} delay={index * 0.04}>
                <div
                  className={cn(
                    'glass-panel glass-panel-hover group relative overflow-hidden rounded-2xl p-5',
                    accent.glow,
                  )}
                >
                  <div
                    className={cn(
                      'absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r opacity-75 transition-opacity group-hover:opacity-100',
                      accent.bar,
                    )}
                  />
                  <div className="font-display text-3xl font-bold tracking-tight text-white sm:text-[2rem]">
                    <AnimatedCounter
                      value={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                    />
                  </div>
                  <p className={cn('mt-2 text-sm font-semibold', accent.text)}>{stat.label}</p>
                  <p className="mt-1 text-xs text-slate-400">{stat.sublabel}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
