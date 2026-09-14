'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AIBadge } from '@/components/shared/ai-badge';
import { DemoBadge } from '@/components/shared/demo-badge';
import { mockCampaigns } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { Mail, Send, Sparkles, Inbox, FileText, Reply, AlertCircle, UserX, Plus, Paperclip, TrendingUp } from 'lucide-react';
import {
  BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid,
} from 'recharts';

const emailStats = [
  { label: 'Sent', value: 1580 },
  { label: 'Delivered', value: 1521 },
  { label: 'Opened', value: 892 },
  { label: 'Replied', value: 147 },
  { label: 'Bounced', value: 59 },
  { label: 'Unsubscribed', value: 12 },
];

const emailPerformance = [
  { day: 'Mon', sent: 120, opened: 72 },
  { day: 'Tue', sent: 180, opened: 108 },
  { day: 'Wed', sent: 95, opened: 57 },
  { day: 'Thu', sent: 210, opened: 126 },
  { day: 'Fri', sent: 165, opened: 99 },
  { day: 'Sat', sent: 40, opened: 24 },
  { day: 'Sun', sent: 25, opened: 15 },
];

const inboxEmails = [
  { id: 'e1', from: 'John Smith', subject: 'Re: Premium hotel towels for ABC Hotels', preview: 'Can you send me the pricing for your premium towel bundle?', time: '9:30 AM', unread: true },
  { id: 'e2', from: 'Sarah Johnson', subject: 'Re: Linen supply for Grand Resort Co', preview: 'Yes, that works for me. Send me the details.', time: '8:15 AM', unread: true },
  { id: 'e3', from: 'Emily Davis', subject: 'Re: Hotel linen pricing', preview: 'The pricing seems a bit high compared to our current supplier.', time: 'Yesterday', unread: false },
  { id: 'e4', from: 'Lisa Anderson', subject: 'Re: Supply program for Sunrise Hospitality', preview: 'We are interested. Can we schedule a demo?', time: 'Yesterday', unread: true },
  { id: 'e5', from: 'David Martinez', subject: 'Re: Hotel supply catalog', preview: 'Do you have a catalog I can look at?', time: '2 days ago', unread: false },
];

