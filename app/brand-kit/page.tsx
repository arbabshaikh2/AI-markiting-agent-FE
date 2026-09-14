'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AIBadge } from '@/components/shared/ai-badge';
import { mockBrandKit } from '@/lib/mock-data';
import { Save, Upload, Sparkles } from 'lucide-react';

export default function BrandKitPage() {
  const [brand, setBrand] = useState(mockBrandKit);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Brand Kit"
        description="Your brand identity — used automatically by AI when generating content."
      >
        <Button size="sm" className="gap-2">
          <Save className="h-3.5 w-3.5" />
          Save Changes
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Brand Identity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">
                    Brand Name
                  </label>
                  <Input
                    value={brand.brandName}
                    onChange={(e) => setBrand({ ...brand, brandName: e.target.value })}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">
                    Website
                  </label>
                  <Input
                    value={brand.website}
                    onChange={(e) => setBrand({ ...brand, website: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">
                  Logo
                </label>
                <div className="flex items-center gap-3">
                  <div className="flex h-16 w-16 items-center justify-center rounded-lg border border-dashed border-border">
                    <Upload className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Upload className="h-3.5 w-3.5" />
                    Upload Logo
                  </Button>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium text-muted-foreground">
                  Brand Colors
                </label>
                <div className="flex flex-wrap gap-3">
                  <div className="flex items-center gap-2">
                    <div
                      className="h-8 w-8 rounded-lg border border-border"
                      style={{ background: brand.primaryColor }}
                    />
                    <div>
                      <div className="text-xs font-medium">Primary</div>
                      <div className="text-[10px] text-muted-foreground">
                        {brand.primaryColor}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div
                      className="h-8 w-8 rounded-lg border border-border"
                      style={{ background: brand.secondaryColor }}
                    />
                    <div>
                      <div className="text-xs font-medium">Secondary</div>
                      <div className="text-[10px] text-muted-foreground">
                        {brand.secondaryColor}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div
                      className="h-8 w-8 rounded-lg border border-border"
                      style={{ background: brand.accentColor }}
                    />
                    <div>
                      <div className="text-xs font-medium">Accent</div>
                      <div className="text-[10px] text-muted-foreground">
                        {brand.accentColor}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">
                    Font
                  </label>
                  <Select defaultValue={brand.font}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Inter">Inter</SelectItem>
                      <SelectItem value="Roboto">Roboto</SelectItem>
                      <SelectItem value="Poppins">Poppins</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">
                    Industry
                  </label>
                  <Input
                    value={brand.industry}
                    onChange={(e) => setBrand({ ...brand, industry: e.target.value })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Voice and Messaging</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">
                  Target Audience
                </label>
                <Input
                  value={brand.targetAudience}
                  onChange={(e) => setBrand({ ...brand, targetAudience: e.target.value })}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">
                  Tone of Voice
                </label>
                <Input
                  value={brand.toneOfVoice}
                  onChange={(e) => setBrand({ ...brand, toneOfVoice: e.target.value })}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">
                  CTA Style
                </label>
                <Input
                  value={brand.ctaStyle}
                  onChange={(e) => setBrand({ ...brand, ctaStyle: e.target.value })}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">
                  Business Description
                </label>
                <Textarea
                  rows={4}
                  value={brand.businessDescription}
                  onChange={(e) => setBrand({ ...brand, businessDescription: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Sparkles className="h-4 w-4 text-primary" />
                AI Brand Context
                <AIBadge />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p className="text-muted-foreground">
                Your Brand Kit is automatically used when AI generates content.
                This ensures all generated content matches your brand voice,
                tone, and style.
              </p>
              <div className="space-y-2 rounded-lg border border-border p-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Brand</span>
                  <span className="font-medium">{brand.brandName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Industry</span>
                  <span>{brand.industry}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tone</span>
                  <span>{brand.toneOfVoice}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Font</span>
                  <span>{brand.font}</span>
                </div>
              </div>
              <Button variant="outline" size="sm" className="w-full gap-2">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                Test Brand Voice
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
