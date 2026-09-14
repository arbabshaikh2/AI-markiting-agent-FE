'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AIBadge } from '@/components/shared/ai-badge';
import { cn } from '@/lib/utils';
import { FileBarChart, Download, Sparkles, Calendar, FileText } from 'lucide-react';

const reportTypes = [
  { name: 'Weekly Marketing Report', desc: 'Summary of marketing activity, content, and campaigns', icon: FileBarChart },
  { name: 'Sales Report', desc: 'Pipeline, deals, and revenue performance', icon: FileBarChart },
  { name: 'Lead Report', desc: 'Lead sources, scores, and conversion', icon: FileBarChart },
  { name: 'Campaign Report', desc: 'Multi-channel campaign performance', icon: FileBarChart },
  { name: 'Content Report', desc: 'Content creation and engagement metrics', icon: FileBarChart },
];

const recentReports = [
  { name: 'Weekly Marketing Report — W36', date: 'Sep 9, 2026', type: 'Marketing', ai: true },
  { name: 'Sales Report — September', date: 'Sep 5, 2026', type: 'Sales', ai: false },
  { name: 'Lead Report — August', date: 'Sep 1, 2026', type: 'Leads', ai: true },
  { name: 'Campaign Report — Q4 Holiday', date: 'Aug 28, 2026', type: 'Campaign', ai: false },
];

export default function ReportsPage() {
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const handleGenerate = () => {
    setGenerating(true);
    setGenerated(false);
    setTimeout(() => { setGenerating(false); setGenerated(true); }, 2000);
  };

  return (
    <div className="animate-fade-in">
      <PageHeader title="Reports" description="Generate and export reports with AI-generated summaries.">
        <Button size="sm" className="gap-2"><Download className="h-3.5 w-3.5" />Export All</Button>
      </PageHeader>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Report Builder */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Report Builder</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="mb-2 block text-xs font-medium text-muted-foreground">Report Type</label>
                <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                  {reportTypes.map((r) => (
                    <button key={r.name} className="flex items-start gap-3 rounded-lg border border-border p-3 text-left transition-colors hover:border-primary/50">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary"><r.icon className="h-4 w-4" /></div>
                      <div><div className="text-sm font-medium">{r.name}</div><div className="text-xs text-muted-foreground">{r.desc}</div></div>
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="mb-1 block text-xs font-medium text-muted-foreground">Date Range — From</label><Input type="date" defaultValue="2026-09-01" /></div>
                <div><label className="mb-1 block text-xs font-medium text-muted-foreground">Date Range — To</label><Input type="date" defaultValue="2026-09-10" /></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="mb-1 block text-xs font-medium text-muted-foreground">Channel</label><Select defaultValue="all"><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All Channels</SelectItem><SelectItem value="email">Email</SelectItem><SelectItem value="linkedin">LinkedIn</SelectItem><SelectItem value="instagram">Instagram</SelectItem></SelectContent></Select></div>
                <div><label className="mb-1 block text-xs font-medium text-muted-foreground">Campaign</label><Select defaultValue="all"><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All Campaigns</SelectItem><SelectItem value="cam1">US Hotel Buyers</SelectItem><SelectItem value="cam2">Resort Chain</SelectItem></SelectContent></Select></div>
              </div>
              <div className="flex gap-2">
                <Button onClick={handleGenerate} disabled={generating} className="gap-2">{generating ? <Sparkles className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}Generate Report</Button>
                <Button variant="outline" className="gap-2"><Download className="h-3.5 w-3.5" />Export PDF</Button>
              </div>
            </CardContent>
          </Card>

          {/* AI Summary */}
          {generated && (
            <Card className="border-primary/20">
              <CardHeader><CardTitle className="flex items-center gap-2 text-base"><Sparkles className="h-4 w-4 text-primary" />AI-Generated Summary<AIBadge /></CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <div><div className="text-xs font-semibold text-muted-foreground mb-1">Overview</div><p className="text-sm">This week saw a 12.5% increase in total leads, driven primarily by LinkedIn outreach. 3 hot leads requested pricing, and 2 deals moved to the proposal stage.</p></div>
                <div><div className="text-xs font-semibold text-muted-foreground mb-1">Key Metrics</div><div className="grid grid-cols-3 gap-2">{[{ l: 'Leads', v: '247' }, { l: 'Replies', v: '38' }, { l: 'Meetings', v: '7' }].map((s) => <div key={s.l} className="rounded border border-border p-2 text-center"><div className="text-lg font-bold">{s.v}</div><div className="text-xs text-muted-foreground">{s.l}</div></div>)}</div></div>
                <div><div className="text-xs font-semibold text-muted-foreground mb-1">Recommendations</div><p className="text-sm">Focus follow-up efforts on the 7 leads who have not responded in 5+ days. Instagram content engagement is up 18% — increase visual content output.</p></div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Recent Reports */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold">Recent Reports</h3>
          {recentReports.map((r) => (
            <Card key={r.name} className="cursor-pointer hover:border-primary/30 transition-all">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2"><FileText className="h-4 w-4 text-primary" /><span className="text-sm font-medium">{r.name}</span></div>
                  {r.ai && <AIBadge />}
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{r.date}</span>
                  <Badge variant="secondary" className="text-[10px]">{r.type}</Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
