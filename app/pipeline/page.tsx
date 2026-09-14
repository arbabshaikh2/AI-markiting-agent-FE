'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { StatCard } from '@/components/shared/stat-card';
import { mockDeals } from '@/lib/mock-data';
import type { LeadStage, Deal } from '@/lib/types';
import { cn } from '@/lib/utils';
import { DollarSign, Trophy, XCircle, TrendingUp, Calendar, Plus } from 'lucide-react';

const stages: LeadStage[] = ['New', 'Contacted', 'Replied', 'Interested', 'Qualified', 'Meeting', 'Proposal', 'Won', 'Lost'];

const stageColors: Record<string, string> = {
  New: 'border-l-zinc-500',
  Contacted: 'border-l-blue-500',
  Replied: 'border-l-cyan-500',
  Interested: 'border-l-teal-500',
  Qualified: 'border-l-amber-500',
  Meeting: 'border-l-orange-500',
  Proposal: 'border-l-purple-500',
  Won: 'border-l-success',
  Lost: 'border-l-destructive',
};

export default function PipelinePage() {
  const [deals, setDeals] = useState(mockDeals);

  const dealsByStage = (stage: LeadStage) => deals.filter((d) => d.stage === stage);
  const totalPipeline = deals.filter((d) => d.stage !== 'Won' && d.stage !== 'Lost').reduce((sum, d) => sum + d.value, 0);
  const wonDeals = deals.filter((d) => d.stage === 'Won');
  const lostDeals = deals.filter((d) => d.stage === 'Lost');
  const wonValue = wonDeals.reduce((sum, d) => sum + d.value, 0);
  const conversionRate = deals.length > 0 ? ((wonDeals.length / (wonDeals.length + lostDeals.length)) * 100).toFixed(1) : '0';
  const avgValue = wonDeals.length > 0 ? Math.round(wonValue / wonDeals.length) : 0;

  const onDragStart = (e: React.DragEvent, id: string) => { e.dataTransfer.setData('text/plain', id); };
  const onDrop = (e: React.DragEvent, stage: LeadStage) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain');
    setDeals((prev) => prev.map((d) => d.id === id ? { ...d, stage } : d));
  };

  return (
    <div className="animate-fade-in">
      <PageHeader title="Sales Pipeline" description="Drag deals between stages to update your pipeline.">
        <Button size="sm" className="gap-2"><Plus className="h-3.5 w-3.5" />Add Deal</Button>
      </PageHeader>

      {/* Metrics */}
      <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Total Pipeline" value={`$${(totalPipeline / 1000).toFixed(0)}K`} icon={DollarSign} accent="bg-primary/10 text-primary" />
        <StatCard label="Won" value={`$${(wonValue / 1000).toFixed(0)}K`} icon={Trophy} accent="bg-success/10 text-success" />
        <StatCard label="Conversion" value={`${conversionRate}%`} icon={TrendingUp} accent="bg-blue-500/10 text-blue-400" />
        <StatCard label="Avg Deal" value={`$${(avgValue / 1000).toFixed(0)}K`} icon={DollarSign} accent="bg-amber-500/10 text-amber-400" />
      </div>

      {/* Kanban Board */}
      <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-thin">
        {stages.map((stage) => {
          const stageDeals = dealsByStage(stage);
          const stageValue = stageDeals.reduce((sum, d) => sum + d.value, 0);
          return (
            <div
              key={stage}
              className="w-72 shrink-0"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => onDrop(e, stage)}
            >
              <div className="mb-2 flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <div className={cn('h-2 w-2 rounded-full', stage === 'Won' ? 'bg-success' : stage === 'Lost' ? 'bg-destructive' : 'bg-primary')} />
                  <span className="text-sm font-medium">{stage}</span>
                  <Badge variant="secondary" className="text-[10px]">{stageDeals.length}</Badge>
                </div>
                <span className="text-xs text-muted-foreground">${(stageValue / 1000).toFixed(0)}K</span>
              </div>
              <div className="space-y-2 min-h-[100px] rounded-lg border border-border bg-card/30 p-2">
                {stageDeals.map((deal) => (
                  <div
                    key={deal.id}
                    draggable
                    onDragStart={(e) => onDragStart(e, deal.id)}
                    className={cn('cursor-grab rounded-lg border border-border border-l-2 bg-card p-3 transition-all hover:shadow-md active:cursor-grabbing', stageColors[deal.stage])}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-sm font-medium">{deal.leadName}</div>
                        <div className="text-xs text-muted-foreground">{deal.companyName}</div>
                      </div>
                      <div className="text-sm font-bold text-primary">${(deal.value / 1000).toFixed(0)}K</div>
                    </div>
                    <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                      <span>{deal.ownerName}</span>
                      <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{deal.nextAction}</span>
                    </div>
                    <div className="mt-2 flex items-center gap-1">
                      <div className={cn('flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold',
                        deal.score >= 85 ? 'bg-red-500/15 text-red-400' : deal.score >= 70 ? 'bg-amber-500/15 text-amber-400' : 'bg-blue-500/15 text-blue-400'
                      )}>{deal.score}</div>
                      <span className="text-xs text-muted-foreground">Last: {deal.lastContact}</span>
                    </div>
                  </div>
                ))}
                {stageDeals.length === 0 && (
                  <div className="flex h-20 items-center justify-center text-xs text-muted-foreground/50">Drop deals here</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
