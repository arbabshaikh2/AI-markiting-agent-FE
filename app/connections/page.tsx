'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ConnectionStatusBadge } from '@/components/shared/status-badges';
import { mockConnectedAccounts } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import {
  Mail, Facebook, Instagram, Linkedin, MessageCircle, Sparkles,
  CheckCircle2, XCircle, RefreshCw, Plug, AlertTriangle, Clock,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Mail, Facebook, Instagram, Linkedin, MessageCircle, Sparkles,
};

export default function ConnectionsPage() {
  const [accounts, setAccounts] = useState(mockConnectedAccounts);

  const toggleConnection = (id: string) => {
    setAccounts((prev) => prev.map((a) => a.id === id ? {
      ...a,
      status: a.status === 'Connected' ? 'Disconnected' : 'Connected',
      lastSync: a.status === 'Connected' ? undefined : new Date().toISOString(),
    } : a));
  };

  return (
    <div className="animate-fade-in">
      <PageHeader title="Connected Accounts" description="Manage your platform integrations — connect, disconnect, and monitor sync status.">
      </PageHeader>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {accounts.map((account) => {
          const Icon = iconMap[account.icon] || Plug;
          return (
            <Card key={account.id} className={cn(account.status === 'Disconnected' && 'border-destructive/30')}>
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-lg',
                      account.status === 'Connected' ? 'bg-primary/10 text-primary' : account.status === 'Disconnected' ? 'bg-destructive/10 text-destructive' : 'bg-amber-500/10 text-amber-400'
                    )}><Icon className="h-5 w-5" /></div>
                    <div>
                      <div className="text-sm font-semibold">{account.platform}</div>
                      <div className="text-xs text-muted-foreground">{account.accountName}</div>
                    </div>
                  </div>
                  <ConnectionStatusBadge status={account.status} />
                </div>

                {account.lastSync && (
                  <div className="mb-3 flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />Last sync: {new Date(account.lastSync).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </div>
                )}

                {/* Permissions */}
                <div className="mb-3">
                  <div className="text-xs font-medium text-muted-foreground mb-1.5">Permissions</div>
                  <div className="flex flex-wrap gap-1">
                    {account.permissions.length > 0 ? account.permissions.map((p) => (
                      <Badge key={p} variant="secondary" className="text-[10px]">{p}</Badge>
                    )) : <span className="text-xs text-muted-foreground">No permissions granted</span>}
                  </div>
                </div>

                {/* Supported Actions */}
                <div className="mb-3">
                  <div className="text-xs font-medium text-muted-foreground mb-1.5 flex items-center gap-1"><CheckCircle2 className="h-3 w-3 text-success" />Supported</div>
                  <div className="space-y-0.5">{account.supportedActions.map((a) => <div key={a} className="text-xs text-muted-foreground">· {a}</div>)}</div>
                </div>

                {/* Unsupported Actions */}
                {account.unsupportedActions.length > 0 && (
                  <div className="mb-4">
                    <div className="text-xs font-medium text-muted-foreground mb-1.5 flex items-center gap-1"><AlertTriangle className="h-3 w-3 text-amber-400" />Not Supported</div>
                    <div className="space-y-0.5">{account.unsupportedActions.map((a) => <div key={a} className="text-xs text-amber-400/70">· {a}</div>)}</div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-2 border-t border-border pt-3">
                  {account.status === 'Connected' ? (
                    <>
                      <Button size="sm" variant="outline" className="gap-1.5 text-xs" onClick={() => toggleConnection(account.id)}><XCircle className="h-3 w-3" />Disconnect</Button>
                      <Button size="sm" variant="ghost" className="gap-1.5 text-xs"><RefreshCw className="h-3 w-3" />Test</Button>
                    </>
                  ) : (
                    <Button size="sm" className="gap-1.5 text-xs" onClick={() => toggleConnection(account.id)}><Plug className="h-3 w-3" />Connect</Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Security Note */}
      <Card className="mt-4 border-primary/20">
        <CardContent className="flex items-center gap-3 p-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary"><Sparkles className="h-4 w-4" /></div>
          <div className="text-sm text-muted-foreground">Access tokens are stored securely and never exposed in the UI. All integrations use official OAuth flows where available.</div>
        </CardContent>
      </Card>
    </div>
  );
}
