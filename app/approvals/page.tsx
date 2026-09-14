'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AIBadge } from '@/components/shared/ai-badge';
import { ApprovalStatusBadge } from '@/components/shared/status-badges';
import { mockApprovals } from '@/lib/mock-data';
import type { ApprovalItem } from '@/lib/types';
import { cn } from '@/lib/utils';
import {
  CheckCircle2, XCircle, Edit, Mail, Facebook, Instagram, Linkedin,
  MessageCircle, Megaphone, Sparkles, ShieldCheck, AlertTriangle,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const tabs: { label: string; value: ApprovalItem['type'] | 'All' }[] = [
  { label: 'All', value: 'All' },
  { label: 'Content', value: 'Content' },
  { label: 'Emails', value: 'Email' },
  { label: 'Social Messages', value: 'Social Message' },
  { label: 'WhatsApp', value: 'WhatsApp' },
  { label: 'Campaigns', value: 'Campaign' },
  { label: 'AI Actions', value: 'AI Action' },
];

const channelIcons: Record<string, LucideIcon> = {
  Email: Mail, Facebook, Instagram, LinkedIn: Linkedin, WhatsApp: MessageCircle,
};

export default function ApprovalsPage() {
  const [approvals, setApprovals] = useState(mockApprovals);
  const [activeTab, setActiveTab] = useState<string>('All');

  const filtered = activeTab === 'All'
    ? approvals
    : approvals.filter((a) => a.type === activeTab);

  const handleApprove = (id: string) => {
    setApprovals((prev) => prev.map((a) => (a.id === id ? { ...a, status: 'Approved' } : a)));
  };

  const handleReject = (id: string) => {
    setApprovals((prev) => prev.map((a) => (a.id === id ? { ...a, status: 'Rejected' } : a)));
  };

  const pendingCount = approvals.filter((a) => a.status === 'Pending').length;

  return (
    <div className="animate-fade-in">
      <PageHeader title="Approval Center" description="Review and approve AI-generated content, messages, and campaigns before they go live.">
        <Badge variant="secondary" className="gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5" />
          {pendingCount} pending
        </Badge>
      </PageHeader>

      {/* Tabs */}
      <div className="mb-4 flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const count = tab.value === 'All'
            ? approvals.length
            : approvals.filter((a) => a.type === tab.value).length;
          return (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={cn(
                'flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm transition-colors',
                activeTab === tab.value
                  ? 'border-primary/50 bg-primary/10 text-primary'
                  : 'border-border text-muted-foreground hover:bg-secondary'
              )}
            >
              {tab.label}
              <Badge variant="secondary" className="text-[10px]">{count}</Badge>
            </button>
          );
        })}
      </div>

      {/* Bulk Actions Bar */}
      {filtered.filter((a) => a.status === 'Pending').length > 0 && (
        <div className="mb-4 flex items-center justify-between rounded-lg border border-border bg-secondary/30 p-3">
          <span className="text-sm text-muted-foreground">
            {filtered.filter((a) => a.status === 'Pending').length} items pending approval
          </span>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" className="gap-1.5" onClick={() => filtered.filter((a) => a.status === 'Pending').forEach((a) => handleApprove(a.id))}>
              <CheckCircle2 className="h-3.5 w-3.5 text-success" />Approve All
            </Button>
          </div>
        </div>
      )}

      {/* Approval Items */}
      <div className="space-y-3">
        {filtered.map((item) => {
          const Icon = item.channel ? channelIcons[item.channel] || Sparkles : Sparkles;
          return (
            <Card key={item.id} className={cn(item.status !== 'Pending' && 'opacity-60')}>
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium">{item.title}</span>
                      <Badge variant="outline" className="text-[10px]">{item.type}</Badge>
                      {item.channel && <Badge variant="secondary" className="text-[10px]">{item.channel}</Badge>}
                      <ApprovalStatusBadge status={item.status} />
                    </div>

                    <div className="rounded-lg border border-border bg-secondary/30 p-3 text-sm text-muted-foreground mb-2">
                      {item.preview}
                    </div>

                    {item.recipient && (
                      <div className="text-xs text-muted-foreground mb-1">
                        Recipient: <span className="text-foreground">{item.recipient}</span>
                      </div>
                    )}

                    {item.aiReasoning && (
                      <div className="flex items-start gap-2 rounded-lg border border-primary/20 bg-primary/5 p-2 mb-2">
                        <AIBadge label="AI Reasoning" />
                        <p className="text-xs text-muted-foreground">{item.aiReasoning}</p>
                      </div>
                    )}

                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1 text-xs">
                        <span className="text-muted-foreground">Risk:</span>
                        <Badge
                          variant="outline"
                          className={cn(
                            'text-[10px]',
                            item.risk === 'High' && 'text-destructive border-destructive/30',
                            item.risk === 'Medium' && 'text-amber-400 border-amber-500/30',
                            item.risk === 'Low' && 'text-success border-success/30'
                          )}
                        >
                          {item.risk}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  {item.status === 'Pending' && (
                    <div className="flex shrink-0 flex-col gap-2">
                      <Button
                        size="sm"
                        className="gap-1.5 h-8"
                        onClick={() => handleApprove(item.id)}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="gap-1.5 h-8"
                      >
                        <Edit className="h-3.5 w-3.5" />Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="gap-1.5 h-8 text-destructive"
                        onClick={() => handleReject(item.id)}
                      >
                        <XCircle className="h-3.5 w-3.5" />Reject
                      </Button>
                    </div>
                  )}

                  {item.status === 'Approved' && (
                    <div className="flex shrink-0 items-center gap-1 text-xs text-success">
                      <CheckCircle2 className="h-4 w-4" />Approved
                    </div>
                  )}

                  {item.status === 'Rejected' && (
                    <div className="flex shrink-0 items-center gap-1 text-xs text-destructive">
                      <XCircle className="h-4 w-4" />Rejected
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <ShieldCheck className="h-12 w-12 text-muted-foreground/30 mb-2" />
            <div className="text-sm text-muted-foreground">No items in this category</div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