export default function EmailPage() {
  const [activeTab, setActiveTab] = useState('inbox');
  const [showComposer, setShowComposer] = useState(false);

  return (
    <div className="animate-fade-in">
      <PageHeader title="Email Center" description="Send, track, and manage all your email outreach and campaigns.">
        <DemoBadge />
        <Button size="sm" className="gap-2" onClick={() => { setShowComposer(true); setActiveTab('compose'); }}><Plus className="h-3.5 w-3.5" />Compose</Button>
      </PageHeader>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="flex-wrap">
          <TabsTrigger value="inbox" className="gap-1.5"><Inbox className="h-3.5 w-3.5" />Inbox</TabsTrigger>
          <TabsTrigger value="sent" className="gap-1.5"><Send className="h-3.5 w-3.5" />Sent</TabsTrigger>
          <TabsTrigger value="drafts" className="gap-1.5"><FileText className="h-3.5 w-3.5" />Drafts</TabsTrigger>
          <TabsTrigger value="campaigns" className="gap-1.5"><Mail className="h-3.5 w-3.5" />Campaigns</TabsTrigger>
          <TabsTrigger value="templates" className="gap-1.5"><FileText className="h-3.5 w-3.5" />Templates</TabsTrigger>
          <TabsTrigger value="analytics" className="gap-1.5"><TrendingUp className="h-3.5 w-3.5" />Analytics</TabsTrigger>
        </TabsList>

        {/* Inbox */}
        <TabsContent value="inbox" className="mt-4">
          <Card>
            <CardContent className="p-0">
              {inboxEmails.map((email) => (
                <div key={email.id} className={cn('flex items-center gap-3 border-b border-border/50 p-4 cursor-pointer hover:bg-secondary/30 transition-colors', email.unread && 'bg-primary/5')}>
                  <div className={cn('h-2 w-2 rounded-full', email.unread ? 'bg-primary' : 'bg-transparent')} />
                  <div className="w-32 shrink-0"><div className={cn('text-sm', email.unread ? 'font-semibold' : 'font-medium text-muted-foreground')}>{email.from}</div></div>
                  <div className="flex-1 min-w-0"><div className={cn('text-sm truncate', email.unread ? 'font-medium' : 'text-muted-foreground')}>{email.subject}</div><div className="text-xs text-muted-foreground truncate">{email.preview}</div></div>
                  <div className="text-xs text-muted-foreground shrink-0">{email.time}</div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Sent */}
        <TabsContent value="sent" className="mt-4">
          <Card><CardContent className="p-0">
            {mockCampaigns.filter((c) => c.sent > 0).map((c) => (
              <div key={c.id} className="flex items-center gap-3 border-b border-border/50 p-4 hover:bg-secondary/30 cursor-pointer">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary"><Send className="h-4 w-4 text-muted-foreground" /></div>
                <div className="flex-1"><div className="text-sm font-medium">{c.name}</div><div className="text-xs text-muted-foreground">{c.sent} emails sent · {c.replied} replies</div></div>
                <Badge variant="secondary">{c.sent} sent</Badge>
              </div>
            ))}
          </CardContent></Card>
        </TabsContent>

        {/* Drafts */}
        <TabsContent value="drafts" className="mt-4">
          <Card><CardContent className="flex flex-col items-center justify-center py-16"><FileText className="h-12 w-12 text-muted-foreground/30 mb-2" /><div className="text-sm text-muted-foreground">No drafts saved</div></CardContent></Card>
        </TabsContent>

        {/* Campaigns */}
        <TabsContent value="campaigns" className="mt-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {mockCampaigns.filter((c) => c.channels.includes('Email')).map((c) => (
              <Card key={c.id} className="cursor-pointer hover:border-primary/30 transition-all">
                <CardHeader><CardTitle className="text-base">{c.name}</CardTitle></CardHeader>
                <CardContent className="space-y-2">
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="rounded border border-border p-2 text-center"><div className="text-lg font-bold">{c.sent}</div><div className="text-muted-foreground">Sent</div></div>
                    <div className="rounded border border-border p-2 text-center"><div className="text-lg font-bold">{c.opened}</div><div className="text-muted-foreground">Opened</div></div>
                    <div className="rounded border border-border p-2 text-center"><div className="text-lg font-bold">{c.replied}</div><div className="text-muted-foreground">Replied</div></div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground"><AlertCircle className="h-3 w-3" />Bounced: {c.bounced}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Templates */}
        <TabsContent value="templates" className="mt-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              { name: 'Cold Email Intro', desc: 'First touch email for new leads' },
              { name: 'Follow-up Email', desc: 'Second touch after no response' },
              { name: 'Pricing Email', desc: 'Send pricing information' },
              { name: 'Demo Request', desc: 'Schedule a product demo' },
              { name: 'Proposal Email', desc: 'Send a formal proposal' },
              { name: 'Re-engagement', desc: 'Re-engage cold leads' },
            ].map((t) => (
              <Card key={t.name} className="cursor-pointer hover:border-primary/30 transition-all">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2"><FileText className="h-4 w-4 text-primary" /><span className="text-sm font-medium">{t.name}</span></div>
                  <p className="text-xs text-muted-foreground">{t.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Analytics */}
        <TabsContent value="analytics" className="mt-4 space-y-4">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-6">
            {emailStats.map((stat) => (
              <Card key={stat.label}><CardContent className="p-4"><div className="text-xs text-muted-foreground">{stat.label}</div><div className="mt-1 text-2xl font-bold">{stat.value}</div></CardContent></Card>
            ))}
          </div>
          <Card>
            <CardHeader><CardTitle className="text-base">Email Performance — Last 7 Days</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={emailPerformance} margin={{ left: -20, right: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 22% 16%)" />
                  <XAxis dataKey="day" stroke="hsl(215 16% 55%)" fontSize={11} />
                  <YAxis stroke="hsl(215 16% 55%)" fontSize={11} />
                  <Tooltip contentStyle={{ background: 'hsl(222 44% 8%)', border: '1px solid hsl(222 22% 16%)', borderRadius: '8px', fontSize: '12px' }} />
                  <Bar dataKey="sent" fill="#0EA5E9" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="opened" fill="#10B981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Composer */}
        {activeTab === 'compose' && showComposer && (
          <Card className="mt-4">
            <CardHeader><CardTitle className="text-base">New Email</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <div><label className="mb-1 block text-xs font-medium text-muted-foreground">To</label><Input placeholder="recipient@example.com" /></div>
              <div><label className="mb-1 block text-xs font-medium text-muted-foreground">Subject</label><Input placeholder="Email subject" /></div>
              <div><label className="mb-1 block text-xs font-medium text-muted-foreground">Body</label><Textarea rows={6} placeholder="Write your email..." /></div>
              <div className="flex flex-wrap items-center gap-2">
                <Button variant="outline" size="sm" className="gap-1.5"><Paperclip className="h-3.5 w-3.5" />Attach</Button>
                <Button variant="outline" size="sm" className="gap-1.5"><Sparkles className="h-3.5 w-3.5 text-primary" />Generate</Button>
                <Button variant="outline" size="sm" className="gap-1.5"><Sparkles className="h-3.5 w-3.5 text-primary" />Personalize</Button>
                <Button variant="outline" size="sm" className="gap-1.5"><Sparkles className="h-3.5 w-3.5 text-primary" />Improve</Button>
                <Button variant="outline" size="sm" className="gap-1.5"><Reply className="h-3.5 w-3.5" />Follow-up</Button>
                <Button size="sm" className="gap-1.5 ml-auto"><Send className="h-3.5 w-3.5" />Send</Button>
              </div>
            </CardContent>
          </Card>
        )}
      </Tabs>
    </div>
  );
}
