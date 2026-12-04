'use client';

import { useState } from 'react';
import {
  Atom,
  Binary,
  Blocks,
  Braces,
  Brain,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  Flame,
  FolderGit2,
  GitBranch,
  HardDrive,
  Layers,
  Layout,
  Link2,
  Network,
  Palette,
  Route,
  Send,
  Server,
  Sparkles,
  Table2,
  Terminal,
  Triangle,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SKILL_CATEGORIES } from '@/data/skills';
import { SectionHeader } from '@/components/ui/section-header';
import { Reveal } from '@/components/animations/reveal';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { MOTION_EASE } from '@/styles/design-tokens';
import { cn } from '@/lib/utils';

const ICON_MAP: Record<string, LucideIcon> = {
  terminal: Terminal,
  cpu: Cpu,
  code: Code2,
  braces: Braces,
  layout: Layout,
  palette: Palette,
  atom: Atom,
  server: Server,
  route: Route,
  zap: Zap,
  link: Link2,
  database: Database,
  table: Table2,
  hardDrive: HardDrive,
  fileSpreadsheet: FileSpreadsheet,
  sparkles: Sparkles,
  gitBranch: GitBranch,
  github: FolderGit2,
  send: Send,
  triangle: Triangle,
  flame: Flame,
  brain: Brain,
  binary: Binary,
  blocks: Blocks,
  layers: Layers,
  network: Network,
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>(SKILL_CATEGORIES[0].id);
  const reducedMotion = useReducedMotion();

  const currentCategory =
    SKILL_CATEGORIES.find((cat) => cat.id === selectedCategory) ?? SKILL_CATEGORIES[0];

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Stack"
          title="Tools, languages, and foundations I build with."
          description="Organized across languages, application frameworks, relational & vector databases, GenAI platforms, and core computer science fundamentals."
        />

        {/* Category Tabs */}
        <Reveal className="mt-10">
          <div
            role="tablist"
            aria-label="Skill categories"
            className="flex flex-wrap gap-2 rounded-2xl border border-slate-800/80 bg-slate-950/70 p-2 backdrop-blur-md"
          >
            {SKILL_CATEGORIES.map((category) => {
              const active = category.id === selectedCategory;
              return (
                <button
                  key={category.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  className={cn(
                    'relative rounded-xl px-4 py-2.5 text-xs font-medium transition-colors sm:text-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400',
                    active ? 'text-white' : 'text-slate-400 hover:text-slate-200',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-tab-indicator"
                      transition={{
                        type: 'spring',
                        stiffness: 360,
                        damping: 30,
                        duration: reducedMotion ? 0 : undefined,
                      }}
                      className="absolute inset-0 -z-10 rounded-xl border border-cyan-400/35 bg-gradient-to-r from-blue-500/20 to-cyan-500/15 shadow-[0_0_24px_-8px_rgba(34,211,238,0.5)]"
                    />
                  )}
                  {category.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Active Category Dashboard */}
        <motion.div
          key={currentCategory.id}
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.32, ease: MOTION_EASE }}
          role="tabpanel"
          className="glass-panel mt-6 rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-3 border-b border-slate-800/80 pb-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-xl font-semibold text-white">
                {currentCategory.label}
              </h3>
              <p className="mt-1 text-sm text-slate-400">{currentCategory.description}</p>
            </div>
            <span className="self-start rounded-full border border-slate-700/80 bg-slate-900/90 px-3 py-1 font-mono text-xs text-cyan-300 sm:self-center">
              {currentCategory.skills.length} capabilities
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {currentCategory.skills.map((skill) => {
              const Icon = ICON_MAP[skill.iconKey] ?? Code2;
              return (
                <div
                  key={skill.name}
                  className="group flex items-start gap-3.5 rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-slate-900/80"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-cyan-300 transition-colors group-hover:border-cyan-400/35 group-hover:text-white">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{skill.name}</p>
                    {skill.context && (
                      <p className="mt-0.5 text-xs text-slate-400">{skill.context}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Compact Full Stack Overview */}
        <Reveal delay={0.08} className="mt-6">
          <div className="rounded-2xl border border-slate-800/70 bg-slate-950/50 px-5 py-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
                Complete Matrix:
              </span>
              {SKILL_CATEGORIES.flatMap((cat) =>
                cat.skills.map((s) => (
                  <button
                    key={`${cat.id}-${s.name}`}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={cn(
                      'rounded-lg border px-2.5 py-1 text-xs transition-colors cursor-pointer',
                      cat.id === selectedCategory
                        ? 'border-cyan-400/35 bg-cyan-400/10 text-cyan-200'
                        : 'border-slate-800/80 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200',
                    )}
                  >
                    {s.name}
                  </button>
                )),
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
