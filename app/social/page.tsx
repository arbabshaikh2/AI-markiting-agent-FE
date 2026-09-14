'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ConnectionStatusBadge } from '@/components/shared/status-badges';
import { DemoBadge } from '@/components/shared/demo-badge';
import { cn } from '@/lib/utils';
import {
  Facebook, Instagram, Linkedin, Twitter, Share2, Image as ImageIcon,
  Calendar, Send, Sparkles, CheckCircle2, Clock, TrendingUp, Eye,
} from 'lucide-react';

const platforms = [
  { name: 'Facebook', icon: Facebook, connected: true, followers: '12.4K', posts: 45 },
  { name: 'Instagram', icon: Instagram, connected: true, followers: '8.7K', posts: 62 },
  { name: 'LinkedIn', icon: Linkedin, connected: true, followers: '5.2K', posts: 28 },
  { name: 'X', icon: Twitter, connected: true, followers: '3.1K', posts: 19 },
];

export default function SocialPage() {
  const [activePlatform, setActivePlatform] = useState('Facebook');

  return (
    <div className="animate-fade-in">
      <PageHeader title="Social Media Manager" description="Manage all your social platforms — publish, schedule, and track performance.">
        <DemoBadge />
      </PageHeader>

      {/* Platform Cards */}
      <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        {platforms.map((p) => {
          const Icon = p.icon;
          return (
            <Card key={p.name} className={cn('cursor-pointer transition-all', activePlatform === p.name ? 'border-primary/50 ring-1 ring-primary/20' : 'hover:border-primary/30')} onClick={() => setActivePlatform(p.name)}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon className="h-5 w-5" /></div>
                  <ConnectionStatusBadge status={p.connected ? 'Connected' : 'Disconnected'} />
                </div>
                <div className="text-sm font-semibold">{p.name}</div>
                <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                  <span>{p.followers} followers</span>
                  <span>{p.posts} posts</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Tabs defaultValue="composer">
        <TabsList>
          <TabsTrigger value="composer">Composer</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
          <TabsTrigger value="published">Published</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        {/* Composer */}
        <TabsContent value="composer" className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader><CardTitle className="text-sm">Publishing Composer — {activePlatform}</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 rounded-lg border border-dashed border-border p-4 cursor-pointer hover:border-primary/50">
                <ImageIcon className="h-5 w-5 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Upload media or drag and drop</span>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">Caption</label>
                <Textarea rows={4} placeholder="Write your caption..." />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">Hashtags</label>
                <Input placeholder="#Hospitality #HotelManagement" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">Keywords</label>
                <Input placeholder="hotel, linen, supply" />
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="gap-2"><Sparkles className="h-3.5 w-3.5 text-primary" />Generate with AI</Button>
                <Button variant="outline" size="sm" className="gap-2"><Calendar className="h-3.5 w-3.5" />Schedule</Button>
                <Button size="sm" className="gap-2 ml-auto"><Send className="h-3.5 w-3.5" />Publish</Button>
              </div>
            </CardContent>
          </Card>

          {/* Preview */}
          <Card>
            <CardHeader><CardTitle className="text-sm">Preview — {activePlatform}</CardTitle></CardHeader>
            <CardContent>
              <div className="mx-auto max-w-[320px] rounded-2xl border border-border bg-card p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold">NS</div>
                  <div><div className="text-sm font-medium">Nexus Supply Co</div><div className="text-[10px] text-muted-foreground">Sponsored</div></div>
                </div>
                <div className="aspect-square rounded-lg bg-secondary mb-3 flex items-center justify-center"><ImageIcon className="h-12 w-12 text-muted-foreground/30" /></div>
                <div className="text-sm">Premium hotel towels — 600 GSM Egyptian cotton. Built for luxury and durability. Bulk pricing available for hotels and resorts.</div>
                <div className="mt-2 text-xs text-primary">#Hospitality #HotelManagement #LinenSupply</div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Scheduled */}
        <TabsContent value="scheduled" className="mt-4">
          <Card>
            <CardHeader><CardTitle className="text-sm">Scheduled Posts</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {[
                { title: 'Premium Towel Showcase', platform: 'Instagram', time: 'Sep 12, 2:00 PM' },
                { title: 'Monthly Newsletter', platform: 'Email', time: 'Sep 15, 9:00 AM' },
                { title: 'How to Check Towel Quality', platform: 'Instagram', time: 'Sep 14, 11:00 AM' },
              ].map((post, i) => (
                <div key={i} className="flex items-center gap-3 rounded-lg border border-border p-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary"><Clock className="h-4 w-4 text-muted-foreground" /></div>
                  <div className="flex-1"><div className="text-sm font-medium">{post.title}</div><div className="text-xs text-muted-foreground">{post.platform} · {post.time}</div></div>
                  <Badge variant="secondary">Scheduled</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Published */}
        <TabsContent value="published" className="mt-4">
          <Card>
            <CardHeader><CardTitle className="text-sm">Recently Published</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {[
                { title: 'Why Hotel Linen Quality Matters', platform: 'LinkedIn', time: 'Sep 8', engagement: '85%' },
                { title: 'Hotel Supply Tip', platform: 'X', time: 'Sep 7', engagement: '80%' },
                { title: 'The Cost of Cheap Hotel Linen', platform: 'LinkedIn', time: 'Sep 6', engagement: '89%' },
              ].map((post, i) => (
                <div key={i} className="flex items-center gap-3 rounded-lg border border-border p-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-success/10 text-success"><CheckCircle2 className="h-4 w-4" /></div>
                  <div className="flex-1"><div className="text-sm font-medium">{post.title}</div><div className="text-xs text-muted-foreground">{post.platform} · {post.time}</div></div>
                  <div className="flex items-center gap-1 text-xs text-success"><TrendingUp className="h-3 w-3" />{post.engagement}</div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Performance */}
        <TabsContent value="performance" className="mt-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            {[
              { label: 'Total Reach', value: '48.2K', change: '+12%' },
              { label: 'Engagement Rate', value: '7.4%', change: '+2.1%' },
              { label: 'Link Clicks', value: '1,240', change: '+8%' },
              { label: 'Conversions', value: '42', change: '+15%' },
            ].map((stat) => (
              <Card key={stat.label}><CardContent className="p-4">
                <div className="text-xs text-muted-foreground">{stat.label}</div>
                <div className="mt-1 text-2xl font-bold">{stat.value}</div>
                <div className="mt-1 text-xs text-success">{stat.change}</div>
              </CardContent></Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
