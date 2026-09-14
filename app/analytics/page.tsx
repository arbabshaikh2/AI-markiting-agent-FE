'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatCard } from '@/components/shared/stat-card';
import { AIBadge } from '@/components/shared/ai-badge';
import { mockAnalyticsInsights } from '@/lib/mock-data';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, Legend,
} from 'recharts';
import {
  Users, TrendingUp, Mail, Share2, DollarSign, Sparkles, ArrowUpRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const sections = ['Marketing', 'Sales', 'Content', 'Email', 'Social', 'Leads'];

const leadGrowth = [
  { month: 'Apr', leads: 820 }, { month: 'May', leads: 950 }, { month: 'Jun', leads: 1100 },
  { month: 'Jul', leads: 1050 }, { month: 'Aug', leads: 1180 }, { month: 'Sep', leads: 1247 },
];

const leadSources = [
  { name: 'LinkedIn', value: 420, color: '#0EA5E9' },
  { name: 'Web Search', value: 310, color: '#10B981' },
  { name: 'Referral', value: 180, color: '#F59E0B' },
  { name: 'Cold Email', value: 150, color: '#6366F1' },
  { name: 'Social Media', value: 120, color: '#22C55E' },
  { name: 'Other', value: 67, color: '#EC4899' },
];

const conversionFunnel = [
  { stage: 'Visitors', value: 5200 }, { stage: 'Sign-ups', value: 1247 },
  { stage: 'Contacted', value: 890 }, { stage: 'Replied', value: 147 },
  { stage: 'Meetings', value: 23 }, { stage: 'Won', value: 8 },
];

const campaignPerf = [
  { name: 'US Hotel', sent: 480, replied: 48 }, { name: 'Resort Chain', sent: 240, replied: 24 },
  { name: 'Boutique', sent: 60, replied: 5 }, { name: 'Q4 Holiday', sent: 300, replied: 35 },
  { name: 'Luxury', sent: 100, replied: 12 }, { name: 'Mid-Scale', sent: 180, replied: 15 },
];

const contentEngagement = [
  { type: 'LinkedIn', engagement: 85 }, { type: 'Instagram', engagement: 92 },
  { type: 'Facebook', engagement: 68 }, { type: 'Email', engagement: 78 }, { type: 'Blog', engagement: 88 },
];

const emailPerf = [
  { week: 'W1', open: 42, reply: 8 }, { week: 'W2', open: 45, reply: 10 },
  { week: 'W3', open: 48, reply: 11 }, { week: 'W4', open: 46, reply: 12 },
  { week: 'W5', open: 50, reply: 13 }, { week: 'W6', open: 52, reply: 14 },
];

const dealRevenue = [
  { month: 'Apr', revenue: 280 }, { month: 'May', revenue: 320 }, { month: 'Jun', revenue: 410 },
  { month: 'Jul', revenue: 380 }, { month: 'Aug', revenue: 450 }, { month: 'Sep', revenue: 485 },
];

export default function AnalyticsPage() {
  const [activeSection, setActiveSection] = useState('Marketing');

  return (
    <div className="animate-fade-in">
      <PageHeader title="Analytics" description="Track marketing, sales, and content performance across all channels.">
        <Button variant="outline" size="sm" className="gap-2"><Sparkles className="h-3.5 w-3.5 text-primary" />Explain Performance</Button>
      </PageHeader>

      {/* Section Tabs */}
      <div className="mb-6 flex flex-wrap gap-2">
        {sections.map((s) => (
          <button key={s} onClick={() => setActiveSection(s)} className={cn(
            'rounded-lg border px-3 py-1.5 text-sm transition-colors',
            activeSection === s ? 'border-primary/50 bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:bg-secondary'
          )}>{s}</button>
        ))}
      </div>

      {/* KPI Row */}
      <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Total Leads" value="1,247" change="+12.5%" trend="up" icon={Users} accent="bg-blue-500/10 text-blue-400" />
        <StatCard label="Conversion Rate" value="8.4%" change="+1.2%" trend="up" icon={TrendingUp} accent="bg-success/10 text-success" />
        <StatCard label="Revenue" value="$485K" change="+22.1%" trend="up" icon={DollarSign} accent="bg-green-500/10 text-green-400" />
        <StatCard label="Response Rate" value="13.7%" change="+2.1%" trend="up" icon={Mail} accent="bg-primary/10 text-primary" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">Lead Growth</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={leadGrowth} margin={{ left: -20, right: 10 }}>
                <defs><linearGradient id="leadGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.4} /><stop offset="95%" stopColor="#0EA5E9" stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 22% 16%)" />
                <XAxis dataKey="month" stroke="hsl(215 16% 55%)" fontSize={11} />
                <YAxis stroke="hsl(215 16% 55%)" fontSize={11} />
                <Tooltip contentStyle={{ background: 'hsl(222 44% 8%)', border: '1px solid hsl(222 22% 16%)', borderRadius: '8px', fontSize: '12px' }} />
                <Area type="monotone" dataKey="leads" stroke="#0EA5E9" fill="url(#leadGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Lead Sources</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={leadSources} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={2}>
                  {leadSources.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: 'hsl(222 44% 8%)', border: '1px solid hsl(222 22% 16%)', borderRadius: '8px', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Conversion Funnel</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={conversionFunnel} margin={{ left: -20, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 22% 16%)" />
                <XAxis dataKey="stage" stroke="hsl(215 16% 55%)" fontSize={10} />
                <YAxis stroke="hsl(215 16% 55%)" fontSize={11} />
                <Tooltip contentStyle={{ background: 'hsl(222 44% 8%)', border: '1px solid hsl(222 22% 16%)', borderRadius: '8px', fontSize: '12px' }} />
                <Bar dataKey="value" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Campaign Performance</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={campaignPerf} margin={{ left: -20, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 22% 16%)" />
                <XAxis dataKey="name" stroke="hsl(215 16% 55%)" fontSize={10} />
                <YAxis stroke="hsl(215 16% 55%)" fontSize={11} />
                <Tooltip contentStyle={{ background: 'hsl(222 44% 8%)', border: '1px solid hsl(222 22% 16%)', borderRadius: '8px', fontSize: '12px' }} />
                <Bar dataKey="sent" fill="#0EA5E9" radius={[4, 4, 0, 0]} />
                <Bar dataKey="replied" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Content Engagement</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={contentEngagement} margin={{ left: -20, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 22% 16%)" />
                <XAxis dataKey="type" stroke="hsl(215 16% 55%)" fontSize={11} />
                <YAxis stroke="hsl(215 16% 55%)" fontSize={11} />
                <Tooltip contentStyle={{ background: 'hsl(222 44% 8%)', border: '1px solid hsl(222 22% 16%)', borderRadius: '8px', fontSize: '12px' }} />
                <Bar dataKey="engagement" fill="#F59E0B" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Email Performance</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={emailPerf} margin={{ left: -20, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 22% 16%)" />
                <XAxis dataKey="week" stroke="hsl(215 16% 55%)" fontSize={11} />
                <YAxis stroke="hsl(215 16% 55%)" fontSize={11} />
                <Tooltip contentStyle={{ background: 'hsl(222 44% 8%)', border: '1px solid hsl(222 22% 16%)', borderRadius: '8px', fontSize: '12px' }} />
                <Line type="monotone" dataKey="open" stroke="#0EA5E9" strokeWidth={2} dot={{ fill: '#0EA5E9', r: 4 }} />
                <Line type="monotone" dataKey="reply" stroke="#10B981" strokeWidth={2} dot={{ fill: '#10B981', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Deal Revenue */}
      <Card className="mt-4">
        <CardHeader><CardTitle className="text-base">Deal Revenue (K)</CardTitle></CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={dealRevenue} margin={{ left: -20, right: 10 }}>
              <defs><linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10B981" stopOpacity={0.4} /><stop offset="95%" stopColor="#10B981" stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 22% 16%)" />
              <XAxis dataKey="month" stroke="hsl(215 16% 55%)" fontSize={11} />
              <YAxis stroke="hsl(215 16% 55%)" fontSize={11} />
              <Tooltip contentStyle={{ background: 'hsl(222 44% 8%)', border: '1px solid hsl(222 22% 16%)', borderRadius: '8px', fontSize: '12px' }} />
              <Area type="monotone" dataKey="revenue" stroke="#10B981" fill="url(#revGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* AI Insights */}
      <Card className="mt-4 border-primary/20">
        <CardHeader><CardTitle className="flex items-center gap-2 text-base"><Sparkles className="h-4 w-4 text-primary" />AI Insights — What should we do next?</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {mockAnalyticsInsights.map((insight, i) => (
            <div key={i} className="rounded-lg border border-border bg-secondary/30 p-3">
              <div className="flex items-start gap-2">
                <AIBadge label="AI" />
                <div className="flex-1">
                  <div className="text-sm font-medium">{insight.what}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{insight.why}</div>
                  <div className="mt-2 flex items-center gap-1 text-xs text-primary"><ArrowUpRight className="h-3 w-3" />{insight.recommendation}</div>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
