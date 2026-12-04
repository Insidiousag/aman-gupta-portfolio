import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide transition-colors',
  {
    variants: {
      variant: {
        default: 'border-slate-700/70 bg-slate-900/80 text-slate-200',
        blue: 'border-blue-500/30 bg-blue-500/10 text-blue-300',
        cyan: 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300',
        violet: 'border-violet-500/30 bg-violet-500/10 text-violet-300',
        amber: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
        emerald: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
