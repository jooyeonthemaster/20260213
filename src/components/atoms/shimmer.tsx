'use client';

import { cn } from '@/lib/utils/cn';

interface ShimmerProps {
  className?: string;
  rounded?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

export function Shimmer({ className, rounded = 'lg' }: ShimmerProps) {
  const roundedMap = {
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    full: 'rounded-full',
  };

  return (
    <div
      className={cn(
        'animate-shimmer bg-cream-200 dark:bg-dark-700',
        roundedMap[rounded],
        className
      )}
    />
  );
}
