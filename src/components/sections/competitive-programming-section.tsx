'use client';

import { ArrowUpRight, Flame, Trophy } from 'lucide-react';
import { CODING_PROFILES } from '@/data/coding-profiles';
import { CodingProfile } from '@/types/portfolio';
import { SectionHeader } from '@/components/ui/section-header';
import { Badge } from '@/components/ui/badge';
import { PlatformMark } from '@/components/ui/social-icon';
import { AnimatedCounter } from '@/components/animations/animated-counter';
import { Reveal } from '@/components/animations/reveal';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const PROFILE_THEME: Record<
  CodingProfile['accent'],
  {
    border: string;
    glow: string;
    badge: 'amber' | 'cyan' | 'blue' | 'violet';
    metricColor: string;
  }
> = {
  amber: {
    border: 'hover:border-amber-400/45',
    glow: 'bg-amber-500/12',
    badge: 'amber',
    metricColor: 'text-amber-300',
  },
  cyan: {
    border: 'hover:border-cyan-400/45',
    glow: 'bg-cyan-500/12',
    badge: 'cyan',
    metricColor: 'text-cyan-300',
  },
  blue: {
    border: 'hover:border-blue-400/45',
    glow: 'bg-blue-500/12',
    badge: 'blue',
    metricColor: 'text-blue-300',
  },
  violet: {
    border: 'hover:border-violet-400/45',
    glow: 'bg-violet-500/12',
    badge: 'violet',
    metricColor: 'text-violet-300',
  },
};

export function CompetitiveProgrammingSection() {
  return (
    <section id="competitive-programming" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Competitive Programming"
          title="Algorithmic rigor under timed contest pressure."
          description="Consistent problem solving across graphs, dynamic programming, greedy optimization, and data structures — verified across competitive platforms."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {CODING_PROFILES.map((profile, idx) => {
            const theme = PROFILE_THEME[profile.accent];
            return (
              <Reveal key={profile.id} delay={idx * 0.08}>
                <div
                  className={cn(
                    'glass-panel relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6 transition-all duration-300 sm:p-8',
                    theme.border,
                  )}
                >
                  <div
                    aria-hidden="true"
                    className={cn(
                      'pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full blur-[95px]',
                      theme.glow,
                    )}
                  />

                  <div className="relative">
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-700/80 bg-slate-900/90 text-white">
                          <PlatformMark platform={profile.platform} className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-display text-2xl font-bold text-white">
                            {profile.platform}
                          </h3>
                          <p className="font-mono text-xs text-slate-400">@{profile.handle}</p>
                        </div>
                      </div>

                      <Badge variant={theme.badge}>
                        <Trophy className="h-3 w-3" aria-hidden="true" />
                        {profile.rankTitle}
                      </Badge>
                    </div>

                    {/* Core Metrics Grid */}
                    <div className="mt-7 grid grid-cols-2 gap-4">
                      <div className="rounded-2xl border border-slate-800/80 bg-slate-950/65 p-4">
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                          Maximum Rating
                        </p>
                        <p
                          className={cn(
                            'mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl',
                            theme.metricColor,
                          )}
                        >
                          <AnimatedCounter value={profile.maxRating} />
                        </p>
                      </div>

                      <div className="rounded-2xl border border-slate-800/80 bg-slate-950/65 p-4">
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                          Problems Solved
                        </p>
                        <p className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                          {profile.problemsSolved}
                        </p>
                      </div>
                    </div>

                    {/* Achievement Chips */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {profile.highlights.map((chip) => (
                        <span
                          key={chip}
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200"
                        >
                          <Flame className="h-3 w-3 text-cyan-400" aria-hidden="true" />
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer CTA */}
                  <div className="relative mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-5">
                    <span className="font-mono text-[11px] text-slate-500">
                      {profile.ratingNote}
                    </span>

                    <a
                      href={profile.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({ variant: 'secondary', size: 'sm' })}
                    >
                      <span>Visit Profile</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
