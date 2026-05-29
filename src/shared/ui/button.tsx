'use client';

import { forwardRef, type ButtonHTMLAttributes } from 'react';

import { cn } from '@/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'secondary' | 'ghost';
  size?: 'default' | 'small';
}

const buttonVariants = {
  base: 'cursor-pointer font-mazzard inline-flex items-center justify-center font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
  variants: {
    default: 'bg-brand-600 text-white hover:bg-brand-700 focus:ring-brand-600',
    secondary: 'border border-neutral-300 text-neutral-600 focus:ring-neutral-600',
    ghost: 'text-neutral-500 hover:bg-neutral-100 focus:ring-neutral-700',
  },
  size: {
    default: 'h-12 px-4 py-1 text-sm',
    small: 'h-10 px-4 py-3 text-xs',
  },
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', children, ...props }, ref) => {
    const buttonClassName = cn(
      buttonVariants.base,
      buttonVariants.variants[variant],
      buttonVariants.size[size],
      className,
    );

    return (
      <button
        ref={ref}
        className={buttonClassName}
        {...props}
      >
        {children}
      </button>
    );
  },
);

Button.displayName = 'Button';
