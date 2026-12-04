'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  ArrowUpRight,
  CheckCircle2,
  Database,
  ExternalLink,
  Layers,
  ShieldCheck,
  Sparkles,
  Split,
} from 'lucide-react';
import { SocialIcon } from '@/components/ui/social-icon';
import { PROJECTS } from '@/data/projects';
import { ProjectItem } from '@/types/portfolio';
import { SectionHeader } from '@/components/ui/section-header';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { Reveal } from '@/components/animations/reveal';
import { cn } from '@/lib/utils';

function PlaceMateArchitecturePreview() {
  const [routeMode, setRouteMode] = useState<'sql' | 'rag'>('sql');

  return (
    <div className="relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-2xl border border-violet-500/25 bg-[#060916] p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-violet-500/15 blur-3xl"
      />

      <div className="relative flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2">
          <Split className="h-4 w-4 text-violet-400" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-300">
            Architecture Visualization • SQL + RAG Router
          </span>
        </div>
        <div className="inline-flex rounded-lg border border-slate-800 bg-slate-950 p-0.5">
          <button
            type="button"
            onClick={() => setRouteMode('sql')}
            className={cn(
              'rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer',
              routeMode === 'sql'
                ? 'bg-cyan-400/15 text-cyan-200'
                : 'text-slate-400 hover:text-white',
            )}
          >
            SQL Route
          </button>
          <button
            type="button"
            onClick={() => setRouteMode('rag')}
            className={cn(
              'rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer',
              routeMode === 'rag'
                ? 'bg-violet-500/20 text-violet-200'
                : 'text-slate-400 hover:text-white',
            )}
          >
            RAG Route
          </button>
        </div>
      </div>

      {/* Interactive Query Dispatch Diagram */}
      <div className="relative my-4 space-y-3">
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-2.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            Sample Query
          </span>
          <p className="mt-0.5 text-xs font-medium text-white">
            {routeMode === 'sql'
              ? '“List companies hiring ECE students with CTC above 12 LPA”'
              : '“Summarize interview round patterns and prep tips from placement docs”'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div
            className={cn(
              'rounded-xl border p-3 transition-all',
              routeMode === 'sql'
                ? 'border-cyan-400/50 bg-cyan-400/10 shadow-[0_0_24px_-10px_rgba(34,211,238,0.55)]'
                : 'border-slate-800/80 bg-slate-950/60 opacity-60',
            )}
          >
            <div className="flex items-center gap-2 text-cyan-300">
              <Database className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-mono text-[11px] font-semibold">SQLite Structured Path</span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-300">
              Deterministic filter lookup across 100+ placement records. Zero redundant LLM calls.
            </p>
          </div>

          <div
            className={cn(
              'rounded-xl border p-3 transition-all',
              routeMode === 'rag'
                ? 'border-violet-400/50 bg-violet-500/15 shadow-[0_0_24px_-10px_rgba(139,92,246,0.55)]'
                : 'border-slate-800/80 bg-slate-950/60 opacity-60',
            )}
          >
            <div className="flex items-center gap-2 text-violet-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-mono text-[11px] font-semibold">ChromaDB + Groq RAG</span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-300">
              HuggingFace embeddings semantic retrieval + LangChain grounded generation.
            </p>
          </div>
        </div>
      </div>

      <div className="relative flex items-center justify-between border-t border-slate-800/80 pt-3 font-mono text-[11px] text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
          Admin &amp; Student RBAC
        </span>
        <span>Illustrative architecture diagram</span>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Engineered products built for real-world constraints."
          description="From security-hardened public civic kiosks to hybrid SQL + RAG intelligence pipelines — explore the architecture, trade-offs, and code behind my flagship builds."
        />

        <div className="mt-12 space-y-8">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.06}>
              <article className="glass-panel glass-panel-hover group relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10">
                <div
                  aria-hidden="true"
                  className={cn(
                    'pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full blur-[110px]',
                    project.accent === 'blue' ? 'bg-blue-600/14' : 'bg-violet-600/14',
                  )}
                />

                <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                  {/* Visual Preview */}
                  <div
                    className={cn(
                      'lg:col-span-6',
                      index % 2 === 1 && 'lg:order-2',
                    )}
                  >
                    {project.previewType === 'screenshot' && project.screenshotSrc ? (
                      <div className="overflow-hidden rounded-2xl border border-slate-800/90 bg-[#050811] shadow-[0_24px_60px_-24px_rgba(15,23,42,0.9)]">
                        <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-950/90 px-4 py-2.5">
                          <div className="flex items-center gap-1.5">
                            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                          </div>
                          <span className="font-mono text-[11px] text-slate-400">
                            suvidha-pearl.vercel.app
                          </span>
                          <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                            Live Capture
                          </span>
                        </div>
                        <div className="relative aspect-[16/10] w-full overflow-hidden">
                          <Image
                            src={project.screenshotSrc}
                            alt={project.screenshotAlt ?? project.title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                          />
                        </div>
                      </div>
                    ) : (
                      <PlaceMateArchitecturePreview />
                    )}
                  </div>

                  {/* Content Column */}
                  <div
                    className={cn(
                      'flex flex-col justify-between lg:col-span-6',
                      index % 2 === 1 && 'lg:order-1',
                    )}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant={project.accent === 'blue' ? 'blue' : 'violet'}>
                          {project.category}
                        </Badge>
                        {project.badge && (
                          <Badge variant="cyan">{project.badge}</Badge>
                        )}
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm font-medium text-cyan-300/90">
                        {project.tagline}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                        {project.description}
                      </p>

                      {/* Key Feature Pills */}
                      <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {project.features.map((feat) => (
                          <div
                            key={feat}
                            className="flex items-center gap-2 rounded-xl border border-slate-800/80 bg-slate-950/60 px-3 py-2 text-xs text-slate-200"
                          >
                            <CheckCircle2
                              className="h-3.5 w-3.5 shrink-0 text-cyan-400"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>

                      {/* Tech Stack */}
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1 font-mono text-xs text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Row */}
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <Button
                        type="button"
                        variant="primary"
                        size="md"
                        onClick={() => setSelectedProject(project)}
                      >
                        <Layers className="h-4 w-4" aria-hidden="true" />
                        <span>Case Study</span>
                      </Button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={buttonVariants({ variant: 'secondary', size: 'md' })}
                      >
                        <SocialIcon platform="github" className="h-4 w-4" />
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={buttonVariants({ variant: 'outline', size: 'md' })}
                        >
                          <ExternalLink className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Detailed Project Case Study Modal */}
      <Dialog
        open={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title ?? ''}
        subtitle={selectedProject?.category}
      >
        {selectedProject && (
          <div className="space-y-6">
            {selectedProject.badge && (
              <Badge variant="cyan">{selectedProject.badge}</Badge>
            )}

            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
                Problem Solved
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-200 sm:text-base">
                {selectedProject.problemSolved}
              </p>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
                Engineering Contributions
              </h4>
              <ul className="mt-3 space-y-2.5">
                {selectedProject.contributions.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-xl border border-slate-800/80 bg-slate-950/60 p-3.5 text-sm leading-relaxed text-slate-300"
                  >
                    <span className="mt-0.5 font-mono text-xs font-semibold text-cyan-400">
                      0{idx + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
                Technology Stack
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-700/80 bg-slate-900 px-3 py-1 font-mono text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ variant: 'primary', size: 'md' })}
              >
                <SocialIcon platform="github" className="h-4 w-4" />
                <span>View Source on GitHub</span>
              </a>
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: 'secondary', size: 'md' })}
                >
                  <ExternalLink className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                  <span>Open Live Demo</span>
                </a>
              )}
            </div>
          </div>
        )}
      </Dialog>
    </section>
  );
}
