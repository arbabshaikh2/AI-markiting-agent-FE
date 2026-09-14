'use client';

import { useState, useRef, useEffect } from 'react';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AIBadge } from '@/components/shared/ai-badge';
import { DemoBadge } from '@/components/shared/demo-badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import {
  Sparkles, Send, Bot, User, Pause, StopCircle, Play, RefreshCw,
  CheckCircle2, Clock, XCircle, AlertCircle, Loader2, ArrowRight,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'ai';
  text: string;
  plan?: PlanStep[];
  agents?: AgentActivity[];
}

interface PlanStep {
  id: string;
  label: string;
  status: 'pending' | 'running' | 'complete' | 'failed' | 'requires_approval';
}

interface AgentActivity {
  id: string;
  name: string;
  status: 'idle' | 'running' | 'complete';
  detail: string;
}

const initialMessages: ChatMessage[] = [
  {
    id: 'm1',
    role: 'user',
    text: 'Find 100 qualified US hotel buyers and create a multi-channel outreach campaign.',
  },
  {
    id: 'm2',
    role: 'ai',
    text: 'I will help you find qualified US hotel buyers and set up a multi-channel outreach campaign. Here is my plan:',
    plan: [
      { id: 'p1', label: 'Define target audience', status: 'complete' },
      { id: 'p2', label: 'Research prospects', status: 'complete' },
      { id: 'p3', label: 'Enrich lead data', status: 'complete' },
      { id: 'p4', label: 'Score leads', status: 'complete' },
      { id: 'p5', label: 'Prepare outreach', status: 'running' },
      { id: 'p6', label: 'Request approval', status: 'pending' },
      { id: 'p7', label: 'Launch campaign', status: 'pending' },
      { id: 'p8', label: 'Monitor replies', status: 'pending' },
    ],
    agents: [
      { id: 'ag1', name: 'Research Agent', status: 'complete', detail: 'Found 120 matching companies' },
      { id: 'ag2', name: 'Lead Agent', status: 'complete', detail: 'Enriched 100 leads with contact data' },
      { id: 'ag3', name: 'Sales Agent', status: 'running', detail: 'Scoring leads and preparing outreach' },
      { id: 'ag4', name: 'Email Agent', status: 'idle', detail: 'Waiting to generate email sequence' },
    ],
  },
];

const stepStatusConfig = {
  pending: { icon: Clock, color: 'text-muted-foreground', bg: 'bg-muted', label: 'Pending' },
  running: { icon: Loader2, color: 'text-primary', bg: 'bg-primary/10', label: 'Running' },
  complete: { icon: CheckCircle2, color: 'text-success', bg: 'bg-success/10', label: 'Complete' },
  failed: { icon: XCircle, color: 'text-destructive', bg: 'bg-destructive/10', label: 'Failed' },
  requires_approval: { icon: AlertCircle, color: 'text-amber-400', bg: 'bg-amber-500/10', label: 'Requires Approval' },
};

const suggestedPrompts = [
  'Show hot leads',
  'Generate 5 LinkedIn posts about hotel linen quality',
  'Show unanswered messages',
  'Create follow-up for John Smith',
  'Analyze campaign performance',
];

