export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const SECTION_REVEAL = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.65, ease: MOTION_EASE },
} as const;

export const DESIGN_TOKENS = {
  colors: {
    bgCanvas: '#05070d',
    bgElevated: '#0a0f1d',
    bgCard: 'rgba(13, 19, 36, 0.72)',
    borderSubtle: 'rgba(148, 163, 184, 0.14)',
    borderStrong: 'rgba(56, 189, 248, 0.32)',
    electricBlue: '#3b82f6',
    cyanGlow: '#22d3ee',
    violetAccent: '#8b5cf6',
    textPrimary: '#f8fafc',
    textSecondary: '#94a3b8',
  },
} as const;
