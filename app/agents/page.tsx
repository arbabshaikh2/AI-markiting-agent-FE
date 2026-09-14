'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Progress } from '@/components/ui/progress';
import { AIBadge } from '@/components/shared/ai-badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockAgents } from '@/lib/mock-data';
import type { AIAgent } from '@/lib/types';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard, Search, Users, FileText, Image, TrendingUp, Mail,
  Share2, MessageSquare, BarChart3, Bot, Settings, Activity, Wrench,
  Shield, Clock, CheckCircle2,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard, Search, Users, FileText, Image, TrendingUp, Mail,
  Share2, MessageSquare, BarChart3,
};

const statusColors: Record<string, string> = {
  Active: 'bg-success/15 text-success',
  Running: 'bg-primary/15 text-primary',
  Idle: 'bg-muted text-muted-foreground',
  Error: 'bg-destructive/15 text-destructive',
  Disabled: 'bg-muted text-muted-foreground',
};

export default function AgentsPage() {
  const [agents, setAgents] = useState(mockAgents);
  const [selectedAgent, setSelectedAgent] = useState<AIAgent | null>(null);

  const toggleAgent = (id: string) => {
    setAgents((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, enabled: !a.enabled, status: !a.enabled ? 'Active' : 'Disabled' } : a
      )
    );
  };

  return (
    <div className="animate-fade-in">
      <PageHeader title="AI Agents" description="Your AI workforce — each agent specializes in a different part of your marketing and sales operation.">
        <Button variant="outline" size="sm" className="gap-2">
          <Settings className="h-3.5 w-3.5" />
          Configure
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {agents.map((agent) => {
          const Icon = iconMap[agent.icon] || Bot;
          return (
            <Card
              key={agent.id}
              className="cursor-pointer transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
              onClick={() => setSelectedAgent(agent)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{agent.name}</CardTitle>
                      <div className="text-xs text-muted-foreground">{agent.type}</div>
                    </div>
                  </div>
                  <Switch
                    checked={agent.enabled}
                    onCheckedChange={() => toggleAgent(agent.id)}
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">{agent.description}</p>

                <div className="flex flex-wrap gap-1">
                  {agent.capabilities.slice(0, 3).map((cap) => (
                    <Badge key={cap} variant="secondary" className="text-[10px]">{cap}</Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <span className={cn('rounded-md px-2 py-0.5 text-xs font-medium', statusColors[agent.status])}>
                    {agent.status}
                  </span>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3 text-success" />
                      {agent.successRate}%
                    </span>
                    <span className="flex items-center gap-1">
                      <Activity className="h-3 w-3" />
                      {agent.tasksCompleted}
                    </span>
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Success Rate</span>
                    <span className="font-medium">{agent.successRate}%</span>
                  </div>
                  <Progress value={agent.successRate} className="h-1.5" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Agent Detail Dialog */}
      <Dialog open={!!selectedAgent} onOpenChange={(open) => !open && setSelectedAgent(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto scrollbar-thin">
          {selectedAgent && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    {(() => { const Icon = iconMap[selectedAgent.icon] || Bot; return <Icon className="h-6 w-6" />; })()}
                  </div>
                  <div>
                    <DialogTitle className="text-xl">{selectedAgent.name}</DialogTitle>
                    <div className="flex items-center gap-2 mt-1">
                      <AIBadge />
                      <span className={cn('rounded-md px-2 py-0.5 text-xs font-medium', statusColors[selectedAgent.status])}>
                        {selectedAgent.status}
                      </span>
                    </div>
                  </div>
                </div>
              </DialogHeader>

              <Tabs defaultValue="overview">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="tools">Tools</TabsTrigger>
                  <TabsTrigger value="activity">Activity</TabsTrigger>
                  <TabsTrigger value="limits">Limits</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4 mt-4">
                  <div>
                    <h4 className="text-sm font-semibold mb-2">Description</h4>
                    <p className="text-sm text-muted-foreground">{selectedAgent.description}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold mb-2">Capabilities</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedAgent.capabilities.map((cap) => (
                        <Badge key={cap} variant="secondary">{cap}</Badge>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-lg border border-border p-3">
                      <div className="text-xs text-muted-foreground">Tasks Completed</div>
                      <div className="text-xl font-bold mt-1">{selectedAgent.tasksCompleted}</div>
                    </div>
                    <div className="rounded-lg border border-border p-3">
                      <div className="text-xs text-muted-foreground">Success Rate</div>
                      <div className="text-xl font-bold mt-1">{selectedAgent.successRate}%</div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="tools" className="space-y-3 mt-4">
                  <div>
                    <h4 className="text-sm font-semibold mb-2 flex items-center gap-2"><Wrench className="h-4 w-4" />Tools</h4>
                    <div className="space-y-2">
                      {selectedAgent.tools.map((tool) => (
                        <div key={tool} className="flex items-center gap-2 rounded-lg border border-border p-3">
                          <div className="h-2 w-2 rounded-full bg-success" />
                          <span className="text-sm">{tool}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold mb-2 flex items-center gap-2"><Shield className="h-4 w-4" />Permissions</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between rounded-lg border border-border p-3">
                        <span className="text-sm">Can send messages</span>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between rounded-lg border border-border p-3">
                        <span className="text-sm">Can create campaigns</span>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between rounded-lg border border-border p-3">
                        <span className="text-sm">Requires approval for actions</span>
                        <Switch defaultChecked />
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="activity" className="space-y-2 mt-4">
                  <h4 className="text-sm font-semibold mb-2 flex items-center gap-2"><Activity className="h-4 w-4" />Recent Activity</h4>
                  {[
                    { action: 'Generated 5 LinkedIn posts', time: '2 hours ago', status: 'Success' },
                    { action: 'Analyzed conversation with John Smith', time: '4 hours ago', status: 'Success' },
                    { action: 'Scored 12 new leads', time: '6 hours ago', status: 'Success' },
                    { action: 'Failed to generate image', time: '8 hours ago', status: 'Failed' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 rounded-lg border border-border p-3">
                      <div className={cn('h-2 w-2 rounded-full', item.status === 'Success' ? 'bg-success' : 'bg-destructive')} />
                      <span className="flex-1 text-sm">{item.action}</span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="h-3 w-3" />{item.time}</span>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="limits" className="space-y-3 mt-4">
                  <h4 className="text-sm font-semibold mb-2">Rate Limits</h4>
                  {[
                    { label: 'Max actions per hour', value: 50, max: 50 },
                    { label: 'Daily message limit', value: 120, max: 200 },
                    { label: 'API calls today', value: 340, max: 500 },
                  ].map((limit) => (
                    <div key={limit.label}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">{limit.label}</span>
                        <span>{limit.value} / {limit.max}</span>
                      </div>
                      <Progress value={(limit.value / limit.max) * 100} className="h-1.5" />
                    </div>
                  ))}
                </TabsContent>
              </Tabs>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
