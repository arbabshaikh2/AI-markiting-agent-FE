'use client';

import { cn } from '@/lib/utils';

interface DemoBadgeProps {
  className?: string;
  label?: string;
}

export function DemoBadge({ className, label = 'Demo Mode' }: DemoBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-400',
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
      {label}
    </span>
  );
}
