'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { TemperatureBadge } from '@/components/shared/status-badges';
import { AIBadge } from '@/components/shared/ai-badge';
import { mockLeads } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import {
  ArrowLeft, Mail, Phone, Globe, MapPin, Facebook, Instagram, Linkedin,
  Building2, Sparkles, Target, AlertTriangle, Lightbulb, TrendingUp,
  Calendar, CheckCircle2, Clock, FileText, MessageSquare, UserPlus,
} from 'lucide-react';

export default function LeadDetailPage() {
  const params = useParams();
  const lead = mockLeads.find((l) => l.id === params.id) || mockLeads[0];

  const scoreBreakdown = [
    { label: 'Industry Fit', value: lead.score.industryFit, max: 20 },
    { label: 'Location', value: lead.score.location, max: 20 },
    { label: 'Role', value: lead.score.role, max: 20 },
    { label: 'Company Size', value: lead.score.companySize, max: 20 },
    { label: 'Engagement', value: lead.score.engagement, max: 20 },
  ];

  return (
    <div className="animate-fade-in">
      <div className="mb-4">
        <Link href="/leads/finder" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Lead Finder
        </Link>
      </div>

      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary text-lg font-bold">
            {lead.contactName.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{lead.contactName}</h1>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><Building2 className="h-3.5 w-3.5" />{lead.companyName}</span>
              <span>·</span>
              <span>{lead.jobTitle}</span>
              <span>·</span>
              <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{lead.city || lead.country}</span>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <div className={cn(
                'flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold',
                lead.score.total >= 85 ? 'bg-red-500/15 text-red-400' : lead.score.total >= 70 ? 'bg-amber-500/15 text-amber-400' : 'bg-blue-500/15 text-blue-400'
              )}>{lead.score.total}</div>
              <TemperatureBadge temperature={lead.temperature} />
              <Badge variant="outline">{lead.stage}</Badge>
              <AIBadge label="AI Scored" />
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2"><MessageSquare className="h-3.5 w-3.5" />Message</Button>
          <Button variant="outline" size="sm" className="gap-2"><UserPlus className="h-3.5 w-3.5" />Add to CRM</Button>
          <Button size="sm" className="gap-2"><Sparkles className="h-3.5 w-3.5" />Ask AI</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Left column - main content */}
        <div className="lg:col-span-2 space-y-4">
          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="research">AI Research</TabsTrigger>
              <TabsTrigger value="timeline">Timeline</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
            </TabsList>

            {/* Overview */}
            <TabsContent value="overview" className="space-y-4 mt-4">
              {/* Contact Info */}
              <Card>
                <CardHeader><CardTitle className="text-base">Contact Information</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  {lead.email && (
                    <div className="flex items-center gap-3"><Mail className="h-4 w-4 text-muted-foreground" /><span className="text-sm">{lead.email}</span></div>
                  )}
                  {lead.phone && (
                    <div className="flex items-center gap-3"><Phone className="h-4 w-4 text-muted-foreground" /><span className="text-sm">{lead.phone}</span></div>
                  )}
                  {lead.website && (
                    <div className="flex items-center gap-3"><Globe className="h-4 w-4 text-muted-foreground" /><span className="text-sm">{lead.website}</span></div>
                  )}
                  <Separator />
                  <div className="flex flex-wrap gap-3">
                    {lead.linkedinUrl && <a href={`https://${lead.linkedinUrl}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm text-primary hover:underline"><Linkedin className="h-4 w-4" />LinkedIn</a>}
                    {lead.facebookUrl && <a href={`https://${lead.facebookUrl}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm text-primary hover:underline"><Facebook className="h-4 w-4" />Facebook</a>}
                    {lead.instagramUrl && <a href={`https://${lead.instagramUrl}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm text-primary hover:underline"><Instagram className="h-4 w-4" />Instagram</a>}
                  </div>
                </CardContent>
              </Card>

              {/* Pain Points */}
              {lead.painPoints && (
                <Card>
                  <CardHeader><CardTitle className="flex items-center gap-2 text-base"><AlertTriangle className="h-4 w-4 text-amber-400" />Pain Points</CardTitle></CardHeader>
                  <CardContent className="space-y-2">
                    {lead.painPoints.map((pp, i) => (
                      <div key={i} className="flex items-start gap-2 rounded-lg border border-border p-3">
                        <AlertTriangle className="h-4 w-4 text-amber-400 mt-0.5 shrink-0" />
                        <span className="text-sm">{pp}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}

              {/* Potential Needs */}
              {lead.potentialNeeds && (
                <Card>
                  <CardHeader><CardTitle className="flex items-center gap-2 text-base"><Lightbulb className="h-4 w-4 text-primary" />Potential Needs</CardTitle></CardHeader>
                  <CardContent className="space-y-2">
                    {lead.potentialNeeds.map((need, i) => (
                      <div key={i} className="flex items-start gap-2 rounded-lg border border-border p-3">
                        <Lightbulb className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                        <span className="text-sm">{need}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}

              {/* Recommended Offer & Channel */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Card className="border-primary/20">
                  <CardHeader><CardTitle className="flex items-center gap-2 text-base"><Target className="h-4 w-4 text-primary" />Recommended Offer</CardTitle></CardHeader>
                  <CardContent><p className="text-sm">{lead.recommendedOffer}</p></CardContent>
                </Card>
                <Card>
                  <CardHeader><CardTitle className="flex items-center gap-2 text-base"><TrendingUp className="h-4 w-4 text-primary" />Recommended Channel</CardTitle></CardHeader>
                  <CardContent>
                    <Badge variant="secondary" className="text-sm">{lead.recommendedChannel}</Badge>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* AI Research */}
            <TabsContent value="research" className="space-y-4 mt-4">
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Sparkles className="h-4 w-4 text-primary" />AI Research Summary
                    <AIBadge />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">{lead.aiReasoning}</p>
                </CardContent>
              </Card>

              {/* Score Breakdown */}
              <Card>
                <CardHeader><CardTitle className="text-base">Lead Score Breakdown</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-center">
                    <div className="relative flex h-32 w-32 items-center justify-center rounded-full border-4 border-primary/20">
                      <div className="text-center">
                        <div className="text-3xl font-bold">{lead.score.total}</div>
                        <div className="text-xs text-muted-foreground">/ 100</div>
                      </div>
                    </div>
                  </div>
                  {scoreBreakdown.map((item) => (
                    <div key={item.label}>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{item.label}</span>
                        <span className="font-medium">{item.value}/{item.max}</span>
                      </div>
                      <Progress value={(item.value / item.max) * 100} className="h-2" />
                    </div>
                  ))}
                  <div className="rounded-lg bg-primary/5 p-3">
                    <div className="flex items-start gap-2">
                      <AIBadge label="AI" />
                      <p className="text-sm text-muted-foreground">{lead.score.explanation}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Timeline */}
            <TabsContent value="timeline" className="mt-4">
              <Card>
                <CardHeader><CardTitle className="text-base">Lead Timeline</CardTitle></CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {lead.timeline?.map((event, i) => (
                      <div key={event.id} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-success/10 text-success">
                            <CheckCircle2 className="h-4 w-4" />
                          </div>
                          {i < (lead.timeline?.length || 0) - 1 && <div className="w-px flex-1 bg-border mt-1" />}
                        </div>
                        <div className="flex-1 pb-4">
                          <div className="text-sm font-medium">{event.description}</div>
                          <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {new Date(event.timestamp).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                            {event.channel && <Badge variant="outline" className="text-[10px]">{event.channel}</Badge>}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Activity */}
            <TabsContent value="activity" className="mt-4">
              <Card>
                <CardHeader><CardTitle className="text-base">Recent Activity</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { icon: Mail, text: 'Email sent — Introduction', time: '2 days ago', channel: 'Email' },
                    { icon: FileText, text: 'Lead enriched by AI', time: '3 days ago', isAI: true },
                    { icon: CheckCircle2, text: 'Lead discovered', time: '4 days ago' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 rounded-lg border border-border p-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
                        <item.icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm">{item.text}</span>
                          {item.isAI && <AIBadge />}
                        </div>
                        <div className="text-xs text-muted-foreground">{item.time}</div>
                      </div>
                      {item.channel && <Badge variant="outline" className="text-[10px]">{item.channel}</Badge>}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right column - sidebar */}
        <div className="space-y-4">
          {/* Quick Info */}
          <Card>
            <CardHeader><CardTitle className="text-base">Lead Details</CardTitle></CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Source</span><span>{lead.source}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Stage</span><Badge variant="outline">{lead.stage}</Badge></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Owner</span><span>{lead.ownerName}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Created</span><span>{new Date(lead.createdAt).toLocaleDateString()}</span></div>
              <Separator />
              <div>
                <div className="mb-1.5 text-muted-foreground">Tags</div>
                <div className="flex flex-wrap gap-1">
                  {lead.tags.map((tag) => <Badge key={tag} variant="secondary" className="text-[10px]">{tag}</Badge>)}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* AI Actions */}
          <Card className="border-primary/20">
            <CardHeader><CardTitle className="flex items-center gap-2 text-base"><Sparkles className="h-4 w-4 text-primary" />AI Actions</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" size="sm" className="w-full justify-start gap-2"><Sparkles className="h-3.5 w-3.5 text-primary" />Ask AI about this lead</Button>
              <Button variant="outline" size="sm" className="w-full justify-start gap-2"><FileText className="h-3.5 w-3.5" />Generate personalized email</Button>
              <Button variant="outline" size="sm" className="w-full justify-start gap-2"><MessageSquare className="h-3.5 w-3.5" />Draft LinkedIn message</Button>
              <Button variant="outline" size="sm" className="w-full justify-start gap-2"><Calendar className="h-3.5 w-3.5" />Create follow-up task</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
