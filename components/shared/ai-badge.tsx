'use client';

import { cn } from '@/lib/utils';
import { Sparkles } from 'lucide-react';

interface AIBadgeProps {
  label?: string;
  className?: string;
}

export function AIBadge({ label = 'AI', className }: AIBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-md bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary',
        className
      )}
    >
      <Sparkles className="h-2.5 w-2.5" />
      {label}
    </span>
  );
}
