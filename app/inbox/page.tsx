'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { AIBadge } from '@/components/shared/ai-badge';
import { DemoBadge } from '@/components/shared/demo-badge';
import { mockConversations } from '@/lib/mock-data';
import type { Conversation, MessageChannel } from '@/lib/types';
import { cn } from '@/lib/utils';
import {
  Mail, Facebook, Instagram, Linkedin, MessageCircle, Send, Sparkles,
  Search, AlertTriangle, Lightbulb, TrendingUp, FileText, UserPlus,
  CheckCircle2, Clock,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const channelIcons: Record<MessageChannel, LucideIcon> = {
  Email: Mail, Facebook, Instagram, LinkedIn: Linkedin, WhatsApp: MessageCircle,
};

const channelFilters: ('All' | MessageChannel)[] = ['All', 'Email', 'Facebook', 'Instagram', 'LinkedIn', 'WhatsApp'];

export default function InboxPage() {
  const [conversations, setConversations] = useState(mockConversations);
  const [selectedId, setSelectedId] = useState(mockConversations[0].id);
  const [filter, setFilter] = useState<'All' | MessageChannel>('All');
  const [search, setSearch] = useState('');
  const [replyText, setReplyText] = useState('');
  const [analyzing, setAnalyzing] = useState(false);

  const filtered = conversations.filter((c) => {
    const matchFilter = filter === 'All' || c.channel === filter;
    const matchSearch = !search || c.leadName.toLowerCase().includes(search.toLowerCase()) || (c.companyName || '').toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const selected = conversations.find((c) => c.id === selectedId) || filtered[0];

  const handleSend = () => {
    if (!replyText.trim() || !selected) return;
    const newMsg = { id: `m${Date.now()}`, conversationId: selected.id, channel: selected.channel, sender: 'agent' as const, text: replyText, timestamp: new Date().toISOString(), isAI: false, status: 'sent' as const };
    setConversations((prev) => prev.map((c) => c.id === selected.id ? { ...c, messages: [...c.messages, newMsg], lastMessage: replyText, lastMessageAt: new Date().toISOString() } : c));
    setReplyText('');
  };

  const handleAnalyze = () => {
    setAnalyzing(true);
    setTimeout(() => setAnalyzing(false), 2000);
  };

  return (
    <div className="animate-fade-in">
      <PageHeader title="Unified Inbox" description="All your conversations across email and social — in one place.">
        <DemoBadge />
      </PageHeader>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12" style={{ height: 'calc(100vh - 12rem)' }}>
        {/* Conversation List */}
        <div className="lg:col-span-3 flex flex-col overflow-hidden rounded-lg border border-border bg-card">
          <div className="border-b border-border p-3 space-y-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." className="pl-9 h-9" />
            </div>
            <div className="flex flex-wrap gap-1">
              {channelFilters.map((f) => (
                <button key={f} onClick={() => setFilter(f)} className={cn('rounded-md px-2 py-1 text-xs transition-colors',
                  filter === f ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-secondary')}>
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1 overflow-y-auto scrollbar-thin">
            {filtered.map((conv) => {
              const Icon = channelIcons[conv.channel];
              return (
                <button key={conv.id} onClick={() => setSelectedId(conv.id)} className={cn(
                  'flex w-full items-start gap-3 border-b border-border/50 p-3 text-left transition-colors hover:bg-secondary/30',
                  selectedId === conv.id && 'bg-primary/5'
                )}>
                  <div className="relative">
                    <Avatar className="h-9 w-9"><AvatarFallback className="text-xs bg-primary/10 text-primary">{conv.leadName.split(' ').map(n => n[0]).join('')}</AvatarFallback></Avatar>
                    <div className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-card"><Icon className="h-3 w-3 text-muted-foreground" /></div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between"><span className="text-sm font-medium truncate">{conv.leadName}</span>{conv.unread > 0 && <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">{conv.unread}</span>}</div>
                    <div className="text-xs text-muted-foreground truncate">{conv.companyName}</div>
                    <div className="text-xs text-muted-foreground truncate mt-0.5">{conv.lastMessage}</div>
                    <div className="mt-1 flex items-center gap-2">
                      <Badge variant={conv.priority === 'High' ? 'destructive' : 'secondary'} className="text-[9px] h-4">{conv.priority}</Badge>
                      {conv.leadScore && <span className="text-[10px] text-muted-foreground">Score: {conv.leadScore}</span>}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Conversation Thread */}
        <div className="lg:col-span-6 flex flex-col overflow-hidden rounded-lg border border-border bg-card">
          {selected && (
            <>
              <div className="flex items-center justify-between border-b border-border p-3">
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8"><AvatarFallback className="text-xs bg-primary/10 text-primary">{selected.leadName.split(' ').map(n => n[0]).join('')}</AvatarFallback></Avatar>
                  <div><div className="text-sm font-medium">{selected.leadName}</div><div className="text-xs text-muted-foreground">{selected.companyName} · {selected.channel}</div></div>
                </div>
                <Button size="sm" variant="outline" className="gap-2" onClick={handleAnalyze} disabled={analyzing}>
                  <Sparkles className="h-3.5 w-3.5 text-primary" />{analyzing ? 'Analyzing...' : 'Analyze'}
                </Button>
              </div>

              <div className="flex-1 overflow-y-auto scrollbar-thin p-4 space-y-4">
                {selected.messages.map((msg) => (
                  <div key={msg.id} className={cn('flex gap-2', msg.sender === 'agent' && 'flex-row-reverse')}>
                    {msg.sender === 'lead' && <Avatar className="h-7 w-7 shrink-0"><AvatarFallback className="text-[10px] bg-secondary text-muted-foreground">{selected.leadName.split(' ').map(n => n[0]).join('')}</AvatarFallback></Avatar>}
                    {msg.sender === 'agent' && <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">{msg.isAI ? <Sparkles className="h-3.5 w-3.5" /> : <Mail className="h-3.5 w-3.5" />}</div>}
                    <div className={cn('max-w-[75%] rounded-lg p-3 text-sm', msg.sender === 'agent' ? 'bg-primary/10' : 'bg-secondary/50')}>
                      {msg.isAI && <div className="mb-1 flex items-center gap-1"><AIBadge label="AI Generated" /></div>}
                      {msg.text}
                      <div className="mt-1 text-[10px] text-muted-foreground">{new Date(msg.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}{msg.status === 'sent' && ' · Sent'}</div>
                    </div>
                  </div>
                ))}
                {analyzing && (
                  <div className="flex items-center gap-2 rounded-lg bg-primary/5 p-3"><Sparkles className="h-4 w-4 animate-spin text-primary" /><span className="text-sm text-muted-foreground">AI is analyzing conversation...</span></div>
                )}
              </div>

              {/* AI Analysis Results */}
              {selected.aiIntent && !analyzing && (
                <div className="border-t border-border p-3 bg-primary/5">
                  <div className="flex items-center gap-2 mb-2"><AIBadge label="AI Analysis" /></div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="rounded border border-border p-2"><span className="text-muted-foreground">Intent:</span> <span className="font-medium">{selected.aiIntent}</span></div>
                    <div className="rounded border border-border p-2"><span className="text-muted-foreground">Sentiment:</span> <span className="font-medium">{selected.aiSentiment}</span></div>
                    <div className="rounded border border-border p-2"><span className="text-muted-foreground">Interest:</span> <span className="font-medium">{selected.aiInterest}</span></div>
                    {selected.aiObjections && selected.aiObjections.length > 0 && <div className="rounded border border-border p-2"><span className="text-muted-foreground">Objection:</span> <span className="font-medium">{selected.aiObjections.join(', ')}</span></div>}
                  </div>
                  <div className="mt-2 rounded border border-primary/20 bg-primary/5 p-2 text-xs"><span className="text-primary font-medium">Recommended:</span> {selected.aiRecommendedAction}</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" className="h-7 gap-1 text-xs"><Sparkles className="h-3 w-3 text-primary" />Use AI Reply</Button>
                    <Button size="sm" variant="outline" className="h-7 gap-1 text-xs"><FileText className="h-3 w-3" />Create Task</Button>
                    <Button size="sm" variant="outline" className="h-7 gap-1 text-xs"><UserPlus className="h-3 w-3" />Update Lead</Button>
                  </div>
                </div>
              )}

              {/* Composer */}
              <div className="border-t border-border p-3">
                <div className="flex items-center gap-2">
                  <Input value={replyText} onChange={(e) => setReplyText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()} placeholder="Type a reply..." className="flex-1" />
                  <Button size="sm" variant="outline" className="gap-1"><Sparkles className="h-3.5 w-3.5 text-primary" /></Button>
                  <Button size="icon" onClick={handleSend}><Send className="h-4 w-4" /></Button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Lead Context */}
        <div className="lg:col-span-3 overflow-y-auto scrollbar-thin rounded-lg border border-border bg-card p-4 space-y-4">
          {selected && (
            <>
              <div>
                <div className="text-xs font-semibold text-muted-foreground uppercase mb-2">Lead Context</div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-muted-foreground">Company</span><span className="font-medium">{selected.companyName}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Lead Score</span><span className="font-bold text-primary">{selected.leadScore}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Channel</span><span>{selected.channel}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Priority</span><Badge variant={selected.priority === 'High' ? 'destructive' : 'secondary'} className="text-[10px]">{selected.priority}</Badge></div>
                </div>
              </div>

              {selected.aiSummary && (
                <div>
                  <div className="flex items-center gap-2 mb-2"><AIBadge label="AI Summary" /></div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{selected.aiSummary}</p>
                </div>
              )}

              <div>
                <div className="text-xs font-semibold text-muted-foreground uppercase mb-2">AI Assistant</div>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full justify-start gap-2 text-xs h-8" onClick={handleAnalyze} disabled={analyzing}><Sparkles className="h-3.5 w-3.5 text-primary" />Analyze conversation</Button>
                  <Button variant="outline" size="sm" className="w-full justify-start gap-2 text-xs h-8"><TrendingUp className="h-3.5 w-3.5" />Suggest reply</Button>
                  <Button variant="outline" size="sm" className="w-full justify-start gap-2 text-xs h-8"><UserPlus className="h-3.5 w-3.5" />Update CRM</Button>
                  <Button variant="outline" size="sm" className="w-full justify-start gap-2 text-xs h-8"><FileText className="h-3.5 w-3.5" />Create follow-up</Button>
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-muted-foreground uppercase mb-2">Tasks</div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 rounded border border-border p-2 text-xs"><Clock className="h-3 w-3 text-muted-foreground" />Follow up with {selected.leadName}</div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
