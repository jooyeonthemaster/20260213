'use client';

import { cn } from '@/lib/utils/cn';

interface MeshBackgroundProps {
  className?: string;
  withGold?: boolean;
}

export function MeshBackground({ className, withGold }: MeshBackgroundProps) {
  return (
    <div className={cn('mesh-gradient', withGold && 'mesh-gradient-gold', className)} aria-hidden="true" />
  );
}
