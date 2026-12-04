'use client';

import dynamic from 'next/dynamic';
import { ArrowRight, Download, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE, SOCIAL_LINKS } from '@/data/profile';
import { buttonVariants } from '@/components/ui/button';
import { SocialIcon } from '@/components/ui/social-icon';
import { Hero3DFallback } from '@/components/three/hero-fallback';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { MOTION_EASE } from '@/styles/design-tokens';
import { cn } from '@/lib/utils';

const AGIdentityCanvas = dynamic(
  () => import('@/components/three/ag-identity-canvas').then((mod) => mod.AGIdentityCanvas),
  {
    ssr: false,
    loading: () => <Hero3DFallback />,
  },
);

export function HeroSection() {
  const reducedMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: MOTION_EASE },
        };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 lg:pt-24"
    >
      {/* Atmospheric Lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/4 h-[30rem] w-[30rem] rounded-full bg-blue-600/15 blur-[130px]" />
        <div className="absolute top-1/3 right-1/5 h-[26rem] w-[26rem] rounded-full bg-violet-600/12 blur-[130px]" />
        <div className="absolute bottom-0 left-1/2 h-[22rem] w-[34rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy Column */}
        <div className="lg:col-span-7">
          <motion.div
            {...fadeUp(0.05)}
            className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/25 bg-cyan-400/5 px-4 py-1.5 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
            <span className="font-mono text-xs font-medium tracking-[0.22em] text-cyan-200">
              {PROFILE.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.14)}
            className="mt-6 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
          >
            Building{' '}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
              intelligent products
            </span>
            . Solving complex problems. Turning ideas into impactful software.
          </motion.h1>

          <motion.p
            {...fadeUp(0.22)}
            className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            {PROFILE.heroIntro}
          </motion.p>

          <motion.p
            {...fadeUp(0.27)}
            className="mt-3 font-mono text-xs tracking-wide text-slate-400 sm:text-sm"
          >
            {PROFILE.roleLine}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div {...fadeUp(0.34)} className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className={cn(buttonVariants({ variant: 'primary', size: 'lg' }), 'group')}
            >
              <span>Explore My Work</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeDownloadName}
              className={buttonVariants({ variant: 'secondary', size: 'lg' })}
            >
              <Download className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div {...fadeUp(0.42)} className="mt-9 flex flex-wrap items-center gap-3">
            <span className="mr-1 font-mono text-xs uppercase tracking-[0.18em] text-slate-500">
              Profiles
            </span>
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl border border-slate-800/90 bg-slate-900/60 px-3.5 py-2 text-xs font-medium text-slate-300 backdrop-blur-sm transition-all hover:border-cyan-400/45 hover:bg-slate-800/80 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <SocialIcon
                  platform={social.platform}
                  className="h-3.5 w-3.5 text-slate-400 transition-colors group-hover:text-cyan-300"
                />
                <span>{social.label}</span>
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right Interactive 3D Identity */}
        <motion.div
          {...fadeUp(0.2)}
          className="relative mx-auto h-[340px] w-full max-w-[480px] sm:h-[420px] lg:col-span-5 lg:h-[480px] lg:max-w-none"
        >
          <AGIdentityCanvas />
        </motion.div>
      </div>
    </section>
  );
}
