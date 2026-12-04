import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/75 focus-visible:ring-offset-2 focus-visible:ring-offset-[#05070d] disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        primary:
          'bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 text-white shadow-[0_0_28px_-6px_rgba(59,130,246,0.65)] hover:shadow-[0_0_36px_-4px_rgba(34,211,238,0.7)] hover:brightness-110 active:scale-[0.98]',
        secondary:
          'border border-slate-700/80 bg-slate-900/70 text-slate-100 backdrop-blur-md hover:border-cyan-400/50 hover:bg-slate-800/80 hover:text-white active:scale-[0.98]',
        ghost:
          'text-slate-300 hover:bg-slate-800/60 hover:text-white',
        outline:
          'border border-slate-800 bg-transparent text-slate-200 hover:border-slate-600 hover:bg-slate-900/50',
      },
      size: {
        sm: 'h-9 px-3.5 text-xs',
        md: 'h-11 px-5 text-sm',
        lg: 'h-12 px-6 text-sm sm:text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = 'Button';
