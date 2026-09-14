'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { Settings, Users, Shield, Bell, Bot, Mail, MessageCircle, Share2, CheckCircle2, Zap } from 'lucide-react';

const sections = [
  { id: 'general', label: 'General', icon: Settings },
  { id: 'workspace', label: 'Workspace', icon: Settings },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'roles', label: 'Roles', icon: Shield },
  { id: 'ai', label: 'AI', icon: Bot },
  { id: 'channels', label: 'Channels', icon: Share2 },
  { id: 'email', label: 'Email', icon: Mail },
  { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle },
  { id: 'social', label: 'Social', icon: Share2 },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'automation', label: 'Automation', icon: Zap },
  { id: 'approval', label: 'Approval Rules', icon: CheckCircle2 },
  { id: 'security', label: 'Security', icon: Shield },
];

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState('general');

  return (
    <div className="animate-fade-in">
      <PageHeader title="Settings" description="Configure your workspace, users, AI, channels, and security." />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="space-y-0.5">
            {sections.map((s) => {
              const Icon = s.icon;
              return (
                <button key={s.id} onClick={() => setActiveSection(s.id)} className={cn(
                  'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
                  activeSection === s.id ? 'bg-primary/10 text-primary font-medium' : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                )}>
                  <Icon className="h-4 w-4 shrink-0" />{s.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader><CardTitle className="text-base">{sections.find((s) => s.id === activeSection)?.label}</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {activeSection === 'general' && (
                <div className="space-y-4">
                  <div><label className="mb-1 block text-xs font-medium text-muted-foreground">Workspace Name</label><Input defaultValue="Acme Corp" /></div>
                  <div><label className="mb-1 block text-xs font-medium text-muted-foreground">Timezone</label><Input defaultValue="America/New_York (EST)" /></div>
                  <div><label className="mb-1 block text-xs font-medium text-muted-foreground">Default Language</label><Input defaultValue="English" /></div>
                  <Button size="sm">Save Changes</Button>
                </div>
              )}
              {activeSection === 'users' && (
                <div className="space-y-3">
                  {[
                    { name: 'John Doe', email: 'john@nexus.com', role: 'Admin' },
                    { name: 'Sarah Lee', email: 'sarah@nexus.com', role: 'Manager' },
                    { name: 'Mike Chen', email: 'mike@nexus.com', role: 'Agent' },
                  ].map((u) => (
                    <div key={u.email} className="flex items-center justify-between rounded-lg border border-border p-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold">{u.name.split(' ').map(n => n[0]).join('')}</div>
                        <div><div className="text-sm font-medium">{u.name}</div><div className="text-xs text-muted-foreground">{u.email}</div></div>
                      </div>
                      <Badge variant="secondary">{u.role}</Badge>
                    </div>
                  ))}
                  <Button size="sm" className="gap-2"><Users className="h-3.5 w-3.5" />Invite User</Button>
                </div>
              )}
              {activeSection === 'ai' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between rounded-lg border border-border p-3"><div><div className="text-sm font-medium">AI Content Generation</div><div className="text-xs text-muted-foreground">Enable AI-generated content</div></div><Switch defaultChecked /></div>
                  <div className="flex items-center justify-between rounded-lg border border-border p-3"><div><div className="text-sm font-medium">AI Lead Scoring</div><div className="text-xs text-muted-foreground">Automatically score new leads</div></div><Switch defaultChecked /></div>
                  <div className="flex items-center justify-between rounded-lg border border-border p-3"><div><div className="text-sm font-medium">AI Conversation Analysis</div><div className="text-xs text-muted-foreground">Analyze conversations automatically</div></div><Switch defaultChecked /></div>
                  <div className="flex items-center justify-between rounded-lg border border-border p-3"><div><div className="text-sm font-medium">AI Reply Suggestions</div><div className="text-xs text-muted-foreground">Suggest replies in inbox</div></div><Switch defaultChecked /></div>
                  <div><label className="mb-1 block text-xs font-medium text-muted-foreground">AI Model</label><Input defaultValue="GPT-4" /></div>
                </div>
              )}
              {activeSection === 'approval' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-lg border border-border p-3"><div><div className="text-sm font-medium">Require approval for emails</div><div className="text-xs text-muted-foreground">All AI-generated emails must be approved before sending</div></div><Switch defaultChecked /></div>
                  <div className="flex items-center justify-between rounded-lg border border-border p-3"><div><div className="text-sm font-medium">Require approval for social posts</div><div className="text-xs text-muted-foreground">All social media posts must be approved</div></div><Switch defaultChecked /></div>
                  <div className="flex items-center justify-between rounded-lg border border-border p-3"><div><div className="text-sm font-medium">Require approval for WhatsApp</div><div className="text-xs text-muted-foreground">All WhatsApp messages must be approved</div></div><Switch defaultChecked /></div>
                  <div className="flex items-center justify-between rounded-lg border border-border p-3"><div><div className="text-sm font-medium">Require approval for campaigns</div><div className="text-xs text-muted-foreground">Campaign launches require approval</div></div><Switch defaultChecked /></div>
                </div>
              )}
              {activeSection === 'notifications' && (
                <div className="space-y-3">
                  {['New hot lead', 'Lead replied', 'Email bounced', 'Campaign completed', 'Content needs approval', 'AI task completed'].map((n) => (
                    <div key={n} className="flex items-center justify-between rounded-lg border border-border p-3"><div className="text-sm">{n}</div><Switch defaultChecked /></div>
                  ))}
                </div>
              )}
              {activeSection === 'security' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-lg border border-border p-3"><div><div className="text-sm font-medium">Two-Factor Authentication</div><div className="text-xs text-muted-foreground">Require 2FA for all users</div></div><Switch /></div>
                  <div className="flex items-center justify-between rounded-lg border border-border p-3"><div><div className="text-sm font-medium">IP Whitelist</div><div className="text-xs text-muted-foreground">Restrict access to specific IPs</div></div><Switch /></div>
                  <div><label className="mb-1 block text-xs font-medium text-muted-foreground">Session Timeout</label><Input defaultValue="30 minutes" /></div>
                </div>
              )}
              {(activeSection === 'workspace' || activeSection === 'roles' || activeSection === 'channels' || activeSection === 'email' || activeSection === 'whatsapp' || activeSection === 'social' || activeSection === 'automation') && (
                <div className="space-y-4">
                  <div><label className="mb-1 block text-xs font-medium text-muted-foreground">Configuration</label><Input placeholder="Configure settings..." /></div>
                  <Button size="sm">Save Changes</Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
