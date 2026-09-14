'use client';

import { Search, Plus, Command, Bell, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Command as CommandPrimitive } from 'cmdk';
import Link from 'next/link';

const quickCreateItems = [
  { label: 'New Lead', href: '/leads/finder' },
  { label: 'New Contact', href: '/contacts' },
  { label: 'New Campaign', href: '/campaigns' },
  { label: 'Create Content', href: '/content' },
  { label: 'Create Task', href: '/tasks' },
  { label: 'Send Email', href: '/email' },
  { label: 'Create Automation', href: '/automations' },
];

const searchResults = [
  { type: 'Leads', items: [{ label: 'John Smith — ABC Hotels', href: '/leads' }] },
  { type: 'Campaigns', items: [{ label: 'US Hotel Buyers Outreach', href: '/campaigns' }] },
  { type: 'Conversations', items: [{ label: 'Sarah Johnson — Inbox', href: '/inbox' }] },
  { type: 'Content', items: [{ label: 'LinkedIn Post — Hotel Industry', href: '/content' }] },
  { type: 'Tasks', items: [{ label: 'Follow up with John', href: '/tasks' }] },
];

export function Topbar() {
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <>
      <header className="flex h-16 items-center justify-between border-b border-border bg-card/50 px-6 backdrop-blur-sm">
        {/* Search */}
        <button
          onClick={() => setSearchOpen(true)}
          className="group flex w-72 items-center gap-2 rounded-lg border border-border bg-secondary/50 px-3 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:bg-secondary"
        >
          <Search className="h-4 w-4" />
          <span>Search or ask AI…</span>
          <kbd className="ml-auto flex items-center gap-0.5 rounded border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground">
            <Command className="h-2.5 w-2.5" />K
          </kbd>
        </button>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="gap-2"
            onClick={() => setSearchOpen(true)}
          >
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            AI Command
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="icon" variant="ghost" className="relative">
                <Bell className="h-4 w-4" />
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel>Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="flex flex-col items-start gap-0.5">
                <span className="text-sm font-medium">New hot lead discovered</span>
                <span className="text-xs text-muted-foreground">Sarah Johnson scored 94/100</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex flex-col items-start gap-0.5">
                <span className="text-sm font-medium">Lead replied</span>
                <span className="text-xs text-muted-foreground">John Smith responded to email</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex flex-col items-start gap-0.5">
                <span className="text-sm font-medium">Content needs approval</span>
                <span className="text-xs text-muted-foreground">3 LinkedIn posts awaiting review</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="icon" variant="ghost" className="rounded-full">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary text-xs font-bold">
                  JD
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>John Doe</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuItem>API Keys</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Sign Out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="icon" variant="ghost">
                <Plus className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>Quick Create</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {quickCreateItems.map((item) => (
                <DropdownMenuItem key={item.label} asChild>
                  <Link href={item.href}>{item.label}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* Search Dialog */}
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="max-w-2xl p-0">
          <DialogHeader className="sr-only">
            <DialogTitle>Global Search</DialogTitle>
          </DialogHeader>
          <CommandPrimitive className="flex h-full w-full flex-col overflow-hidden rounded-lg">
            <div className="flex items-center border-b border-border px-4" cmdk-input-wrapper="">
              <Search className="mr-3 h-4 w-4 shrink-0 text-muted-foreground" />
              <CommandPrimitive.Input
                placeholder="Search leads, campaigns, conversations, or ask AI…"
                className="flex h-14 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </div>
            <CommandPrimitive.List className="max-h-[400px] overflow-y-auto scrollbar-thin p-2">
              <CommandPrimitive.Empty className="py-6 text-center text-sm text-muted-foreground">
                No results found.
              </CommandPrimitive.Empty>
              {searchResults.map((group) => (
                <CommandPrimitive.Group
                  key={group.type}
                  heading={group.type}
                  className="overflow-hidden p-1 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground"
                >
                  {group.items.map((item) => (
                    <CommandPrimitive.Item
                      key={item.label}
                      onSelect={() => {
                        setSearchOpen(false);
                        window.location.href = item.href;
                      }}
                      className="cursor-pointer rounded-md px-2 py-2 text-sm aria-selected:bg-secondary"
                    >
                      {item.label}
                    </CommandPrimitive.Item>
                  ))}
                </CommandPrimitive.Group>
              ))}
              <CommandPrimitive.Group
                heading="AI Commands"
                className="overflow-hidden p-1 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground"
              >
                <CommandPrimitive.Item className="cursor-pointer rounded-md px-2 py-2 text-sm aria-selected:bg-secondary">
                  <Sparkles className="mr-2 inline h-3.5 w-3.5 text-primary" />
                  Create a campaign for US hotel buyers
                </CommandPrimitive.Item>
                <CommandPrimitive.Item className="cursor-pointer rounded-md px-2 py-2 text-sm aria-selected:bg-secondary">
                  <Sparkles className="mr-2 inline h-3.5 w-3.5 text-primary" />
                  Show hot leads
                </CommandPrimitive.Item>
                <CommandPrimitive.Item className="cursor-pointer rounded-md px-2 py-2 text-sm aria-selected:bg-secondary">
                  <Sparkles className="mr-2 inline h-3.5 w-3.5 text-primary" />
                  Generate 5 LinkedIn posts
                </CommandPrimitive.Item>
                <CommandPrimitive.Item className="cursor-pointer rounded-md px-2 py-2 text-sm aria-selected:bg-secondary">
                  <Sparkles className="mr-2 inline h-3.5 w-3.5 text-primary" />
                  Show unanswered messages
                </CommandPrimitive.Item>
              </CommandPrimitive.Group>
            </CommandPrimitive.List>
          </CommandPrimitive>
        </DialogContent>
      </Dialog>
    </>
  );
}
