'use client';

import { PageHeader } from '@/components/layout/page-header';
import { StatCard } from '@/components/shared/stat-card';
import { AIBadge } from '@/components/shared/ai-badge';
import { DemoBadge } from '@/components/shared/demo-badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Users, Flame, Megaphone, Inbox, Mail, MessageSquare, Calendar, Trophy, DollarSign,
  TrendingUp, ArrowUpRight, Sparkles, CheckCircle2, Clock, AlertCircle,
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip,
  CartesianGrid, PieChart, Pie, Cell, Legend, LineChart, Line,
} from 'recharts';
import { mockTasks, mockAnalyticsInsights } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

const kpiCards = [
  { label: 'Total Leads', value: '1,247', change: '+12.5%', trend: 'up' as const, icon: Users, accent: 'bg-blue-500/10 text-blue-400' },
  { label: 'Hot Leads', value: '38', change: '+8.2%', trend: 'up' as const, icon: Flame, accent: 'bg-red-500/10 text-red-400' },
  { label: 'Active Campaigns', value: '6', change: '+2', trend: 'up' as const, icon: Megaphone, accent: 'bg-primary/10 text-primary' },
  { label: 'Messages', value: '342', change: '+24%', trend: 'up' as const, icon: Inbox, accent: 'bg-amber-500/10 text-amber-400' },
  { label: 'Emails Sent', value: '1,580', change: '+15.3%', trend: 'up' as const, icon: Mail, accent: 'bg-purple-500/10 text-purple-400' },
  { label: 'Replies', value: '147', change: '+9.4%', trend: 'up' as const, icon: MessageSquare, accent: 'bg-success/10 text-success' },
  { label: 'Meetings', value: '23', change: '+4', trend: 'up' as const, icon: Calendar, accent: 'bg-cyan-500/10 text-cyan-400' },
  { label: 'Deals Won', value: '8', change: '+2', trend: 'up' as const, icon: Trophy, accent: 'bg-success/10 text-success' },
  { label: 'Revenue', value: '$485K', change: '+22.1%', trend: 'up' as const, icon: DollarSign, accent: 'bg-green-500/10 text-green-400' },
];

const funnelData = [
  { stage: 'Leads', value: 1247 },
  { stage: 'Contacted', value: 890 },
  { stage: 'Replied', value: 147 },
  { stage: 'Interested', value: 89 },
  { stage: 'Meetings', value: 23 },
  { stage: 'Won', value: 8 },
];

const outreachData = [
  { day: 'Mon', emails: 120, social: 45, whatsapp: 30 },
  { day: 'Tue', emails: 180, social: 60, whatsapp: 25 },
  { day: 'Wed', emails: 95, social: 80, whatsapp: 40 },
  { day: 'Thu', emails: 210, social: 55, whatsapp: 35 },
  { day: 'Fri', emails: 165, social: 70, whatsapp: 28 },
  { day: 'Sat', emails: 40, social: 30, whatsapp: 15 },
  { day: 'Sun', emails: 25, social: 20, whatsapp: 10 },
];

const responseRateData = [
  { week: 'W1', rate: 8.2 },
  { week: 'W2', rate: 9.5 },
  { week: 'W3', rate: 11.3 },
  { week: 'W4', rate: 10.8 },
  { week: 'W5', rate: 12.1 },
  { week: 'W6', rate: 13.7 },
];

const channelData = [
  { name: 'Email', value: 45, color: '#0EA5E9' },
  { name: 'LinkedIn', value: 25, color: '#10B981' },
  { name: 'Instagram', value: 15, color: '#F59E0B' },
  { name: 'WhatsApp', value: 10, color: '#22C55E' },
  { name: 'Facebook', value: 5, color: '#6366F1' },
];

const contentData = [
  { name: 'LinkedIn', posts: 12, engagement: 85 },
  { name: 'Instagram', posts: 8, engagement: 92 },
  { name: 'Facebook', posts: 6, engagement: 68 },
  { name: 'Email', posts: 15, engagement: 78 },
  { name: 'Blog', posts: 4, engagement: 88 },
];

const recentActivity = [
  { id: '1', actor: 'AI Lead Agent', action: 'discovered a new lead', target: 'Lisa Anderson — Sunrise Hospitality', time: '2 min ago', isAI: true },
  { id: '2', actor: 'John Smith', action: 'replied to your email', target: 'Pricing request', time: '30 min ago', isAI: false },
  { id: '3', actor: 'AI Content Agent', action: 'generated 5 LinkedIn posts', target: 'Hotel Buyers campaign', time: '1 hour ago', isAI: true },
  { id: '4', actor: 'Sarah Lee', action: 'approved content', target: 'Instagram Post — Premium Towel Showcase', time: '2 hours ago', isAI: false },
  { id: '5', actor: 'System', action: 'published post', target: 'LinkedIn — Why Hotel Linen Quality Matters', time: '3 hours ago', isAI: false },
  { id: '6', actor: 'AI Email Agent', action: 'sent 120 emails', target: 'US Hotel Buyers Outreach campaign', time: '4 hours ago', isAI: true },
];

