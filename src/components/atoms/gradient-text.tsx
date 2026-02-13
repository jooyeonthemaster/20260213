'use client';

import { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils/cn';

type GradientVariant = 'emerald' | 'rose' | 'gold' | 'premium';

interface GradientTextProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: GradientVariant;
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'h4' | 'p';
}

const gradientMap: Record<GradientVariant, string> = {
  emerald: 'text-gradient-emerald',
  rose: 'text-gradient-rose',
  gold: 'text-gradient-gold',
  premium: 'text-gradient-premium',
};

export function GradientText({ variant = 'emerald', as: Tag = 'span', className, children, ...props }: GradientTextProps) {
  return (
    <Tag className={cn(gradientMap[variant], className)} {...props}>
      {children}
    </Tag>
  );
}
