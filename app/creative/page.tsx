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
import { AIBadge } from '@/components/shared/ai-badge';
import { cn } from '@/lib/utils';
import {
  Image, Film, Layers, LayoutTemplate, FolderOpen, Sparkles, Loader2,
  Play, Pause, Download, Plus, Trash2, Mic, Music, Type, Video, ArrowRight,
} from 'lucide-react';

const aspectRatios = [
  { label: '1:1', value: '1:1', w: 'w-24', h: 'h-24' },
  { label: '4:5', value: '4:5', w: 'w-20', h: 'h-24' },
  { label: '9:16', value: '9:16', w: 'w-14', h: 'h-24' },
  { label: '16:9', value: '16:9', w: 'w-32', h: 'h-18' },
];

const videoSteps = ['Script', 'Scenes', 'Visuals', 'Voice', 'Music', 'Captions', 'Render', 'Export'];

export default function CreativeStudioPage() {
  const [generating, setGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState('image');
  const [videoStep, setVideoStep] = useState(0);
  const [rendering, setRendering] = useState(false);
  const [renderProgress, setRenderProgress] = useState(0);

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => setGenerating(false), 2500);
  };

  const handleRender = () => {
    setRendering(true);
    setRenderProgress(0);
    const interval = setInterval(() => {
      setRenderProgress((prev) => {
        if (prev >= 100) { clearInterval(interval); setRendering(false); return 100; }
        return prev + 5;
      });
    }, 200);
  };

  return (
    <div className="animate-fade-in">
      <PageHeader title="Creative Studio" description="Generate images, carousels, and videos with AI. Build visual content for any platform.">
        <AIBadge label="AI Powered" />
      </PageHeader>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="image" className="gap-2"><Image className="h-3.5 w-3.5" />Image</TabsTrigger>
          <TabsTrigger value="carousel" className="gap-2"><Layers className="h-3.5 w-3.5" />Carousel</TabsTrigger>
          <TabsTrigger value="video" className="gap-2"><Film className="h-3.5 w-3.5" />Video</TabsTrigger>
          <TabsTrigger value="reel" className="gap-2"><Video className="h-3.5 w-3.5" />Reel</TabsTrigger>
          <TabsTrigger value="templates" className="gap-2"><LayoutTemplate className="h-3.5 w-3.5" />Templates</TabsTrigger>
          <TabsTrigger value="assets" className="gap-2"><FolderOpen className="h-3.5 w-3.5" />Assets</TabsTrigger>
        </TabsList>

        {/* Image Tab */}
        <TabsContent value="image" className="mt-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader><CardTitle className="text-sm">Image Generation</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">Prompt</label>
                  <Textarea placeholder="e.g. Luxury hotel room with premium white linen, soft natural lighting, elegant minimalist decor" rows={3} />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">Style</label>
                  <Select defaultValue="Photorealistic">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Photorealistic">Photorealistic</SelectItem>
                      <SelectItem value="Illustration">Illustration</SelectItem>
                      <SelectItem value="3D Render">3D Render</SelectItem>
                      <SelectItem value="Minimalist">Minimalist</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="mb-2 block text-xs font-medium text-muted-foreground">Aspect Ratio</label>
                  <div className="flex gap-2">
                    {aspectRatios.map((ar) => (
                      <button key={ar.value} className="flex flex-col items-center gap-1 rounded-lg border border-border p-2 hover:border-primary/50">
                        <div className={cn('rounded border-2 border-muted-foreground/30', ar.w, ar.h)} />
                        <span className="text-xs">{ar.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">Brand</label>
                  <Select defaultValue="Nexus Supply Co">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent><SelectItem value="Nexus Supply Co">Nexus Supply Co</SelectItem></SelectContent>
                  </Select>
                </div>
                <Button onClick={handleGenerate} disabled={generating} className="w-full gap-2">
                  {generating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                  {generating ? 'Generating...' : 'Generate Image'}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="text-sm">Preview</CardTitle></CardHeader>
              <CardContent>
                {generating ? (
                  <div className="flex flex-col items-center justify-center py-20">
                    <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
                    <div className="text-sm font-medium">AI is creating your image...</div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center border-2 border-dashed border-border rounded-lg py-20">
                    <Image className="h-12 w-12 text-muted-foreground/30 mb-2" />
                    <div className="text-sm text-muted-foreground">Generated image will appear here</div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Video Tab */}
        <TabsContent value="video" className="mt-4">
          <Card>
            <CardHeader><CardTitle className="text-sm">Video Workflow</CardTitle></CardHeader>
            <CardContent>
              {/* Workflow Steps */}
              <div className="mb-6 flex flex-wrap items-center gap-2">
                {videoSteps.map((step, idx) => (
                  <div key={step} className="flex items-center gap-2">
                    <button
                      onClick={() => setVideoStep(idx)}
                      className={cn(
                        'flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors',
                        idx === videoStep ? 'border-primary/50 bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:bg-secondary'
                      )}
                    >
                      <span className={cn('flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold',
                        idx < videoStep ? 'bg-success/15 text-success' : idx === videoStep ? 'bg-primary/15 text-primary' : 'bg-muted text-muted-foreground'
                      )}>{idx < videoStep ? '✓' : idx + 1}</span>
                      {step}
                    </button>
                    {idx < videoSteps.length - 1 && <ArrowRight className="h-3 w-3 text-muted-foreground" />}
                  </div>
                ))}
              </div>

              {/* Step Content */}
              {videoStep === 0 && (
                <div className="space-y-3">
                  <div><label className="mb-1 block text-xs font-medium text-muted-foreground">Script</label><Textarea rows={6} placeholder="Write your video script here..." defaultValue="Quality linen is the first thing your guests touch. Our 600 GSM Egyptian cotton towels are built for luxury and durability. 300+ commercial wash cycles. That is the Nexus difference." /></div>
                  <Button size="sm" variant="outline" className="gap-2"><Sparkles className="h-3.5 w-3.5 text-primary" />Generate Script with AI</Button>
                </div>
              )}
              {videoStep === 1 && (
                <div className="space-y-3">
                  {[
                    { id: 1, name: 'Scene 1', duration: '5s', text: 'Hotel room with pristine white linen', visual: 'Wide shot' },
                    { id: 2, name: 'Scene 2', duration: '3s', text: 'Close-up of towel texture', visual: 'Macro' },
                    { id: 3, name: 'Scene 3', duration: '4s', text: 'Nexus logo + CTA', visual: 'Graphics' },
                  ].map((scene) => (
                    <div key={scene.id} className="rounded-lg border border-border p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">{scene.name}</span>
                        <Badge variant="secondary">{scene.duration}</Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div><span className="text-muted-foreground">Text:</span> {scene.text}</div>
                        <div><span className="text-muted-foreground">Visual:</span> {scene.visual}</div>
                      </div>
                    </div>
                  ))}
                  <Button size="sm" variant="outline" className="gap-2"><Plus className="h-3.5 w-3.5" />Add Scene</Button>
                </div>
              )}
              {videoStep >= 2 && videoStep <= 5 && (
                <div className="space-y-3">
                  {[
                    { icon: Image, label: 'Visuals', desc: 'AI-generated scene visuals' },
                    { icon: Mic, label: 'Voice', desc: 'AI voiceover — select voice' },
                    { icon: Music, label: 'Music', desc: 'Background music selection' },
                    { icon: Type, label: 'Captions', desc: 'Auto-generated captions' },
                  ][videoStep - 2] && (
                    <div className="rounded-lg border border-border p-6">
                      <div className="flex items-center gap-3 mb-4">
                        {[Image, Mic, Music, Type][videoStep - 2] && (() => { const Icon = [Image, Mic, Music, Type][videoStep - 2]; return <Icon className="h-5 w-5 text-primary" />; })()}
                        <div>
                          <div className="text-sm font-medium">{['Visuals', 'Voice', 'Music', 'Captions'][videoStep - 2]}</div>
                          <div className="text-xs text-muted-foreground">{['AI-generated scene visuals', 'AI voiceover — select voice', 'Background music selection', 'Auto-generated captions'][videoStep - 2]}</div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline" className="gap-2"><Sparkles className="h-3.5 w-3.5 text-primary" />Generate with AI</Button>
                    </div>
                  )}
                </div>
              )}
              {videoStep === 6 && (
                <div className="space-y-4">
                  <div className="rounded-lg border border-border p-6 text-center">
                    {rendering ? (
                      <>
                        <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
                        <div className="text-sm font-medium mb-2">Rendering video... {renderProgress}%</div>
                        <div className="h-2 rounded-full bg-secondary overflow-hidden">
                          <div className="h-full bg-primary transition-all" style={{ width: `${renderProgress}%` }} />
                        </div>
                      </>
                    ) : renderProgress === 100 ? (
                      <>
                        <div className="text-sm font-medium mb-2 text-success">Render complete!</div>
                        <Button size="sm" className="gap-2"><Download className="h-3.5 w-3.5" />Download Video</Button>
                      </>
                    ) : (
                      <>
                        <Film className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
                        <div className="text-sm text-muted-foreground mb-4">Ready to render your video</div>
                        <Button onClick={handleRender} className="gap-2"><Play className="h-3.5 w-3.5" />Start Render</Button>
                      </>
                    )}
                  </div>
                </div>
              )}
              {videoStep === 7 && (
                <div className="rounded-lg border border-border p-6 text-center">
                  <Download className="h-12 w-12 text-primary mx-auto mb-4" />
                  <div className="text-sm font-medium mb-2">Export your video</div>
                  <div className="flex justify-center gap-2">
                    <Button size="sm" variant="outline" className="gap-2"><Download className="h-3.5 w-3.5" />MP4 (1080p)</Button>
                    <Button size="sm" variant="outline" className="gap-2"><Download className="h-3.5 w-3.5" />MP4 (4K)</Button>
                    <Button size="sm" variant="outline" className="gap-2"><Download className="h-3.5 w-3.5" />WebM</Button>
                  </div>
                </div>
              )}

              {videoStep < videoSteps.length - 1 && (
                <div className="mt-4 flex justify-end">
                  <Button size="sm" onClick={() => setVideoStep(videoStep + 1)} className="gap-2">Next Step <ArrowRight className="h-3.5 w-3.5" /></Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="carousel" className="mt-4">
          <Card><CardContent className="flex flex-col items-center justify-center py-20"><Layers className="h-12 w-12 text-muted-foreground/30 mb-2" /><div className="text-sm text-muted-foreground">Create multi-slide carousels for Instagram and LinkedIn</div><Button className="mt-4 gap-2"><Plus className="h-3.5 w-3.5" />Create Carousel</Button></CardContent></Card>
        </TabsContent>
        <TabsContent value="reel" className="mt-4">
          <Card><CardContent className="flex flex-col items-center justify-center py-20"><Video className="h-12 w-12 text-muted-foreground/30 mb-2" /><div className="text-sm text-muted-foreground">Create short-form reels with AI</div><Button className="mt-4 gap-2"><Plus className="h-3.5 w-3.5" />Create Reel</Button></CardContent></Card>
        </TabsContent>
        <TabsContent value="templates" className="mt-4">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {['Hotel Promo', 'Product Showcase', 'Testimonial', 'Seasonal Campaign'].map((t) => (
              <Card key={t} className="cursor-pointer transition-all hover:border-primary/30"><CardContent className="p-4"><div className="aspect-video rounded-lg bg-secondary mb-2" /><div className="text-sm font-medium">{t}</div><div className="text-xs text-muted-foreground">Template</div></CardContent></Card>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="assets" className="mt-4">
          <Card><CardContent className="flex flex-col items-center justify-center py-20"><FolderOpen className="h-12 w-12 text-muted-foreground/30 mb-2" /><div className="text-sm text-muted-foreground">Upload and manage your brand assets</div><Button className="mt-4 gap-2"><Plus className="h-3.5 w-3.5" />Upload Asset</Button></CardContent></Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
