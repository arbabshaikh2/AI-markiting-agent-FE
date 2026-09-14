'use client';

import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DemoBadge } from '@/components/shared/demo-badge';
import { cn } from '@/lib/utils';
import {
  CheckCircle2, AlertCircle, XCircle, Circle, LayoutDashboard,
  Sparkles, Bot, FileText, Image, CalendarDays, Users, Building2,
  KanbanSquare, Megaphone, Mail, Share2, MessageCircle, Inbox,
  Zap, CheckSquare, BarChart3, FileBarChart, Palette, Plug,
  Settings, ShieldCheck, ScrollText,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type StatusLevel = 'complete' | 'partial' | 'missing' | 'not_connected';

interface FeatureStatus {
  name: string;
  icon: LucideIcon;
  frontendUI: 'Complete' | 'Partial' | 'Missing';
  mockData: 'Complete' | 'Partial' | 'Missing';
  backendAPI: 'Connected' | 'Mock' | 'Missing';
  externalIntegration: 'Connected' | 'Not Connected' | 'Not Supported';
  status: StatusLevel;
}

const statusConfig: Record<StatusLevel, { icon: typeof CheckCircle2; label: string; color: string; dot: string }> = {
  complete: { icon: CheckCircle2, label: 'Complete', color: 'text-success', dot: 'bg-success' },
  partial: { icon: AlertCircle, label: 'Partial / Mock', color: 'text-amber-400', dot: 'bg-amber-400' },
  missing: { icon: XCircle, label: 'Missing', color: 'text-destructive', dot: 'bg-destructive' },
  not_connected: { icon: Circle, label: 'Not Connected', color: 'text-muted-foreground', dot: 'bg-muted-foreground' },
};

const features: FeatureStatus[] = [
  { name: 'Dashboard', icon: LayoutDashboard, frontendUI: 'Complete', mockData: 'Complete', backendAPI: 'Mock', externalIntegration: 'Not Supported', status: 'complete' },
  { name: 'AI Command Center', icon: Sparkles, frontendUI: 'Complete', mockData: 'Complete', backendAPI: 'Mock', externalIntegration: 'Not Supported', status: 'partial' },
  { name: 'AI Agents', icon: Bot, frontendUI: 'Complete', mockData: 'Complete', backendAPI: 'Mock', externalIntegration: 'Not Supported', status: 'partial' },
  { name: 'Content Studio', icon: FileText, frontendUI: 'Complete', mockData: 'Complete', backendAPI: 'Mock', externalIntegration: 'Not Supported', status: 'partial' },
  { name: 'Creative Studio', icon: Image, frontendUI: 'Complete', mockData: 'Partial', backendAPI: 'Mock', externalIntegration: 'Not Connected', status: 'partial' },
  { name: 'Content Calendar', icon: CalendarDays, frontendUI: 'Complete', mockData: 'Complete', backendAPI: 'Mock', externalIntegration: 'Not Connected', status: 'partial' },
  { name: 'Lead Finder', icon: Users, frontendUI: 'Complete', mockData: 'Complete', backendAPI: 'Mock', externalIntegration: 'Not Connected', status: 'partial' },
  { name: 'CRM (Leads)', icon: Users, frontendUI: 'Complete', mockData: 'Complete', backendAPI: 'Mock', externalIntegration: 'Not Supported', status: 'partial' },
  { name: 'Companies', icon: Building2, frontendUI: 'Complete', mockData: 'Complete', backendAPI: 'Mock', externalIntegration: 'Not Supported', status: 'partial' },
  { name: 'Contacts', icon: Building2, frontendUI: 'Complete', mockData: 'Complete', backendAPI: 'Mock', externalIntegration: 'Not Supported', status: 'partial' },
  { name: 'Sales Pipeline', icon: KanbanSquare, frontendUI: 'Complete', mockData: 'Complete', backendAPI: 'Mock', externalIntegration: 'Not Supported', status: 'partial' },
  { name: 'Campaigns', icon: Megaphone, frontendUI: 'Complete', mockData: 'Complete', backendAPI: 'Mock', externalIntegration: 'Not Connected', status: 'partial' },
  { name: 'Email Center', icon: Mail, frontendUI: 'Complete', mockData: 'Complete', backendAPI: 'Mock', externalIntegration: 'Connected', status: 'partial' },
  { name: 'Facebook', icon: Share2, frontendUI: 'Complete', mockData: 'Partial', backendAPI: 'Mock', externalIntegration: 'Connected', status: 'partial' },
  { name: 'Instagram', icon: Share2, frontendUI: 'Complete', mockData: 'Partial', backendAPI: 'Mock', externalIntegration: 'Connected', status: 'partial' },
  { name: 'LinkedIn', icon: Share2, frontendUI: 'Complete', mockData: 'Partial', backendAPI: 'Mock', externalIntegration: 'Connected', status: 'partial' },
  { name: 'WhatsApp', icon: MessageCircle, frontendUI: 'Complete', mockData: 'Partial', backendAPI: 'Mock', externalIntegration: 'Not Connected', status: 'not_connected' },
  { name: 'Unified Inbox', icon: Inbox, frontendUI: 'Complete', mockData: 'Complete', backendAPI: 'Mock', externalIntegration: 'Connected', status: 'partial' },
  { name: 'Automations', icon: Zap, frontendUI: 'Complete', mockData: 'Complete', backendAPI: 'Mock', externalIntegration: 'Not Supported', status: 'partial' },
  { name: 'Tasks', icon: CheckSquare, frontendUI: 'Complete', mockData: 'Complete', backendAPI: 'Mock', externalIntegration: 'Not Supported', status: 'partial' },
  { name: 'Analytics', icon: BarChart3, frontendUI: 'Complete', mockData: 'Complete', backendAPI: 'Mock', externalIntegration: 'Not Supported', status: 'partial' },
  { name: 'Reports', icon: FileBarChart, frontendUI: 'Complete', mockData: 'Partial', backendAPI: 'Mock', externalIntegration: 'Not Supported', status: 'partial' },
  { name: 'Brand Kit', icon: Palette, frontendUI: 'Complete', mockData: 'Complete', backendAPI: 'Mock', externalIntegration: 'Not Supported', status: 'partial' },
  { name: 'Connected Accounts', icon: Plug, frontendUI: 'Complete', mockData: 'Complete', backendAPI: 'Mock', externalIntegration: 'Connected', status: 'partial' },
  { name: 'Settings', icon: Settings, frontendUI: 'Complete', mockData: 'Partial', backendAPI: 'Mock', externalIntegration: 'Not Supported', status: 'partial' },
  { name: 'Approval Center', icon: ShieldCheck, frontendUI: 'Complete', mockData: 'Complete', backendAPI: 'Mock', externalIntegration: 'Not Supported', status: 'partial' },
  { name: 'Audit Logs', icon: ScrollText, frontendUI: 'Complete', mockData: 'Complete', backendAPI: 'Mock', externalIntegration: 'Not Supported', status: 'partial' },
];

const summary = {
  complete: features.filter((f) => f.status === 'complete').length,
  partial: features.filter((f) => f.status === 'partial').length,
  missing: features.filter((f) => f.status === 'missing').length,
  not_connected: features.filter((f) => f.status === 'not_connected').length,
};

export default function StatusPage() {
  return (
    <div className="animate-fade-in">
      <PageHeader title="Product Implementation Status" description="Track what is implemented, what is mocked, and what is still missing.">
        <DemoBadge />
      </PageHeader>

      {/* Summary Cards */}
      <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        {(Object.keys(summary) as StatusLevel[]).map((key) => {
          const config = statusConfig[key];
          const Icon = config.icon;
          return (
            <Card key={key}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-muted-foreground">{config.label}</div>
                    <div className="mt-1 text-2xl font-bold">{summary[key]}</div>
                  </div>
                  <div className={cn('flex h-10 w-10 items-center justify-center rounded-lg', config.color, 'bg-current/10')}>
                    <Icon className={cn('h-5 w-5', config.color)} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mb-4 flex flex-wrap items-center gap-4 text-xs">
        <span className="text-muted-foreground">Legend:</span>
        {(Object.keys(statusConfig) as StatusLevel[]).map((key) => (
          <div key={key} className="flex items-center gap-1.5">
            <div className={cn('h-2.5 w-2.5 rounded-full', statusConfig[key].dot)} />
            <span>{statusConfig[key].label}</span>
          </div>
        ))}
      </div>

      {/* Feature Matrix */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Feature Matrix</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="p-3 text-left font-medium">Feature</th>
                  <th className="p-3 text-center font-medium">Frontend UI</th>
                  <th className="p-3 text-center font-medium">Mock Data</th>
                  <th className="p-3 text-center font-medium">Backend API</th>
                  <th className="p-3 text-center font-medium">External Integration</th>
                  <th className="p-3 text-center font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {features.map((feature) => {
                  const Icon = feature.icon;
                  const config = statusConfig[feature.status];
                  const StatusIcon = config.icon;
                  return (
                    <tr key={feature.name} className="border-b border-border/50 transition-colors hover:bg-secondary/30">
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{feature.name}</span>
                        </div>
                      </td>
                      <td className="p-3 text-center text-xs">
                        <Badge
                          variant="outline"
                          className={cn(
                            'text-[10px]',
                            feature.frontendUI === 'Complete' && 'text-success border-success/30',
                            feature.frontendUI === 'Partial' && 'text-amber-400 border-amber-500/30',
                            feature.frontendUI === 'Missing' && 'text-destructive border-destructive/30'
                          )}
                        >
                          {feature.frontendUI}
                        </Badge>
                      </td>
                      <td className="p-3 text-center text-xs">
                        <Badge
                          variant="outline"
                          className={cn(
                            'text-[10px]',
                            feature.mockData === 'Complete' && 'text-success border-success/30',
                            feature.mockData === 'Partial' && 'text-amber-400 border-amber-500/30',
                            feature.mockData === 'Missing' && 'text-destructive border-destructive/30'
                          )}
                        >
                          {feature.mockData}
                        </Badge>
                      </td>
                      <td className="p-3 text-center text-xs">
                        <Badge
                          variant="outline"
                          className={cn(
                            'text-[10px]',
                            feature.backendAPI === 'Connected' && 'text-success border-success/30',
                            feature.backendAPI === 'Mock' && 'text-amber-400 border-amber-500/30',
                            feature.backendAPI === 'Missing' && 'text-destructive border-destructive/30'
                          )}
                        >
                          {feature.backendAPI}
                        </Badge>
                      </td>
                      <td className="p-3 text-center text-xs">
                        <Badge
                          variant="outline"
                          className={cn(
                            'text-[10px]',
                            feature.externalIntegration === 'Connected' && 'text-success border-success/30',
                            feature.externalIntegration === 'Not Connected' && 'text-amber-400 border-amber-500/30',
                            feature.externalIntegration === 'Not Supported' && 'text-muted-foreground border-border'
                          )}
                        >
                          {feature.externalIntegration}
                        </Badge>
                      </td>
                      <td className="p-3 text-center">
                        <div className={cn('flex items-center justify-center gap-1 text-xs', config.color)}>
                          <StatusIcon className="h-3.5 w-3.5" />
                          {config.label}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Notes */}
      <Card className="mt-4 border-primary/20">
        <CardHeader>
          <CardTitle className="text-base">Implementation Notes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <div className="flex items-start gap-2">
            <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-success" />
            <p><strong className="text-foreground">Frontend Complete:</strong> All 27 modules have full UI with realistic interactions, loading states, empty states, and error handling.</p>
          </div>
          <div className="flex items-start gap-2">
            <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-amber-400" />
            <p><strong className="text-foreground">Mock Data:</strong> All data is mock/demo data stored in the frontend. No real backend API calls are made. Services are structured for easy replacement with real APIs.</p>
          </div>
          <div className="flex items-start gap-2">
            <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-amber-400" />
            <p><strong className="text-foreground">Backend API:</strong> All backend operations are simulated. The service layer is designed so real API endpoints can replace mock implementations without UI changes.</p>
          </div>
          <div className="flex items-start gap-2">
            <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-destructive" />
            <p><strong className="text-foreground">External Integrations:</strong> Platform connections (Facebook, Instagram, LinkedIn, WhatsApp) show connection status and supported/unsupported actions. No fake API calls or scraping is implemented. The UI is integration-ready.</p>
          </div>
          <div className="flex items-start gap-2">
            <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-muted-foreground" />
            <p><strong className="text-foreground">Demo Mode:</strong> A Demo Mode indicator is shown across the app. All operations work in Demo Mode with simulated responses.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
