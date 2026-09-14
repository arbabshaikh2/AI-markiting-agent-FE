'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CampaignStatusBadge } from '@/components/shared/status-badges';
import { AIBadge } from '@/components/shared/ai-badge';
import { mockCampaigns } from '@/lib/mock-data';
import type { MessageChannel } from '@/lib/types';
import { cn } from '@/lib/utils';
import {
  Plus, Megaphone, Mail, Facebook, Instagram, Linkedin, MessageCircle,
  Sparkles, Play, Pause, Copy, Trash2, ArrowRight, Wand2, RefreshCw,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const channelIcons: Record<MessageChannel, LucideIcon> = {
  Email: Mail, Facebook, Instagram, LinkedIn: Linkedin, WhatsApp: MessageCircle,
};

const channelColors: Record<MessageChannel, string> = {
  Email: 'bg-blue-500/10 text-blue-400',
  Facebook: 'bg-indigo-500/10 text-indigo-400',
  Instagram: 'bg-pink-500/10 text-pink-400',
  LinkedIn: 'bg-cyan-500/10 text-cyan-400',
  WhatsApp: 'bg-green-500/10 text-green-400',
};

export default function CampaignsPage() {
  const [selectedCampaign, setSelectedCampaign] = useState<string | null>(null);
  const [showBuilder, setShowBuilder] = useState(false);

  const campaign = mockCampaigns.find((c) => c.id === selectedCampaign);

  return (
    <div className="animate-fade-in">
      <PageHeader title="Campaigns" description="Multi-channel outreach campaigns — email, social, and WhatsApp sequences.">
        <Button size="sm" className="gap-2" onClick={() => setShowBuilder(true)}><Plus className="h-3.5 w-3.5" />New Campaign</Button>
      </PageHeader>

      {!campaign && !showBuilder && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {mockCampaigns.map((c) => (
            <Card key={c.id} className="cursor-pointer transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5" onClick={() => setSelectedCampaign(c.id)}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Megaphone className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{c.name}</CardTitle>
                      <CampaignStatusBadge status={c.status} />
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">{c.objective}</p>
                <div className="flex flex-wrap gap-1">
                  {c.channels.map((ch) => {
                    const Icon = channelIcons[ch];
                    return <span key={ch} className={cn('flex items-center gap-1 rounded-md px-2 py-0.5 text-xs', channelColors[ch])}><Icon className="h-3 w-3" />{ch}</span>;
                  })}
                </div>
                <div className="grid grid-cols-3 gap-2 pt-2 text-xs">
                  <div><div className="text-muted-foreground">Leads</div><div className="font-bold">{c.leadCount}</div></div>
                  <div><div className="text-muted-foreground">Sent</div><div className="font-bold">{c.sent}</div></div>
                  <div><div className="text-muted-foreground">Replies</div><div className="font-bold">{c.replied}</div></div>
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <Button size="sm" variant="outline" className="gap-1 h-7 text-xs">{c.status === 'Active' ? <><Pause className="h-3 w-3" />Pause</> : <><Play className="h-3 w-3" />Resume</>}</Button>
                  <Button size="sm" variant="ghost" className="gap-1 h-7 text-xs"><Copy className="h-3 w-3" />Duplicate</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Campaign Detail / Builder */}
      {(campaign || showBuilder) && (
        <CampaignDetail
          campaign={campaign}
          isNew={showBuilder}
          onBack={() => { setSelectedCampaign(null); setShowBuilder(false); }}
        />
      )}
    </div>
  );
}

function CampaignDetail({ campaign, isNew, onBack }: { campaign: typeof mockCampaigns[0] | undefined; isNew: boolean; onBack: () => void }) {
  const [steps, setSteps] = useState(campaign?.steps || [
    { id: 's1', day: 1, channel: 'Email' as MessageChannel, subject: '', message: '', delay: 'Day 1', requiresApproval: true, status: 'Draft' as const },
  ]);
  const [showPersonalize, setShowPersonalize] = useState(false);

  return (
    <div>
      <Button variant="ghost" size="sm" className="mb-4 gap-1" onClick={onBack}>← Back to Campaigns</Button>

      <Card className="mb-4">
        <CardHeader><CardTitle className="text-base">{isNew ? 'Create New Campaign' : campaign?.name}</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Campaign Name</label>
              <Input defaultValue={campaign?.name || ''} placeholder="e.g. US Hotel Buyers Outreach" />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Objective</label>
              <Input defaultValue={campaign?.objective || ''} placeholder="e.g. Generate meetings with hotel procurement managers" />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Target Audience</label>
              <Input defaultValue={campaign?.audience || ''} placeholder="e.g. US Hotels — Procurement Managers" />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Channels</label>
              <div className="flex flex-wrap gap-2">
                {(['Email', 'Facebook', 'Instagram', 'LinkedIn', 'WhatsApp'] as MessageChannel[]).map((ch) => {
                  const Icon = channelIcons[ch];
                  const active = campaign?.channels.includes(ch) || ch === 'Email';
                  return (
                    <button key={ch} className={cn('flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm transition-colors',
                      active ? 'border-primary/50 bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:bg-secondary')}>
                      <Icon className="h-3.5 w-3.5" />{ch}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sequence Builder */}
      <Card className="mb-4">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Outreach Sequence</CardTitle>
            <Button size="sm" variant="outline" className="gap-2" onClick={() => setSteps([...steps, { id: `s${Date.now()}`, day: steps.length + 1, channel: 'Email', message: '', delay: `Day ${steps.length + 1}`, requiresApproval: false, status: 'Draft' }])}>
              <Plus className="h-3.5 w-3.5" />Add Step
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {steps.map((step, idx) => {
            const Icon = channelIcons[step.channel];
            return (
              <div key={step.id} className="rounded-lg border border-border p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">Day {step.day}</Badge>
                    <span className={cn('flex items-center gap-1 rounded-md px-2 py-0.5 text-xs', channelColors[step.channel])}><Icon className="h-3 w-3" />{step.channel}</span>
                  </div>
                  <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => setSteps(steps.filter((s) => s.id !== step.id))}><Trash2 className="h-3.5 w-3.5" /></Button>
                </div>
                {step.subject && <Input defaultValue={step.subject} placeholder="Subject (email only)" className="mb-2" />}
                <Textarea defaultValue={step.message} placeholder="Message content..." className="mb-2" rows={3} />
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-muted-foreground">Variables:</span>
                  {['{{first_name}}', '{{company}}', '{{job_title}}', '{{industry}}'].map((v) => (
                    <Badge key={v} variant="outline" className="text-[10px] font-mono">{v}</Badge>
                  ))}
                  <div className="ml-auto flex items-center gap-2">
                    <Button size="sm" variant="outline" className="h-7 gap-1 text-xs" onClick={() => setShowPersonalize(!showPersonalize)}>
                      <Sparkles className="h-3 w-3 text-primary" />AI Personalize
                    </Button>
                    <label className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <input type="checkbox" defaultChecked={step.requiresApproval} /> Requires Approval
                    </label>
                  </div>
                </div>
                {showPersonalize && idx === 0 && (
                  <div className="mt-3 rounded-lg border border-primary/20 bg-primary/5 p-3">
                    <div className="mb-2 flex items-center gap-2"><AIBadge label="AI Personalized" /><Button size="sm" variant="ghost" className="h-6 gap-1 text-xs"><RefreshCw className="h-3 w-3" />Regenerate</Button></div>
                    <div className="space-y-2">
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">Generic:</div>
                        <div className="rounded border border-border p-2 text-sm text-muted-foreground">Hi, we provide hotel towels.</div>
                      </div>
                      <div>
                        <div className="text-xs text-primary mb-1">AI Personalized:</div>
                        <div className="rounded border border-primary/20 bg-primary/5 p-2 text-sm">Hi John, I noticed ABC Hotels operates several properties across the US. We help hotel chains like yours reduce linen replacement costs by 30%...</div>
                      </div>
                    </div>
                  </div>
                )}
                {idx < steps.length - 1 && <div className="mt-3 flex justify-center"><ArrowRight className="h-4 w-4 text-muted-foreground rotate-90" /></div>}
              </div>
            );
          })}
        </CardContent>
      </Card>

      {!isNew && campaign && (
        <Card>
          <CardHeader><CardTitle className="text-base">Campaign Analytics</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4 md:grid-cols-6">
              {[
                { label: 'Sent', value: campaign.sent },
                { label: 'Opened', value: campaign.opened },
                { label: 'Replied', value: campaign.replied },
                { label: 'Bounced', value: campaign.bounced },
                { label: 'Meetings', value: campaign.meetings },
                { label: 'Deals', value: campaign.deals },
              ].map((stat) => (
                <div key={stat.label} className="rounded-lg border border-border p-3 text-center">
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onBack}>Cancel</Button>
        <Button variant="outline" className="gap-2"><Wand2 className="h-3.5 w-3.5 text-primary" />Improve with AI</Button>
        <Button className="gap-2">{isNew ? 'Create Campaign' : 'Save Changes'}</Button>
      </div>
    </div>
  );
}
