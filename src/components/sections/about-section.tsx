'use client';

import { useState } from 'react';
import { Cpu, GraduationCap, Layers, Sparkles } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { SectionHeader } from '@/components/ui/section-header';
import { Reveal } from '@/components/animations/reveal';
import { cn } from '@/lib/utils';

const PILLARS = [
  {
    id: 'systems',
    title: 'Full-Stack & Backend Systems',
    summary:
      'Architecting role-based REST APIs, rate-limited authentication flows, and stateless session models with Node.js, Express, FastAPI, and SQL/NoSQL databases.',
  },
  {
    id: 'algorithms',
    title: 'Competitive Problem Solving',
    summary:
      'Sharpening algorithmic speed and data-structure intuition across 1,050+ problems on LeetCode (Knight, 1875) and Codeforces (Pupil, 1282).',
  },
  {
    id: 'genai',
    title: 'Generative AI & Hybrid RAG',
    summary:
      'Building grounded semantic retrieval, intent-based SQL + vector routing, and low-latency LLM pipelines with LangChain, ChromaDB, HuggingFace, and Groq.',
  },
];

export function AboutSection() {
  const [selectedInterest, setSelectedInterest] = useState<string>(PROFILE.interests[0]);

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Engineering at the intersection of systems, algorithms, and AI."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Narrative */}
          <Reveal className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-6 sm:p-9">
              <div className="space-y-5 text-base leading-relaxed text-slate-300 sm:text-lg sm:leading-8">
                {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx} className={idx === 0 ? 'font-medium text-white' : undefined}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-8 border-t border-slate-800/80 pt-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
                  Core Focus Areas
                </p>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {PROFILE.interests.map((interest) => {
                    const active = selectedInterest === interest;
                    return (
                      <button
                        key={interest}
                        type="button"
                        onClick={() => setSelectedInterest(interest)}
                        className={cn(
                          'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer',
                          active
                            ? 'border-cyan-400/50 bg-cyan-400/15 text-cyan-200 shadow-[0_0_20px_-8px_rgba(34,211,238,0.65)]'
                            : 'border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-600 hover:text-white',
                        )}
                      >
                        {interest}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Education & Engineering Pillars */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <Reveal delay={0.08}>
              <div className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-7">
                <div className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-blue-500/15 blur-2xl" />
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-500/10 text-blue-300">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-xs text-emerald-300">
                    {PROFILE.education.duration}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold text-white">
                  {PROFILE.education.institution}
                </h3>
                <p className="mt-1 text-sm text-slate-300">{PROFILE.education.degree}</p>

                <div className="mt-5 flex items-center justify-between rounded-2xl border border-slate-800/80 bg-slate-950/60 px-4 py-3">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-slate-400">
                    Cumulative GPA
                  </span>
                  <span className="font-display text-xl font-bold text-cyan-300">
                    {PROFILE.education.cgpa} <span className="text-xs font-normal text-slate-400">/ 10</span>
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="glass-panel rounded-3xl p-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
                  Engineering Approach
                </p>
                <div className="mt-4 space-y-4">
                  {PILLARS.map((pillar, idx) => {
                    const Icon = idx === 0 ? Layers : idx === 1 ? Cpu : Sparkles;
                    return (
                      <div key={pillar.id} className="flex items-start gap-3.5">
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/90 text-cyan-300">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-white">{pillar.title}</h4>
                          <p className="mt-1 text-xs leading-relaxed text-slate-400">
                            {pillar.summary}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
