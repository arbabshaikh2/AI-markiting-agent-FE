'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { AIBadge } from '@/components/shared/ai-badge';
import { mockTasks } from '@/lib/mock-data';
import type { TaskStatus, TaskPriority } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Plus, CheckCircle2, Clock, AlertCircle, Calendar, Check } from 'lucide-react';

const statusTabs: (TaskStatus | 'All')[] = ['All', 'Today', 'Upcoming', 'Overdue', 'Completed'];

const priorityColors: Record<TaskPriority, string> = {
  Urgent: 'bg-destructive/15 text-destructive',
  High: 'bg-red-500/15 text-red-400',
  Medium: 'bg-amber-500/15 text-amber-400',
  Low: 'bg-blue-500/15 text-blue-400',
};

export default function TasksPage() {
  const [activeTab, setActiveTab] = useState<TaskStatus | 'All'>('All');
  const [tasks, setTasks] = useState(mockTasks);

  const filtered = activeTab === 'All' ? tasks : tasks.filter((t) => t.status === activeTab);

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => t.id === id ? { ...t, completed: !t.completed, status: !t.completed ? 'Completed' as TaskStatus : 'Today' as TaskStatus } : t));
  };

  return (
    <div className="animate-fade-in">
      <PageHeader title="Tasks" description="Your to-do list — AI-generated tasks are marked with an AI badge.">
        <Button size="sm" className="gap-2"><Plus className="h-3.5 w-3.5" />New Task</Button>
      </PageHeader>

      {/* Tabs */}
      <div className="mb-4 flex flex-wrap gap-2">
        {statusTabs.map((tab) => {
          const count = tab === 'All' ? tasks.length : tasks.filter((t) => t.status === tab).length;
          return (
            <button key={tab} onClick={() => setActiveTab(tab)} className={cn(
              'flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm transition-colors',
              activeTab === tab ? 'border-primary/50 bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:bg-secondary'
            )}>
              {tab}
              <Badge variant="secondary" className="text-[10px]">{count}</Badge>
            </button>
          );
        })}
      </div>

      {/* Task List */}
      <div className="space-y-2">
        {filtered.map((task) => (
          <Card key={task.id} className={cn('transition-colors', task.completed && 'opacity-60')}>
            <CardContent className="flex items-start gap-3 p-4">
              <button onClick={() => toggleTask(task.id)} className={cn(
                'mt-0.5 flex h-5 w-5 items-center justify-center rounded-full border transition-colors',
                task.completed ? 'border-success bg-success text-success-foreground' : 'border-muted-foreground hover:border-primary'
              )}>
                {task.completed && <Check className="h-3 w-3" />}
              </button>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className={cn('text-sm font-medium', task.completed && 'line-through')}>{task.title}</span>
                  {task.isAI && <AIBadge />}
                </div>
                {task.companyName && <div className="mt-0.5 text-xs text-muted-foreground">{task.leadName} · {task.companyName}</div>}
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <Badge variant="outline" className={cn('text-[10px]', priorityColors[task.priority])}>{task.priority}</Badge>
                  {task.status === 'Overdue' && <span className="flex items-center gap-1 text-[10px] text-destructive"><AlertCircle className="h-3 w-3" />Overdue</span>}
                  {task.campaignName && <Badge variant="secondary" className="text-[10px]">{task.campaignName}</Badge>}
                  {task.assignedTo && <span className="text-[10px] text-muted-foreground">{task.assignedTo}</span>}
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="flex items-center gap-1 text-xs text-muted-foreground"><Calendar className="h-3 w-3" />{new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <Card><CardContent className="flex flex-col items-center justify-center py-16">
          <CheckCircle2 className="h-12 w-12 text-muted-foreground/30 mb-2" />
          <div className="text-sm text-muted-foreground">No tasks in this category</div>
        </CardContent></Card>
      )}
    </div>
  );
}
