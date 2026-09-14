'use client';

import { cn } from '@/lib/utils';
import type { LeadTemperature, ContentStatus, CampaignStatus, ConnectionStatus, ApprovalStatus } from '@/lib/types';

const temperatureStyles: Record<LeadTemperature, string> = {
  Hot: 'bg-red-500/15 text-red-400 border-red-500/30',
  Warm: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  Cold: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
  Unqualified: 'bg-zinc-500/15 text-zinc-400 border-zinc-500/30',
};

const contentStatusStyles: Record<ContentStatus, string> = {
  Draft: 'bg-zinc-500/15 text-zinc-400 border-zinc-500/30',
  'AI Generated': 'bg-primary/15 text-primary border-primary/30',
  'Needs Approval': 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  Approved: 'bg-success/15 text-success border-success/30',
  Scheduled: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
  Published: 'bg-success/15 text-success border-success/30',
  Failed: 'bg-destructive/15 text-destructive border-destructive/30',
};

const campaignStatusStyles: Record<CampaignStatus, string> = {
  Draft: 'bg-zinc-500/15 text-zinc-400 border-zinc-500/30',
  Active: 'bg-success/15 text-success border-success/30',
  Paused: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  Completed: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
  Failed: 'bg-destructive/15 text-destructive border-destructive/30',
};

const connectionStatusStyles: Record<ConnectionStatus, string> = {
  Connected: 'bg-success/15 text-success border-success/30',
  Disconnected: 'bg-destructive/15 text-destructive border-destructive/30',
  'Needs Attention': 'bg-amber-500/15 text-amber-400 border-amber-500/30',
};

const approvalStatusStyles: Record<ApprovalStatus, string> = {
  Pending: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  Approved: 'bg-success/15 text-success border-success/30',
  Rejected: 'bg-destructive/15 text-destructive border-destructive/30',
};

export function TemperatureBadge({ temperature }: { temperature: LeadTemperature }) {
  return (
    <span className={cn('inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium', temperatureStyles[temperature])}>
      {temperature}
    </span>
  );
}

export function ContentStatusBadge({ status }: { status: ContentStatus }) {
  return (
    <span className={cn('inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium', contentStatusStyles[status])}>
      {status}
    </span>
  );
}

export function CampaignStatusBadge({ status }: { status: CampaignStatus }) {
  return (
    <span className={cn('inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium', campaignStatusStyles[status])}>
      {status}
    </span>
  );
}

export function ConnectionStatusBadge({ status }: { status: ConnectionStatus }) {
  return (
    <span className={cn('inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium', connectionStatusStyles[status])}>
      {status}
    </span>
  );
}

export function ApprovalStatusBadge({ status }: { status: ApprovalStatus }) {
  return (
    <span className={cn('inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium', approvalStatusStyles[status])}>
      {status}
    </span>
  );
}