export default function DashboardPage() {
  const todayTasks = mockTasks.filter(t => t.status === 'Today' || t.status === 'Overdue').slice(0, 5);

  return (
    <div className="animate-fade-in">
      <PageHeader title="Good morning, John" description="Your marketing and sales activity today — September 10, 2026">
        <DemoBadge />
        <Button variant="outline" size="sm" className="gap-2">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          Ask AI
        </Button>
        <Button size="sm" className="gap-2">
          <TrendingUp className="h-3.5 w-3.5" />
          View Reports
        </Button>
      </PageHeader>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {kpiCards.map((kpi) => (
          <StatCard key={kpi.label} {...kpi} />
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Lead Funnel */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-base">Lead Funnel</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={funnelData} layout="vertical" margin={{ left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 22% 16%)" />
                <XAxis type="number" stroke="hsl(215 16% 55%)" fontSize={11} />
                <YAxis dataKey="stage" type="category" stroke="hsl(215 16% 55%)" fontSize={11} width={70} />
                <Tooltip
                  contentStyle={{ background: 'hsl(222 44% 8%)', border: '1px solid hsl(222 22% 16%)', borderRadius: '8px', fontSize: '12px' }}
                />
                <Bar dataKey="value" fill="#0EA5E9" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Outreach Activity */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Outreach Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={outreachData} margin={{ left: -20, right: 10 }}>
                <defs>
                  <linearGradient id="emailGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="socialGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="waGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 22% 16%)" />
                <XAxis dataKey="day" stroke="hsl(215 16% 55%)" fontSize={11} />
                <YAxis stroke="hsl(215 16% 55%)" fontSize={11} />
                <Tooltip
                  contentStyle={{ background: 'hsl(222 44% 8%)', border: '1px solid hsl(222 22% 16%)', borderRadius: '8px', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="emails" stroke="#0EA5E9" fill="url(#emailGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="social" stroke="#10B981" fill="url(#socialGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="whatsapp" stroke="#F59E0B" fill="url(#waGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Response Rate */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Response Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={responseRateData} margin={{ left: -20, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 22% 16%)" />
                <XAxis dataKey="week" stroke="hsl(215 16% 55%)" fontSize={11} />
                <YAxis stroke="hsl(215 16% 55%)" fontSize={11} />
                <Tooltip
                  contentStyle={{ background: 'hsl(222 44% 8%)', border: '1px solid hsl(222 22% 16%)', borderRadius: '8px', fontSize: '12px' }}
                />
                <Line type="monotone" dataKey="rate" stroke="#10B981" strokeWidth={2} dot={{ fill: '#10B981', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Channel Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Channel Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={channelData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={2}>
                  {channelData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: 'hsl(222 44% 8%)', border: '1px solid hsl(222 22% 16%)', borderRadius: '8px', fontSize: '12px' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Content Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Content Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={contentData} margin={{ left: -20, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 22% 16%)" />
                <XAxis dataKey="name" stroke="hsl(215 16% 55%)" fontSize={10} />
                <YAxis stroke="hsl(215 16% 55%)" fontSize={11} />
                <Tooltip
                  contentStyle={{ background: 'hsl(222 44% 8%)', border: '1px solid hsl(222 22% 16%)', borderRadius: '8px', fontSize: '12px' }}
                />
                <Bar dataKey="engagement" fill="#0EA5E9" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* AI Insights + Tasks + Activity */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* AI Insights */}
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Sparkles className="h-4 w-4 text-primary" />
              AI Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {mockAnalyticsInsights.map((insight, i) => (
              <div key={i} className="rounded-lg border border-border bg-secondary/30 p-3">
                <div className="flex items-start gap-2">
                  <AIBadge label="AI" />
                  <div className="flex-1">
                    <div className="text-sm font-medium">{insight.what}</div>
                    <div className="mt-1 text-xs text-muted-foreground">{insight.why}</div>
                    <div className="mt-2 flex items-center gap-1 text-xs text-primary">
                      <ArrowUpRight className="h-3 w-3" />
                      {insight.recommendation}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Today's Tasks */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between text-base">
              <span>Today's Tasks</span>
              <Badge variant="secondary">{todayTasks.length}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {todayTasks.map((task) => (
              <div key={task.id} className="flex items-start gap-3 rounded-lg border border-border p-3 transition-colors hover:bg-secondary/30">
                <div className={cn(
                  'mt-0.5 flex h-5 w-5 items-center justify-center rounded-full border',
                  task.status === 'Overdue' ? 'border-destructive text-destructive' : 'border-muted-foreground'
                )}>
                  {task.completed && <CheckCircle2 className="h-3.5 w-3.5 text-success" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{task.title}</span>
                    {task.isAI && <AIBadge />}
                  </div>
                  {task.companyName && (
                    <div className="mt-0.5 text-xs text-muted-foreground">{task.companyName}</div>
                  )}
                  <div className="mt-1 flex items-center gap-2">
                    <Badge variant={task.priority === 'Urgent' ? 'destructive' : task.priority === 'High' ? 'default' : 'secondary'} className="text-[10px]">
                      {task.priority}
                    </Badge>
                    {task.status === 'Overdue' && (
                      <span className="flex items-center gap-1 text-[10px] text-destructive">
                        <AlertCircle className="h-3 w-3" /> Overdue
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className={cn('text-[10px]', activity.isAI ? 'bg-primary/20 text-primary' : 'bg-secondary text-muted-foreground')}>
                    {activity.isAI ? 'AI' : activity.actor.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="text-sm">
                    <span className="font-medium">{activity.actor}</span>{' '}
                    <span className="text-muted-foreground">{activity.action}</span>
                  </div>
                  <div className="text-xs text-primary">{activity.target}</div>
                  <div className="mt-0.5 flex items-center gap-1 text-[10px] text-muted-foreground">
                    <Clock className="h-2.5 w-2.5" />
                    {activity.time}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
