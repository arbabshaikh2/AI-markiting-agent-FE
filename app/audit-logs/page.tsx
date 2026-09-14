'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AIBadge } from '@/components/shared/ai-badge';
import { mockAuditLogs } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import {
  Search, Download, CheckCircle2, XCircle, AlertTriangle,
  Bot, User, Server, Mail, Facebook, Instagram, Linkedin, MessageCircle,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const actorTypeIcons: Record<string, LucideIcon> = {
  'AI Agent': Bot,
  User,
  System: Server,
};

const channelIcons: Record<string, LucideIcon> = {
  Email: Mail, Facebook, Instagram, LinkedIn: Linkedin, WhatsApp: MessageCircle,
};

const statusConfig: Record<string, { icon: LucideIcon; color: string }> = {
  Success: { icon: CheckCircle2, color: 'text-success' },
  Failed: { icon: XCircle, color: 'text-destructive' },
  Warning: { icon: AlertTriangle, color: 'text-amber-400' },
};

export default function AuditLogsPage() {
  const [search, setSearch] = useState('');
  const [actorFilter, setActorFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = mockAuditLogs.filter((log) => {
    const matchSearch = !search || log.action.toLowerCase().includes(search.toLowerCase()) || log.resource.toLowerCase().includes(search.toLowerCase()) || log.actor.toLowerCase().includes(search.toLowerCase());
    const matchActor = actorFilter === 'all' || log.actorType === actorFilter;
    const matchStatus = statusFilter === 'all' || log.status === statusFilter;
    return matchSearch && matchActor && matchStatus;
  });

  return (
    <div className="animate-fade-in">
      <PageHeader title="Audit Logs" description="Every important action in your workspace — who did what, when, and the result.">
        <Button variant="outline" size="sm" className="gap-2">
          <Download className="h-3.5 w-3.5" />
          Export
        </Button>
      </PageHeader>

      {/* Filters */}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search logs..."
            className="pl-9"
          />
        </div>
        <Select value={actorFilter} onValueChange={setActorFilter}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Actor" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Actors</SelectItem>
            <SelectItem value="User">Users</SelectItem>
            <SelectItem value="AI Agent">AI Agents</SelectItem>
            <SelectItem value="System">System</SelectItem>
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="Success">Success</SelectItem>
            <SelectItem value="Failed">Failed</SelectItem>
            <SelectItem value="Warning">Warning</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Log Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="p-3 text-left font-medium">Time</th>
                  <th className="p-3 text-left font-medium">Actor</th>
                  <th className="p-3 text-left font-medium">Action</th>
                  <th className="p-3 text-left font-medium">Resource</th>
                  <th className="p-3 text-left font-medium">Channel</th>
                  <th className="p-3 text-left font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((log) => {
                  const ActorIcon = actorTypeIcons[log.actorType] || User;
                  const StatusIcon = statusConfig[log.status]?.icon || CheckCircle2;
                  const ChannelIcon = log.channel ? channelIcons[log.channel] : null;
                  return (
                    <tr key={log.id} className="border-b border-border/50 transition-colors hover:bg-secondary/30">
                      <td className="p-3 text-xs text-muted-foreground whitespace-nowrap">
                        {new Date(log.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                        <div className="text-[10px] text-muted-foreground/60">
                          {new Date(log.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <div className={cn(
                            'flex h-7 w-7 items-center justify-center rounded-lg',
                            log.actorType === 'AI Agent' ? 'bg-primary/10 text-primary' : log.actorType === 'System' ? 'bg-secondary text-muted-foreground' : 'bg-secondary text-muted-foreground'
                          )}>
                            <ActorIcon className="h-3.5 w-3.5" />
                          </div>
                          <div>
                            <div className="text-xs font-medium">{log.actor}</div>
                            {log.actorType === 'AI Agent' && <AIBadge label="AI" />}
                          </div>
                        </div>
                      </td>
                      <td className="p-3 text-xs">{log.action}</td>
                      <td className="p-3 text-xs text-muted-foreground">{log.resource}</td>
                      <td className="p-3">
                        {ChannelIcon ? (
                          <div className="flex items-center gap-1">
                            <ChannelIcon className="h-3.5 w-3.5 text-muted-foreground" />
                            <span className="text-xs">{log.channel}</span>
                          </div>
                        ) : (
                          <span className="text-xs text-muted-foreground/50">—</span>
                        )}
                      </td>
                      <td className="p-3">
                        <div className={cn('flex items-center gap-1 text-xs', statusConfig[log.status]?.color)}>
                          <StatusIcon className="h-3.5 w-3.5" />
                          {log.status}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {filtered.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="text-sm text-muted-foreground">No logs found matching your filters.</div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
