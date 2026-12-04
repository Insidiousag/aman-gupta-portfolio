'use client';

import { Award, CheckCircle2, Handshake, Megaphone, Sparkles, TrendingUp } from 'lucide-react';
import { ACHIEVEMENTS, LEADERSHIP_ROLES } from '@/data/achievements';
import { AchievementItem } from '@/types/portfolio';
import { SectionHeader } from '@/components/ui/section-header';
import { Badge } from '@/components/ui/badge';
import { Reveal } from '@/components/animations/reveal';
import { cn } from '@/lib/utils';

const ACCENT_BORDER: Record<AchievementItem['accent'], string> = {
  amber: 'border-t-amber-400/80 hover:border-amber-400/45',
  cyan: 'border-t-cyan-400/80 hover:border-cyan-400/45',
  violet: 'border-t-violet-400/80 hover:border-violet-400/45',
  blue: 'border-t-blue-400/80 hover:border-blue-400/45',
};

export function AchievementsSection() {
  return (
    <section id="achievements" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Recognition & Leadership"
          title="Competitive honors, national selections, and campus impact."
          description="Milestones earned across algorithmic contests, national hackathons, machine learning cohorts, and technical leadership at MANIT Bhopal."
        />

        {/* Achievements Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {ACHIEVEMENTS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06}>
              <div
                className={cn(
                  'glass-panel glass-panel-hover flex h-full flex-col justify-between rounded-3xl border-t-2 p-6 sm:p-7',
                  ACCENT_BORDER[item.accent],
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <Badge variant={item.accent}>{item.issuer}</Badge>
                    <span className="font-mono text-xs text-slate-400">{item.year}</span>
                  </div>

                  <div className="mt-4 flex items-start gap-3">
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/90 text-cyan-300">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">{item.title}</h3>
                      <p className="mt-1 text-sm font-medium text-cyan-300">{item.highlight}</p>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2">
                    {item.details.map((detail, dIdx) => (
                      <li
                        key={dIdx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                      >
                        <CheckCircle2
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-slate-400"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Leadership & Extracurricular Spotlight */}
        <div className="mt-10">
          {LEADERSHIP_ROLES.map((lead) => (
            <Reveal key={lead.id} delay={0.12}>
              <div className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-9">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-violet-600/12 blur-[110px]"
                />

                <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <Badge variant="violet">
                        <Megaphone className="h-3 w-3" aria-hidden="true" />
                        Leadership &amp; Extracurricular
                      </Badge>
                      <span className="font-mono text-xs text-slate-400">{lead.duration}</span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                      {lead.role}
                    </h3>
                    <p className="mt-1 text-base font-medium text-cyan-300">
                      {lead.organization}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {lead.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {lead.contributions.map((point, pIdx) => (
                        <li
                          key={pIdx}
                          className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                        >
                          <Sparkles
                            className="mt-1 h-3.5 w-3.5 shrink-0 text-violet-400"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Impact Metrics */}
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
                    {lead.metrics.map((metric, mIdx) => {
                      const MetricIcon = mIdx === 0 ? TrendingUp : Handshake;
                      return (
                        <div
                          key={metric.label}
                          className="flex items-center justify-between rounded-2xl border border-slate-800/85 bg-slate-950/70 px-5 py-4"
                        >
                          <div>
                            <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                              {metric.value}
                            </p>
                            <p className="mt-0.5 text-xs text-slate-400">{metric.label}</p>
                          </div>
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/10 text-violet-300">
                            <MetricIcon className="h-4.5 w-4.5" aria-hidden="true" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
