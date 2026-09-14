'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ConnectionStatusBadge } from '@/components/shared/status-badges';
import { DemoBadge } from '@/components/shared/demo-badge';
import { AIBadge } from '@/components/shared/ai-badge';
import { cn } from '@/lib/utils';
import { MessageCircle, Send, Sparkles, FileText, AlertTriangle, CheckCircle2, Plus, Search } from 'lucide-react';

const templates = [
  { id: 't1', name: 'Follow-up', body: 'Hi {{first_name}}, this is {{sender_name}} from Nexus Supply. I wanted to follow up on the pricing I sent for {{company}}. Would you be available for a quick call this week?', status: 'Approved' },
  { id: 't2', name: 'Introduction', body: 'Hi {{first_name}}, I am {{sender_name}} from Nexus Supply. We help hotels like {{company}} reduce linen replacement costs by 30%. Would you be interested in learning more?', status: 'Approved' },
  { id: 't3', name: 'Pricing', body: 'Hi {{first_name}}, here is the pricing for our premium towel bundle as requested. We offer bulk pricing for hotels of all sizes.', status: 'Pending' },
];

const conversations = [
  { id: 'wc1', name: 'Sarah Johnson', company: 'Grand Resort Co', lastMessage: 'Yes, that works for me.', time: '8:15 AM', unread: 1, optedIn: true },
  { id: 'wc2', name: 'John Smith', company: 'ABC Hotels Group', lastMessage: 'Can you send me the pricing?', time: 'Yesterday', unread: 0, optedIn: true },
  { id: 'wc3', name: 'Robert Wilson', company: 'Pacific Resorts', lastMessage: 'Looks great! Send samples?', time: '2 days ago', unread: 2, optedIn: true },
  { id: 'wc4', name: 'Emily Davis', company: 'Skyline Hotels', lastMessage: 'Not interested at this time.', time: '3 days ago', unread: 0, optedIn: false },
];

