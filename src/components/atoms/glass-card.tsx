'use client';

import { forwardRef, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils/cn';

export type GlassLevel = 'subtle' | 'card' | 'elevated' | 'prominent';
export type GlowColor = 'none' | 'rose' | 'emerald' | 'gold';

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  level?: GlassLevel;
  glow?: GlowColor;
  hoverable?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}

const glassLevelStyles: Record<GlassLevel, string> = {
  subtle: 'glass-subtle',
  card: 'glass-card',
  elevated: 'glass-elevated',
  prominent: 'glass-prominent',
};

const glowStyles: Record<GlowColor, string> = {
  none: '',
  rose: 'glow-rose',
  emerald: 'glow-emerald',
  gold: 'glow-gold',
};

const paddingStyles: Record<string, string> = {
  none: '',
  sm: 'p-3',
  md: 'p-5',
  lg: 'p-7',
  xl: 'p-9',
};

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, level = 'card', glow = 'none', hoverable = false, padding = 'md', children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'rounded-2xl transition-all duration-300',
          glassLevelStyles[level],
          glowStyles[glow],
          paddingStyles[padding],
          hoverable && 'hover:scale-[1.02] hover:shadow-lg cursor-pointer',
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
GlassCard.displayName = 'GlassCard';
