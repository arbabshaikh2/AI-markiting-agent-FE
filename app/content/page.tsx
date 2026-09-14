'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AIBadge } from '@/components/shared/ai-badge';
import { ContentStatusBadge } from '@/components/shared/status-badges';
import { mockContent } from '@/lib/mock-data';
import type { ContentType } from '@/lib/types';
import { cn } from '@/lib/utils';
import {
  Sparkles, RefreshCw, Wand2, Minimize2, Maximize2, Languages, Send,
  Calendar, FileText, CheckCircle2, Loader2, Plus, X, Hash, TrendingUp,
} from 'lucide-react';

const contentTypes: ContentType[] = [
  'Facebook Post', 'Instagram Post', 'Instagram Reel', 'LinkedIn Post',
  'X Post', 'Blog', 'Ad Copy', 'Product Description', 'Email', 'Cold Email',
  'WhatsApp Message', 'Video Script',
];

const tones = ['Professional', 'Casual', 'Friendly', 'Formal', 'Sales-focused', 'Persuasive', 'Informative'];
const languages = ['English', 'Spanish', 'French', 'German', 'Portuguese', 'Arabic'];

export default function ContentStudioPage() {
  const [selectedType, setSelectedType] = useState<ContentType>('LinkedIn Post');
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [output, setOutput] = useState('');
  const [hashtags, setHashtags] = useState<string[]>(['#Hospitality', '#HotelManagement', '#LinenSupply']);
  const [keywords, setKeywords] = useState<string[]>(['hotel linen', 'guest satisfaction', 'procurement']);
  const [topic, setTopic] = useState('Why hotel linen quality matters');

  const handleGenerate = () => {
    setGenerating(true);
    setGenerated(false);
    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
      setOutput(`Did you know that linen quality is the #1 factor in guest satisfaction scores?\n\nAt Nexus Supply, we source premium hotel-grade linen that lasts 3x longer than standard options. Our 600 GSM Egyptian cotton towels are built for commercial use — 300+ wash cycles without losing softness.\n\nHere is why hotels switch to us:\n- 30% lower replacement costs over 2 years\n- Consistent quality across all properties\n- Bulk pricing for chains of any size\n\nReady to upgrade your linen program? Let's talk.`);
    }, 2000);
  };

  return (
    <div className="animate-fade-in">
      <PageHeader title="Content Studio" description="Generate AI-powered content for any channel — social, email, blog, ads, and more.">
        <AIBadge label="AI Powered" />
      </PageHeader>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left - Content type selector + inputs */}
        <div className="lg:col-span-4 space-y-4">
          <Card>
            <CardHeader><CardTitle className="text-sm">Content Type</CardTitle></CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                {contentTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={cn(
                      'rounded-lg border px-3 py-2 text-xs font-medium transition-colors text-left',
                      selectedType === type ? 'border-primary/50 bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:bg-secondary'
                    )}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-sm">Content Inputs</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">Topic</label>
                <Input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. Hotel linen quality" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">Audience</label>
                <Input placeholder="e.g. Hotel procurement managers" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">Goal</label>
                <Input placeholder="e.g. Drive inquiries" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">Tone</label>
                  <Select defaultValue="Professional">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>{tones.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">Language</label>
                  <Select defaultValue="English">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>{languages.map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">Length</label>
                <Select defaultValue="Medium">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="Short">Short</SelectItem><SelectItem value="Medium">Medium</SelectItem><SelectItem value="Long">Long</SelectItem></SelectContent>
                </Select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">CTA</label>
                <Input placeholder="e.g. Schedule a call" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">Keywords</label>
                <Input placeholder="hotel, linen, procurement" />
              </div>
              <Button onClick={handleGenerate} disabled={generating} className="w-full gap-2">
                {generating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                {generating ? 'Generating...' : 'Generate'}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Right - Output editor */}
        <div className="lg:col-span-8 space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm">Output Editor</CardTitle>
                {generated && (
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">{output.length} chars</Badge>
                    <div className="flex items-center gap-1 rounded-md bg-primary/10 px-2 py-0.5 text-xs text-primary">
                      <TrendingUp className="h-3 w-3" />AI Score: 87
                    </div>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {generating ? (
                <div className="flex flex-col items-center justify-center py-16">
                  <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
                  <div className="text-sm font-medium">AI is generating content...</div>
                  <div className="mt-1 text-xs text-muted-foreground">Analyzing topic, tone, and keywords</div>
                </div>
              ) : generated ? (
                <>
                  <Textarea value={output} onChange={(e) => setOutput(e.target.value)} className="min-h-[300px] resize-none" />
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" className="gap-1.5"><RefreshCw className="h-3.5 w-3.5" />Regenerate</Button>
                    <Button size="sm" variant="outline" className="gap-1.5"><Wand2 className="h-3.5 w-3.5" />Improve</Button>
                    <Button size="sm" variant="outline" className="gap-1.5"><Minimize2 className="h-3.5 w-3.5" />Shorten</Button>
                    <Button size="sm" variant="outline" className="gap-1.5"><Maximize2 className="h-3.5 w-3.5" />Expand</Button>
                    <Button size="sm" variant="outline" className="gap-1.5"><Sparkles className="h-3.5 w-3.5" />Make Professional</Button>
                    <Button size="sm" variant="outline" className="gap-1.5"><Sparkles className="h-3.5 w-3.5" />Make Sales-focused</Button>
                    <Button size="sm" variant="outline" className="gap-1.5"><Languages className="h-3.5 w-3.5" />Translate</Button>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
                    <Button size="sm" variant="outline" className="gap-1.5"><FileText className="h-3.5 w-3.5" />Save Draft</Button>
                    <Button size="sm" variant="outline" className="gap-1.5"><Calendar className="h-3.5 w-3.5" />Schedule</Button>
                    <Button size="sm" variant="outline" className="gap-1.5"><Plus className="h-3.5 w-3.5" />Add to Campaign</Button>
                    <Button size="sm" className="gap-1.5"><Send className="h-3.5 w-3.5" />Send for Approval</Button>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center py-16">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
                    <Sparkles className="h-8 w-8" />
                  </div>
                  <div className="text-sm font-medium">Ready to generate</div>
                  <div className="mt-1 text-xs text-muted-foreground">Fill in the inputs and click Generate to create content.</div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Hashtag & Keyword Panel */}
          {generated && (
            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2 text-sm"><Hash className="h-4 w-4 text-primary" />Hashtags & Keywords</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="mb-2 text-xs font-medium text-muted-foreground">Primary Keywords</div>
                  <div className="flex flex-wrap gap-2">
                    {keywords.map((kw) => (
                      <Badge key={kw} variant="secondary" className="gap-1">{kw}<button onClick={() => setKeywords(keywords.filter((k) => k !== kw))}><X className="h-3 w-3" /></button></Badge>
                    ))}
                    <Button size="sm" variant="outline" className="h-6 gap-1 text-xs"><Plus className="h-3 w-3" />Add</Button>
                  </div>
                </div>
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <div className="text-xs font-medium text-muted-foreground">Suggested Hashtags</div>
                    <Button size="sm" variant="ghost" className="h-6 gap-1 text-xs"><RefreshCw className="h-3 w-3" />Regenerate</Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {hashtags.map((tag) => (
                      <Badge key={tag} variant="outline" className="gap-1">{tag}<button onClick={() => setHashtags(hashtags.filter((h) => h !== tag))}><X className="h-3 w-3" /></button></Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="mb-2 text-xs font-medium text-muted-foreground">Trending Suggestions</div>
                  <div className="flex flex-wrap gap-2">
                    {['#HotelTrends', '#SupplyChain', '#ProcurementTips', '#HospitalityDesign'].map((tag) => (
                      <button key={tag} onClick={() => !hashtags.includes(tag) && setHashtags([...hashtags, tag])} className="rounded-full border border-dashed border-border px-3 py-1 text-xs text-muted-foreground hover:border-primary/50 hover:text-foreground">
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Recent Content */}
      <div className="mt-6">
        <h3 className="mb-3 text-sm font-semibold">Recent Content</h3>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
          {mockContent.slice(0, 4).map((item) => (
            <Card key={item.id} className="cursor-pointer transition-all hover:border-primary/30">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary" className="text-[10px]">{item.type}</Badge>
                  <ContentStatusBadge status={item.status} />
                </div>
                <div className="text-sm font-medium line-clamp-1">{item.title}</div>
                <div className="text-xs text-muted-foreground line-clamp-2 mt-1">{item.body}</div>
                {item.aiScore && <div className="mt-2 flex items-center gap-1 text-xs"><AIBadge label="AI" />Score: {item.aiScore}</div>}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