export default function WhatsAppPage() {
  const [activeTab, setActiveTab] = useState('conversations');
  const [selectedConv, setSelectedConv] = useState('wc1');
  const [message, setMessage] = useState('');

  const conv = conversations.find((c) => c.id === selectedConv);

  return (
    <div className="animate-fade-in">
      <PageHeader title="WhatsApp Business" description="Manage WhatsApp conversations, templates, and campaigns with compliance.">
        <DemoBadge />
      </PageHeader>

      {/* Connection Status Banner */}
      <Card className="mb-4 border-destructive/30">
        <CardContent className="flex items-center gap-3 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10 text-destructive"><AlertTriangle className="h-5 w-5" /></div>
          <div className="flex-1">
            <div className="text-sm font-medium">WhatsApp Business Not Connected</div>
            <div className="text-xs text-muted-foreground">Connect a WhatsApp Business number to send and receive messages. All messaging features require an active connection.</div>
          </div>
          <Button size="sm" variant="outline" className="gap-2"><MessageCircle className="h-3.5 w-3.5" />Connect</Button>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="conversations">Conversations</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
        </TabsList>

        {/* Conversations */}
        <TabsContent value="conversations" className="mt-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12" style={{ height: 'calc(100vh - 20rem)' }}>
            {/* List */}
            <div className="lg:col-span-4 flex flex-col overflow-hidden rounded-lg border border-border bg-card">
              <div className="border-b border-border p-3">
                <div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input placeholder="Search..." className="pl-9 h-9" /></div>
              </div>
              <div className="flex-1 overflow-y-auto scrollbar-thin">
                {conversations.map((c) => (
                  <button key={c.id} onClick={() => setSelectedConv(c.id)} className={cn('flex w-full items-start gap-3 border-b border-border/50 p-3 text-left hover:bg-secondary/30', selectedConv === c.id && 'bg-primary/5')}>
                    <Avatar className="h-9 w-9"><AvatarFallback className="text-xs bg-primary/10 text-primary">{c.name.split(' ').map(n => n[0]).join('')}</AvatarFallback></Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between"><span className="text-sm font-medium truncate">{c.name}</span>{c.unread > 0 && <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">{c.unread}</span>}</div>
                      <div className="text-xs text-muted-foreground truncate">{c.company}</div>
                      <div className="text-xs text-muted-foreground truncate mt-0.5">{c.lastMessage}</div>
                      <div className="mt-1 flex items-center gap-2">
                        {c.optedIn ? <Badge variant="outline" className="text-[9px] text-success border-success/30">Opt-in</Badge> : <Badge variant="outline" className="text-[9px] text-destructive border-destructive/30">No opt-in</Badge>}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Thread */}
            <div className="lg:col-span-8 flex flex-col overflow-hidden rounded-lg border border-border bg-card">
              {conv && (
                <>
                  <div className="flex items-center justify-between border-b border-border p-3">
                    <div className="flex items-center gap-3"><Avatar className="h-8 w-8"><AvatarFallback className="text-xs bg-primary/10 text-primary">{conv.name.split(' ').map(n => n[0]).join('')}</AvatarFallback></Avatar><div><div className="text-sm font-medium">{conv.name}</div><div className="text-xs text-muted-foreground">{conv.company}</div></div></div>
                    {conv.optedIn ? <Badge variant="outline" className="text-xs text-success border-success/30">Opt-in verified</Badge> : <Badge variant="outline" className="text-xs text-destructive border-destructive/30">No opt-in — template only</Badge>}
                  </div>
                  <div className="flex-1 overflow-y-auto scrollbar-thin p-4 space-y-3">
                    <div className="mx-auto max-w-md rounded-lg bg-amber-500/10 border border-amber-500/30 p-3 text-center text-xs text-amber-400">
                      <AlertTriangle className="h-4 w-4 mx-auto mb-1" />
                      WhatsApp Business is not connected. Messages shown are demo data.
                    </div>
                    <div className="flex gap-2"><Avatar className="h-7 w-7 shrink-0"><AvatarFallback className="text-[10px] bg-secondary text-muted-foreground">{conv.name.split(' ').map(n => n[0]).join('')}</AvatarFallback></Avatar><div className="max-w-[75%] rounded-lg bg-secondary/50 p-3 text-sm">Hi, we are reviewing our suppliers for next year.</div></div>
                    <div className="flex gap-2 flex-row-reverse"><div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"><Sparkles className="h-3.5 w-3.5" /></div><div className="max-w-[75%] rounded-lg bg-primary/10 p-3 text-sm"><div className="mb-1"><AIBadge label="AI" /></div>Great timing! We have a Q4 program with bulk pricing. Would Thursday work for a 15-min call?</div></div>
                    <div className="flex gap-2"><Avatar className="h-7 w-7 shrink-0"><AvatarFallback className="text-[10px] bg-secondary text-muted-foreground">{conv.name.split(' ').map(n => n[0]).join('')}</AvatarFallback></Avatar><div className="max-w-[75%] rounded-lg bg-secondary/50 p-3 text-sm">{conv.lastMessage}</div></div>
                  </div>
                  <div className="border-t border-border p-3">
                    {!conv.optedIn && <div className="mb-2 rounded border border-amber-500/30 bg-amber-500/5 p-2 text-xs text-amber-400">No opt-in — only approved template messages can be sent.</div>}
                    <div className="flex items-center gap-2">
                      <Input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Type a message..." disabled={!conv.optedIn} />
                      <Button size="sm" variant="outline" className="gap-1"><FileText className="h-3.5 w-3.5" /></Button>
                      <Button size="icon" disabled={!conv.optedIn}><Send className="h-4 w-4" /></Button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </TabsContent>

        {/* Templates */}
        <TabsContent value="templates" className="mt-4">
          <div className="mb-4 flex justify-end"><Button size="sm" className="gap-2"><Plus className="h-3.5 w-3.5" />New Template</Button></div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {templates.map((t) => (
              <Card key={t.id} className="cursor-pointer hover:border-primary/30 transition-all">
                <CardHeader><div className="flex items-center justify-between"><CardTitle className="text-base">{t.name}</CardTitle><Badge variant={t.status === 'Approved' ? 'outline' : 'secondary'} className={cn('text-xs', t.status === 'Approved' ? 'text-success border-success/30' : 'text-amber-400 border-amber-500/30')}>{t.status}</Badge></div></CardHeader>
                <CardContent><p className="text-sm text-muted-foreground line-clamp-3">{t.body}</p><div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground"><FileText className="h-3 w-3" />Variables: {t.body.match(/{{\w+}}/g)?.length || 0}</div></CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Campaigns */}
        <TabsContent value="campaigns" className="mt-4">
          <Card><CardContent className="flex flex-col items-center justify-center py-16"><MessageCircle className="h-12 w-12 text-muted-foreground/30 mb-2" /><div className="text-sm text-muted-foreground">No WhatsApp campaigns yet</div><div className="mt-1 text-xs text-muted-foreground">Connect WhatsApp Business to start creating campaigns</div><Button className="mt-4 gap-2" disabled><Plus className="h-3.5 w-3.5" />Create Campaign</Button></CardContent></Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
