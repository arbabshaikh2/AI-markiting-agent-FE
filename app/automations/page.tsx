'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { StatCard } from '@/components/shared/stat-card';
import { AIBadge } from '@/components/shared/ai-badge';
import { mockAutomations, mockAutomationJobs } from '@/lib/mock-data';
import type { AutomationStep } from '@/lib/types';
import { cn } from '@/lib/utils';
import {
  Plus, Zap, Pause, Play, StopCircle, RefreshCw, ArrowRight,
  CheckCircle2, Clock, XCircle, Loader2, Settings, ChevronRight,
} from 'lucide-react';

const stepIcons: Record<AutomationStep['type'], string> = {
  Trigger: 'bg-blue-500/10 text-blue-400',
  Condition: 'bg-amber-500/10 text-amber-400',
  'AI Action': 'bg-primary/10 text-primary',
  'Channel Action': 'bg-green-500/10 text-green-400',
  Wait: 'bg-zinc-500/10 text-zinc-400',
  'Follow-up': 'bg-purple-500/10 text-purple-400',
};

export default function AutomationsPage() {
  const [selectedJob, setSelectedJob] = useState<string | null>(null);

  const active = mockAutomations.filter((a) => a.status === 'Active').length;
  const paused = mockAutomations.filter((a) => a.status === 'Paused').length;
  const completed = mockAutomations.filter((a) => a.status === 'Completed').length;
  const failed = mockAutomations.filter((a) => a.status === 'Failed').length;

  const job = mockAutomationJobs.find((j) => j.id === selectedJob);

  return (
    <div className="animate-fade-in">
      <PageHeader title="Automation Hub" description="Build AI-powered automations that run your marketing and sales on autopilot.">
        <Button size="sm" className="gap-2"><Plus className="h-3.5 w-3.5" />Create Automation</Button>
      </PageHeader>

      {/* Stats */}
      <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Active" value={active} icon={Zap} accent="bg-success/10 text-success" />
        <StatCard label="Paused" value={paused} icon={Pause} accent="bg-amber-500/10 text-amber-400" />
        <StatCard label="Completed" value={completed} icon={CheckCircle2} accent="bg-blue-500/10 text-blue-400" />
        <StatCard label="Failed" value={failed} icon={XCircle} accent="bg-destructive/10 text-destructive" />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Automations List */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-sm font-semibold">Automations</h3>
          {mockAutomations.map((auto) => (
            <Card key={auto.id} className="cursor-pointer transition-all hover:border-primary/30">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-base">{auto.name}</CardTitle>
                    <p className="mt-1 text-sm text-muted-foreground">{auto.description}</p>
                  </div>
                  <Badge variant={auto.status === 'Active' ? 'default' : 'secondary'} className={cn('shrink-0', auto.status === 'Active' && 'bg-success/15 text-success border-success/30')}>{auto.status}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                {/* Flow visualization */}
                <div className="mb-4 flex flex-wrap items-center gap-1.5">
                  {auto.steps.map((step, idx) => (
                    <div key={step.id} className="flex items-center gap-1.5">
                      <div className={cn('flex items-center gap-1.5 rounded-md px-2 py-1 text-xs', stepIcons[step.type])}>
                        <span className="font-medium">{step.label}</span>
                      </div>
                      {idx < auto.steps.length - 1 && <ArrowRight className="h-3 w-3 text-muted-foreground" />}
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{auto.triggered} triggered</span>
                    <span>{auto.successRate}% success</span>
                  </div>
                  <div className="flex gap-1">
                    {auto.status === 'Active' ? <Button size="sm" variant="ghost" className="h-7 gap-1 text-xs"><Pause className="h-3 w-3" />Pause</Button> : <Button size="sm" variant="ghost" className="h-7 gap-1 text-xs"><Play className="h-3 w-3" />Resume</Button>}
                    <Button size="sm" variant="ghost" className="h-7 gap-1 text-xs"><Settings className="h-3 w-3" />Edit</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Active Jobs */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold">Active Jobs</h3>
          {mockAutomationJobs.map((j) => (
            <Card key={j.id} className="cursor-pointer transition-all hover:border-primary/30" onClick={() => setSelectedJob(j.id)}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-medium">{j.leadName}</div>
                  <Badge variant={j.status === 'Running' ? 'default' : j.status === 'Completed' ? 'secondary' : j.status === 'Waiting' ? 'outline' : 'destructive'}
                    className={cn('text-xs', j.status === 'Running' && 'bg-primary/15 text-primary', j.status === 'Completed' && 'bg-success/15 text-success', j.status === 'Waiting' && 'text-amber-400')}>
                    {j.status}
                  </Badge>
                </div>
                <div className="text-xs text-muted-foreground mb-2">{j.companyName}</div>
                <div className="text-xs text-muted-foreground mb-2">{j.currentStep}</div>
                <Progress value={j.progress} className="h-1.5 mb-2" />
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{j.progress}% complete</span>
                  <span>{new Date(j.startedAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Job Detail */}
      {job && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={() => setSelectedJob(null)}>
          <Card className="max-w-2xl w-full max-h-[80vh] overflow-y-auto scrollbar-thin" onClick={(e) => e.stopPropagation()}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div><CardTitle>Job Detail</CardTitle><div className="text-xs text-muted-foreground mt-1">{job.automationName}</div></div>
                <Button size="icon" variant="ghost" onClick={() => setSelectedJob(null)}><XCircle className="h-4 w-4" /></Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-muted-foreground">Job ID:</span> <span className="font-mono">{job.id}</span></div>
                <div><span className="text-muted-foreground">Lead:</span> <span className="font-medium">{job.leadName}</span></div>
                <div><span className="text-muted-foreground">Company:</span> <span>{job.companyName}</span></div>
                <div><span className="text-muted-foreground">Status:</span> <Badge variant="outline">{job.status}</Badge></div>
                <div><span className="text-muted-foreground">Started:</span> <span>{new Date(job.startedAt).toLocaleString()}</span></div>
                <div><span className="text-muted-foreground">Next:</span> <span>{job.nextAction}</span></div>
              </div>
              <div><div className="mb-1 flex justify-between text-sm"><span className="text-muted-foreground">Progress</span><span className="font-medium">{job.progress}%</span></div><Progress value={job.progress} /></div>

              <div>
                <h4 className="text-sm font-semibold mb-3">Execution Timeline</h4>
                <div className="space-y-3">
                  {job.logs.map((log, i) => (
                    <div key={log.id} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div className={cn('flex h-7 w-7 items-center justify-center rounded-full',
                          log.status === 'Complete' ? 'bg-success/10 text-success' : log.status === 'Running' ? 'bg-primary/10 text-primary' : log.status === 'Failed' ? 'bg-destructive/10 text-destructive' : 'bg-amber-500/10 text-amber-400')}>
                          {log.status === 'Complete' ? <CheckCircle2 className="h-3.5 w-3.5" /> : log.status === 'Running' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : log.status === 'Waiting' ? <Clock className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
                        </div>
                        {i < job.logs.length - 1 && <div className="w-px flex-1 bg-border mt-1" />}
                      </div>
                      <div className="flex-1 pb-3">
                        <div className="text-sm font-medium">{log.step}</div>
                        {log.detail && <div className="text-xs text-muted-foreground mt-0.5">{log.detail}</div>}
                        <div className="text-xs text-muted-foreground mt-0.5">{new Date(log.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 border-t border-border pt-4">
                {job.status === 'Running' ? <Button size="sm" variant="outline" className="gap-1.5"><Pause className="h-3.5 w-3.5" />Pause</Button> : <Button size="sm" variant="outline" className="gap-1.5"><Play className="h-3.5 w-3.5" />Resume</Button>}
                <Button size="sm" variant="outline" className="gap-1.5"><StopCircle className="h-3.5 w-3.5" />Stop</Button>
                <Button size="sm" variant="outline" className="gap-1.5"><RefreshCw className="h-3.5 w-3.5" />Retry</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
