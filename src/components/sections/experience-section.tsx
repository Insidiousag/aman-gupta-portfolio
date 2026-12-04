'use client';

import { useState } from 'react';
import { ArrowRight, Briefcase, ChevronDown, Cpu, Database, Lock, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { EXPERIENCES } from '@/data/experience';
import { SectionHeader } from '@/components/ui/section-header';
import { Badge } from '@/components/ui/badge';
import { Reveal } from '@/components/animations/reveal';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { MOTION_EASE } from '@/styles/design-tokens';
import { cn } from '@/lib/utils';

export function ExperienceSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const reducedMotion = useReducedMotion();

  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience"
          title="Shipping production Generative AI systems."
          description="Translating research concepts into fast, authenticated backend APIs and semantic retrieval pipelines serving real learners."
        />

        <div className="mt-12 space-y-8">
          {EXPERIENCES.map((exp) => (
            <Reveal key={exp.id}>
              <div className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-9">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full bg-cyan-500/10 blur-[100px]"
                />

                {/* Top Meta Row */}
                <div className="flex flex-col justify-between gap-5 border-b border-slate-800/80 pb-6 md:flex-row md:items-center">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                      <Briefcase className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-2xl font-bold text-white">{exp.role}</h3>
                        <Badge variant="cyan">{exp.company}</Badge>
                      </div>
                      <p className="mt-1 font-mono text-xs tracking-wide text-slate-400">
                        {exp.duration}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {exp.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-800 bg-slate-900/85 px-2.5 py-1 font-mono text-xs text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-6 max-w-4xl text-base leading-relaxed text-slate-300">
                  {exp.summary}
                </p>

                {/* Two-column: Expandable Contributions + RAG Architecture Visualization */}
                <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
                  {/* Expandable Contributions */}
                  <div className="space-y-3 lg:col-span-6">
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
                      Key Engineering Contributions
                    </p>
                    {exp.contributions.map((item, idx) => {
                      const isOpen = expandedIndex === idx;
                      return (
                        <div
                          key={item.title}
                          className={cn(
                            'rounded-2xl border transition-colors',
                            isOpen
                              ? 'border-cyan-400/35 bg-slate-900/80'
                              : 'border-slate-800/80 bg-slate-950/60 hover:border-slate-700',
                          )}
                        >
                          <button
                            type="button"
                            onClick={() => setExpandedIndex(isOpen ? null : idx)}
                            aria-expanded={isOpen}
                            className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-2xl"
                          >
                            <div className="flex items-center gap-3">
                              <span className="font-mono text-xs text-cyan-400">0{idx + 1}</span>
                              <span className="text-sm font-semibold text-white">
                                {item.title}
                              </span>
                            </div>
                            <div className="flex items-center gap-2.5">
                              {item.metric && (
                                <span className="hidden rounded-full border border-slate-700 bg-slate-900 px-2.5 py-0.5 font-mono text-[11px] text-cyan-300 sm:inline-flex">
                                  {item.metric}
                                </span>
                              )}
                              <ChevronDown
                                className={cn(
                                  'h-4 w-4 text-slate-400 transition-transform duration-200',
                                  isOpen && 'rotate-180 text-cyan-300',
                                )}
                                aria-hidden="true"
                              />
                            </div>
                          </button>

                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                                transition={{ duration: reducedMotion ? 0 : 0.24, ease: MOTION_EASE }}
                                className="overflow-hidden"
                              >
                                <p className="border-t border-slate-800/70 px-4 pt-3 pb-4 text-sm leading-relaxed text-slate-300">
                                  {item.detail}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>

                  {/* RAG Pipeline Visualization */}
                  <div className="lg:col-span-6">
                    <div className="h-full rounded-2xl border border-slate-800/80 bg-[#040710]/90 p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-2 border-b border-slate-800/80 pb-3.5">
                        <div className="flex items-center gap-2">
                          <Sparkles className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                          <span className="font-mono text-xs uppercase tracking-[0.16em] text-slate-200">
                            RAG Pipeline Architecture
                          </span>
                        </div>
                        <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                          400+ Students
                        </span>
                      </div>

                      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {exp.architectureSteps.map((step, idx) => {
                          const StepIcon =
                            idx === 0
                              ? Lock
                              : idx === 1
                                ? Database
                                : idx === 2
                                  ? Cpu
                                  : Sparkles;
                          return (
                            <div
                              key={step.stage}
                              className="relative flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-slate-900/55 p-4"
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-mono text-[11px] font-semibold text-cyan-400">
                                  STAGE {step.stage}
                                </span>
                                <StepIcon className="h-4 w-4 text-slate-400" aria-hidden="true" />
                              </div>
                              <h4 className="mt-2.5 text-sm font-semibold text-white">
                                {step.label}
                              </h4>
                              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                                {step.detail}
                              </p>
                            </div>
                          );
                        })}
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800/70 bg-slate-950/80 px-3.5 py-2.5 font-mono text-[11px] text-slate-400">
                        <span>Multi-Course PDFs</span>
                        <ArrowRight className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                        <span>Semantic Vector Search</span>
                        <ArrowRight className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                        <span className="text-cyan-300">Chat &amp; Quiz Generation</span>
                      </div>
                    </div>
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
