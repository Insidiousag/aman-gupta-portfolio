'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Briefcase, GraduationCap, Users } from 'lucide-react';
import { JOURNEY_MILESTONES } from '@/data/journey';
import { JourneyMilestone } from '@/types/portfolio';
import { SectionHeader } from '@/components/ui/section-header';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

function getCategoryIcon(category: JourneyMilestone['category']) {
  switch (category) {
    case 'Education':
      return GraduationCap;
    case 'Leadership':
      return Users;
    case 'Experience':
      return Briefcase;
    default:
      return Award;
  }
}

function getCategoryVariant(category: JourneyMilestone['category']) {
  switch (category) {
    case 'Education':
      return 'blue' as const;
    case 'Leadership':
      return 'violet' as const;
    case 'Experience':
      return 'cyan' as const;
    default:
      return 'emerald' as const;
  }
}

export function JourneySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string>(JOURNEY_MILESTONES[2]?.id ?? JOURNEY_MILESTONES[0].id);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (lineRef.current && containerRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 72%',
              end: 'bottom 68%',
              scrub: 0.5,
            },
          },
        );
      }

      const items = gsap.utils.toArray<HTMLElement>('.journey-card-item');
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 84%',
              once: true,
            },
          },
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="journey" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="College Journey • 2023–2027"
          title="Milestones that shaped my engineering trajectory."
          description="From foundational coursework and campus leadership at MANIT Bhopal to national hackathon finals, ML shortlists, and production GenAI engineering."
        />

        <div ref={containerRef} className="relative mt-14 pl-7 sm:pl-10">
          {/* Track & Animated Progress Line */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-[2px] rounded-full bg-slate-800/80 sm:left-4"
          />
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-[2px] origin-top rounded-full bg-gradient-to-b from-blue-500 via-cyan-400 to-violet-500 shadow-[0_0_16px_rgba(34,211,238,0.55)] sm:left-4"
          />

          <div className="space-y-6">
            {JOURNEY_MILESTONES.map((milestone) => {
              const Icon = getCategoryIcon(milestone.category);
              const isSelected = activeId === milestone.id;

              return (
                <article
                  key={milestone.id}
                  onMouseEnter={() => setActiveId(milestone.id)}
                  onClick={() => setActiveId(milestone.id)}
                  className={cn(
                    'journey-card-item glass-panel group relative cursor-pointer rounded-3xl p-6 transition-all duration-300 sm:p-7',
                    isSelected
                      ? 'border-cyan-400/45 shadow-[0_24px_60px_-28px_rgba(34,211,238,0.3)]'
                      : 'hover:border-slate-700',
                  )}
                >
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute top-8 -left-[25px] flex h-5 w-5 items-center justify-center rounded-full border transition-all duration-300 sm:-left-[33px]',
                      isSelected
                        ? 'scale-110 border-cyan-300 bg-cyan-400/25 shadow-[0_0_18px_rgba(34,211,238,0.8)]'
                        : 'border-slate-700 bg-[#070b15]',
                    )}
                  >
                    <span
                      className={cn(
                        'h-2 w-2 rounded-full transition-colors',
                        isSelected ? 'bg-cyan-300' : 'bg-slate-500',
                      )}
                    />
                  </span>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-lg border border-slate-700/80 bg-slate-900/90 px-3 py-1 font-mono text-xs font-semibold text-cyan-300">
                        {milestone.period}
                      </span>
                      <Badge variant={getCategoryVariant(milestone.category)}>
                        <Icon className="h-3 w-3" aria-hidden="true" />
                        {milestone.category}
                      </Badge>
                      {milestone.isCurrent && (
                        <Badge variant="emerald">Active Role</Badge>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-white sm:text-2xl">
                    {milestone.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-blue-300/90">
                    {milestone.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {milestone.description}
                  </p>

                  <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {milestone.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 rounded-xl border border-slate-800/75 bg-slate-950/55 px-3.5 py-2.5 text-xs leading-relaxed text-slate-300"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
