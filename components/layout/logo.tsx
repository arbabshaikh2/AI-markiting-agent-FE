'use client';

import { cn } from '@/lib/utils';

export function NexusLogo({ className }: { className?: string }) {
  return (
    <div className={cn('relative flex items-center justify-center', className)}>
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
        <defs>
          <linearGradient id="nexus-grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0EA5E9" />
            <stop offset="1" stopColor="#10B981" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="36" height="36" rx="10" fill="url(#nexus-grad)" fillOpacity="0.15" />
        <rect x="2" y="2" width="36" height="36" rx="10" stroke="url(#nexus-grad)" strokeWidth="1.5" />
        <path d="M13 28V12L27 28V12" stroke="url(#nexus-grad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="20" cy="20" r="2" fill="url(#nexus-grad)" />
      </svg>
    </div>
  );
}
