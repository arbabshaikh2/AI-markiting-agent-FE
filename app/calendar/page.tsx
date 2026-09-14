'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ContentStatusBadge } from '@/components/shared/status-badges';
import { mockContent } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { Plus, ChevronLeft, ChevronRight, CalendarDays, List } from 'lucide-react';

const daysInMonth = 30;
const startDay = 1; // Monday
const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function CalendarPage() {
  const [view, setView] = useState<'month' | 'week' | 'day' | 'list'>('month');

  const getContentForDay = (day: number) => {
    return mockContent.filter((c) => {
      if (c.scheduledAt) return new Date(c.scheduledAt).getDate() === day;
      if (c.publishedAt) return new Date(c.publishedAt).getDate() === day;
      return false;
    });
  };

  return (
    <div className="animate-fade-in">
      <PageHeader title="Content Calendar" description="Plan, schedule, and publish your content across all platforms.">
        <div className="flex items-center gap-2">
          <Select value={view} onValueChange={(v) => setView(v as typeof view)}>
            <SelectTrigger className="w-[100px]"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="month">Month</SelectItem>
              <SelectItem value="week">Week</SelectItem>
              <SelectItem value="day">Day</SelectItem>
              <SelectItem value="list">List</SelectItem>
            </SelectContent>
          </Select>
          <Button size="sm" className="gap-2"><Plus className="h-3.5 w-3.5" />Create</Button>
        </div>
      </PageHeader>

      {/* Filters */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Select defaultValue="all">
          <SelectTrigger className="w-[120px]"><SelectValue placeholder="Platform" /></SelectTrigger>
          <SelectContent><SelectItem value="all">All Platforms</SelectItem><SelectItem value="LinkedIn">LinkedIn</SelectItem><SelectItem value="Instagram">Instagram</SelectItem><SelectItem value="Facebook">Facebook</SelectItem><SelectItem value="X">X</SelectItem></SelectContent>
        </Select>
        <Select defaultValue="all">
          <SelectTrigger className="w-[120px]"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent><SelectItem value="all">All Status</SelectItem><SelectItem value="Draft">Draft</SelectItem><SelectItem value="Scheduled">Scheduled</SelectItem><SelectItem value="Published">Published</SelectItem><SelectItem value="Needs Approval">Needs Approval</SelectItem></SelectContent>
        </Select>
        <Select defaultValue="all">
          <SelectTrigger className="w-[140px]"><SelectValue placeholder="Campaign" /></SelectTrigger>
          <SelectContent><SelectItem value="all">All Campaigns</SelectItem><SelectItem value="cam1">US Hotel Buyers</SelectItem><SelectItem value="cam2">Resort Chain</SelectItem></SelectContent>
        </Select>
      </div>

      {view === 'month' && (
        <Card>
          <CardContent className="p-4">
            {/* Month navigation */}
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button size="icon" variant="ghost" className="h-8 w-8"><ChevronLeft className="h-4 w-4" /></Button>
                <span className="text-sm font-semibold">September 2026</span>
                <Button size="icon" variant="ghost" className="h-8 w-8"><ChevronRight className="h-4 w-4" /></Button>
              </div>
              <Button size="sm" variant="outline" className="text-xs">Today</Button>
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-px rounded-lg overflow-hidden border border-border">
              {weekDays.map((day) => (
                <div key={day} className="bg-secondary/50 p-2 text-center text-xs font-medium text-muted-foreground">{day}</div>
              ))}
              {Array.from({ length: startDay - 1 }).map((_, i) => (
                <div key={`empty-${i}`} className="min-h-[100px] bg-card/30" />
              ))}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const dayContent = getContentForDay(day);
                const isToday = day === 10;
                return (
                  <div key={day} className={cn('min-h-[100px] bg-card/30 p-1.5 transition-colors hover:bg-secondary/30', isToday && 'bg-primary/5')}>
                    <div className={cn('mb-1 text-xs font-medium', isToday ? 'flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground' : 'text-muted-foreground')}>{day}</div>
                    <div className="space-y-1">
                      {dayContent.slice(0, 2).map((content) => (
                        <div key={content.id} className="cursor-pointer rounded border border-border bg-secondary/50 p-1 text-[10px] transition-colors hover:border-primary/50">
                          <div className="flex items-center gap-1">
                            <Badge variant="secondary" className="text-[8px] px-1 py-0">{content.type.split(' ')[0]}</Badge>
                            <span className="truncate">{content.title}</span>
                          </div>
                        </div>
                      ))}
                      {dayContent.length > 2 && <div className="text-[10px] text-muted-foreground">+{dayContent.length - 2} more</div>}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {view === 'week' && (
        <Card>
          <CardContent className="p-4">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button size="icon" variant="ghost" className="h-8 w-8"><ChevronLeft className="h-4 w-4" /></Button>
                <span className="text-sm font-semibold">Sep 7 – 13, 2026</span>
                <Button size="icon" variant="ghost" className="h-8 w-8"><ChevronRight className="h-4 w-4" /></Button>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-2">
              {weekDays.map((day, i) => {
                const dayNum = 7 + i;
                const dayContent = getContentForDay(dayNum);
                return (
                  <div key={day} className="min-h-[300px] rounded-lg border border-border bg-card/30 p-2">
                    <div className="mb-2 text-xs font-medium text-muted-foreground">{day} {dayNum}</div>
                    <div className="space-y-1.5">
                      {dayContent.map((content) => (
                        <div key={content.id} className="cursor-pointer rounded-md border border-border bg-secondary/50 p-2 text-xs transition-colors hover:border-primary/50">
                          <div className="flex items-center justify-between mb-1">
                            <Badge variant="secondary" className="text-[8px] px-1 py-0">{content.platform || content.type.split(' ')[0]}</Badge>
                            <ContentStatusBadge status={content.status} />
                          </div>
                          <div className="font-medium line-clamp-1">{content.title}</div>
                          {content.scheduledAt && <div className="text-[10px] text-muted-foreground mt-0.5">{new Date(content.scheduledAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</div>}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {view === 'day' && (
        <Card>
          <CardContent className="p-4">
            <div className="mb-4 text-sm font-semibold">September 10, 2026</div>
            <div className="space-y-2">
              {mockContent.filter((c) => c.scheduledAt || c.publishedAt).slice(0, 6).map((content) => (
                <div key={content.id} className="flex items-start gap-3 rounded-lg border border-border p-3 transition-colors hover:bg-secondary/30">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><CalendarDays className="h-5 w-5" /></div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2"><span className="text-sm font-medium">{content.title}</span><ContentStatusBadge status={content.status} /></div>
                    <div className="text-xs text-muted-foreground mt-0.5">{content.type} · {content.platform}</div>
                  </div>
                  <div className="text-xs text-muted-foreground">{content.scheduledAt ? new Date(content.scheduledAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : ''}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {view === 'list' && (
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="p-3 text-left font-medium">Title</th><th className="p-3 text-left font-medium">Type</th><th className="p-3 text-left font-medium">Platform</th><th className="p-3 text-left font-medium">Status</th><th className="p-3 text-left font-medium">Scheduled</th><th className="p-3 text-left font-medium">Campaign</th>
                </tr></thead>
                <tbody>
                  {mockContent.map((content) => (
                    <tr key={content.id} className="border-b border-border/50 hover:bg-secondary/30 cursor-pointer">
                      <td className="p-3 font-medium">{content.title}</td>
                      <td className="p-3 text-muted-foreground">{content.type}</td>
                      <td className="p-3 text-muted-foreground">{content.platform || '—'}</td>
                      <td className="p-3"><ContentStatusBadge status={content.status} /></td>
                      <td className="p-3 text-xs text-muted-foreground">{content.scheduledAt ? new Date(content.scheduledAt).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—'}</td>
                      <td className="p-3 text-xs text-muted-foreground">{content.campaignName || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
