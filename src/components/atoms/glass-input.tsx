'use client';

import { forwardRef, InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils/cn';

interface GlassInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export const GlassInput = forwardRef<HTMLInputElement, GlassInputProps>(
  ({ className, label, error, hint, icon, iconPosition = 'left', id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-cream-800 dark:text-cream-200 tracking-wide uppercase"
            style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', letterSpacing: '0.06em' }}
          >
            {label}
          </label>
        )}
        <div className="relative">
          {icon && iconPosition === 'left' && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-cream-500">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            className={cn(
              'w-full h-11 rounded-xl px-4 text-sm',
              'glass-subtle',
              'text-cream-900 dark:text-cream-100',
              'placeholder:text-cream-500 dark:placeholder:text-cream-600',
              'focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500/50',
              'transition-all duration-200',
              icon && iconPosition === 'left' && 'pl-10',
              icon && iconPosition === 'right' && 'pr-10',
              error && 'ring-2 ring-error/30 border-error/50',
              className
            )}
            {...props}
          />
          {icon && iconPosition === 'right' && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-cream-500">
              {icon}
            </div>
          )}
        </div>
        {error && (
          <p className="text-xs text-error">{error}</p>
        )}
        {hint && !error && (
          <p className="text-xs text-cream-500">{hint}</p>
        )}
      </div>
    );
  }
);
GlassInput.displayName = 'GlassInput';