export default function CommandCenterPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (text?: string) => {
    const message = text || input;
    if (!message.trim()) return;

    const userMsg: ChatMessage = { id: `u${Date.now()}`, role: 'user', text: message };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsGenerating(true);

    setTimeout(() => {
      const aiMsg: ChatMessage = {
        id: `a${Date.now()}`,
        role: 'ai',
        text: 'I am working on that. Here is what I will do:',
        plan: [
          { id: 'p1', label: 'Analyze your request', status: 'complete' },
          { id: 'p2', label: 'Gather relevant data', status: 'running' },
          { id: 'p3', label: 'Generate results', status: 'pending' },
        ],
        agents: [
          { id: 'ag1', name: 'Analytics Agent', status: 'running', detail: 'Gathering data...' },
        ],
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <div className="animate-fade-in flex flex-col" style={{ height: 'calc(100vh - 8rem)' }}>
      <PageHeader title="AI Command Center" description="Tell your AI team what you want to accomplish.">
        <DemoBadge />
      </PageHeader>

      <div className="grid flex-1 grid-cols-1 gap-4 overflow-hidden lg:grid-cols-4">
        {/* Chat Area */}
        <Card className="flex flex-col overflow-hidden lg:col-span-3">
          <div ref={scrollRef} className="flex-1 overflow-y-auto scrollbar-thin p-6 space-y-6">
            {messages.map((msg) => (
              <div key={msg.id} className="space-y-4">
                {/* Message */}
                <div className={cn('flex gap-3', msg.role === 'user' && 'flex-row-reverse')}>
                  <div className={cn(
                    'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg',
                    msg.role === 'ai' ? 'bg-primary/10 text-primary' : 'bg-secondary text-muted-foreground'
                  )}>
                    {msg.role === 'ai' ? <Sparkles className="h-4 w-4" /> : <User className="h-4 w-4" />}
                  </div>
                  <div className={cn('max-w-[80%] rounded-lg p-3 text-sm', msg.role === 'ai' ? 'bg-secondary/50' : 'bg-primary/10')}>
                    {msg.text}
                  </div>
                </div>

                {/* Plan */}
                {msg.plan && (
                  <div className="ml-12 space-y-2">
                    <div className="text-xs font-semibold text-muted-foreground">Execution Plan</div>
                    {msg.plan.map((step, idx) => {
                      const config = stepStatusConfig[step.status];
                      const Icon = config.icon;
                      return (
                        <div key={step.id} className="flex items-center gap-3 rounded-lg border border-border bg-card/50 p-3">
                          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-muted text-xs font-medium">
                            {idx + 1}
                          </div>
                          <div className={cn('flex h-7 w-7 items-center justify-center rounded-full', config.bg)}>
                            <Icon className={cn('h-3.5 w-3.5', config.color, step.status === 'running' && 'animate-spin')} />
                          </div>
                          <span className="flex-1 text-sm">{step.label}</span>
                          <Badge variant="outline" className={cn('text-[10px]', config.color, 'border-current')}>
                            {config.label}
                          </Badge>
                          {step.status === 'running' && (
                            <div className="flex gap-1">
                              <Button size="icon" variant="ghost" className="h-7 w-7"><Pause className="h-3 w-3" /></Button>
                              <Button size="icon" variant="ghost" className="h-7 w-7"><StopCircle className="h-3 w-3" /></Button>
                            </div>
                          )}
                          {step.status === 'requires_approval' && (
                            <Button size="sm" variant="default" className="h-7 text-xs">Approve</Button>
                          )}
                          {step.status === 'failed' && (
                            <Button size="sm" variant="outline" className="h-7 gap-1 text-xs"><RefreshCw className="h-3 w-3" />Retry</Button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Agent Activity */}
                {msg.agents && (
                  <div className="ml-12 space-y-2">
                    <div className="text-xs font-semibold text-muted-foreground">Agent Activity</div>
                    {msg.agents.map((agent) => (
                      <div key={agent.id} className="flex items-center gap-3 rounded-lg border border-border bg-card/50 p-3">
                        <div className={cn(
                          'flex h-8 w-8 items-center justify-center rounded-lg',
                          agent.status === 'running' ? 'bg-primary/10 text-primary' : agent.status === 'complete' ? 'bg-success/10 text-success' : 'bg-muted text-muted-foreground'
                        )}>
                          <Bot className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">{agent.name}</span>
                            <AIBadge />
                          </div>
                          <div className="text-xs text-muted-foreground">{agent.detail}</div>
                        </div>
                        {agent.status === 'running' && <Loader2 className="h-4 w-4 animate-spin text-primary" />}
                        {agent.status === 'complete' && <CheckCircle2 className="h-4 w-4 text-success" />}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {isGenerating && (
              <div className="flex gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div className="flex items-center gap-1 rounded-lg bg-secondary/50 p-3">
                  <Loader2 className="h-4 w-4 animate-spin text-primary" />
                  <span className="text-sm text-muted-foreground">AI is thinking...</span>
                </div>
              </div>
            )}
          </div>

          {/* Suggested prompts */}
          <div className="border-t border-border p-3">
            <div className="mb-2 flex flex-wrap gap-2">
              {suggestedPrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => handleSend(prompt)}
                  className="rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="border-t border-border p-4">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask AI to do anything..."
                className="flex-1 rounded-lg border border-border bg-secondary/50 px-4 py-2.5 text-sm outline-none focus:border-primary/50"
              />
              <Button onClick={() => handleSend()} size="icon" className="h-10 w-10">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Agent sidebar */}
        <Card className="hidden lg:flex lg:flex-col overflow-hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Bot className="h-4 w-4 text-primary" />
              Active Agents
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto scrollbar-thin space-y-3">
            {[
              { name: 'Marketing Manager', status: 'Active', tasks: 156, rate: 94 },
              { name: 'Research Agent', status: 'Running', tasks: 203, rate: 91 },
              { name: 'Lead Agent', status: 'Active', tasks: 312, rate: 89 },
              { name: 'Content Agent', status: 'Active', tasks: 178, rate: 92 },
              { name: 'Sales Agent', status: 'Active', tasks: 134, rate: 88 },
              { name: 'Email Agent', status: 'Active', tasks: 245, rate: 90 },
              { name: 'Social Agent', status: 'Idle', tasks: 112, rate: 85 },
              { name: 'Conversation Agent', status: 'Running', tasks: 198, rate: 93 },
              { name: 'Analytics Agent', status: 'Active', tasks: 87, rate: 95 },
            ].map((agent) => (
              <div key={agent.name} className="rounded-lg border border-border bg-card/50 p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{agent.name}</span>
                  <div className={cn(
                    'h-2 w-2 rounded-full',
                    agent.status === 'Running' ? 'bg-primary animate-pulse' : agent.status === 'Active' ? 'bg-success' : 'bg-muted-foreground'
                  )} />
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                  <span>{agent.tasks} tasks</span>
                  <span>{agent.rate}% success</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
