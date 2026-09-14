'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { TemperatureBadge } from '@/components/shared/status-badges';
import { AIBadge } from '@/components/shared/ai-badge';
import { mockLeads } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { Search, Download, UserPlus, Eye, Filter, ArrowUpDown } from 'lucide-react';

export default function LeadsPage() {
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState('all');
  const [tempFilter, setTempFilter] = useState('all');
  const [selectedLeads, setSelectedLeads] = useState<string[]>([]);

  const filtered = useMemo(() => {
    return mockLeads.filter((lead) => {
      const matchSearch = !search || lead.contactName.toLowerCase().includes(search.toLowerCase()) || lead.companyName.toLowerCase().includes(search.toLowerCase());
      const matchStage = stageFilter === 'all' || lead.stage === stageFilter;
      const matchTemp = tempFilter === 'all' || lead.temperature === tempFilter;
      return matchSearch && matchStage && matchTemp;
    });
  }, [search, stageFilter, tempFilter]);

  const toggleLead = (id: string) => setSelectedLeads((prev) => prev.includes(id) ? prev.filter((l) => l !== id) : [...prev, id]);
  const toggleAll = () => setSelectedLeads(selectedLeads.length === filtered.length ? [] : filtered.map((l) => l.id));

  return (
    <div className="animate-fade-in">
      <PageHeader title="Leads" description="All your prospects in one place — search, filter, and manage your pipeline.">
        <Button variant="outline" size="sm" className="gap-2"><Download className="h-3.5 w-3.5" />Export</Button>
        <Button size="sm" className="gap-2"><UserPlus className="h-3.5 w-3.5" />Add Lead</Button>
      </PageHeader>

      <Card>
        <CardContent className="p-0">
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search leads..." className="pl-9" />
            </div>
            <Select value={stageFilter} onValueChange={setStageFilter}>
              <SelectTrigger className="w-[140px]"><SelectValue placeholder="Stage" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Stages</SelectItem>
                <SelectItem value="New">New</SelectItem>
                <SelectItem value="Contacted">Contacted</SelectItem>
                <SelectItem value="Replied">Replied</SelectItem>
                <SelectItem value="Interested">Interested</SelectItem>
                <SelectItem value="Qualified">Qualified</SelectItem>
                <SelectItem value="Meeting">Meeting</SelectItem>
                <SelectItem value="Proposal">Proposal</SelectItem>
                <SelectItem value="Won">Won</SelectItem>
                <SelectItem value="Lost">Lost</SelectItem>
              </SelectContent>
            </Select>
            <Select value={tempFilter} onValueChange={setTempFilter}>
              <SelectTrigger className="w-[140px]"><SelectValue placeholder="Temperature" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="Hot">Hot</SelectItem>
                <SelectItem value="Warm">Warm</SelectItem>
                <SelectItem value="Cold">Cold</SelectItem>
                <SelectItem value="Unqualified">Unqualified</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Bulk actions */}
          {selectedLeads.length > 0 && (
            <div className="flex items-center justify-between border-b border-border bg-primary/5 p-3">
              <span className="text-sm">{selectedLeads.length} selected</span>
              <div className="flex gap-2">
                <Button size="sm" variant="outline">Add to Campaign</Button>
                <Button size="sm" variant="outline">Export Selected</Button>
                <Button size="sm" variant="destructive">Delete</Button>
              </div>
            </div>
          )}

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="p-3"><Checkbox checked={selectedLeads.length === filtered.length && filtered.length > 0} onCheckedChange={toggleAll} /></th>
                  <th className="p-3 text-left font-medium"><button className="flex items-center gap-1 hover:text-foreground">Name <ArrowUpDown className="h-3 w-3" /></button></th>
                  <th className="p-3 text-left font-medium">Company</th>
                  <th className="p-3 text-left font-medium">Stage</th>
                  <th className="p-3 text-left font-medium">Temperature</th>
                  <th className="p-3 text-left font-medium">Score</th>
                  <th className="p-3 text-left font-medium">Owner</th>
                  <th className="p-3 text-left font-medium">Last Activity</th>
                  <th className="p-3 text-left font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((lead) => (
                  <tr key={lead.id} className="border-b border-border/50 transition-colors hover:bg-secondary/30">
                    <td className="p-3"><Checkbox checked={selectedLeads.includes(lead.id)} onCheckedChange={() => toggleLead(lead.id)} /></td>
                    <td className="p-3 font-medium">{lead.contactName}</td>
                    <td className="p-3 text-muted-foreground">{lead.companyName}</td>
                    <td className="p-3"><Badge variant="outline" className="text-xs">{lead.stage}</Badge></td>
                    <td className="p-3"><TemperatureBadge temperature={lead.temperature} /></td>
                    <td className="p-3">
                      <div className="flex items-center gap-1.5">
                        <div className={cn('flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold',
                          lead.score.total >= 85 ? 'bg-red-500/15 text-red-400' : lead.score.total >= 70 ? 'bg-amber-500/15 text-amber-400' : 'bg-blue-500/15 text-blue-400'
                        )}>{lead.score.total}</div>
                      </div>
                    </td>
                    <td className="p-3 text-xs text-muted-foreground">{lead.ownerName}</td>
                    <td className="p-3 text-xs text-muted-foreground">{new Date(lead.lastActivityAt).toLocaleDateString()}</td>
                    <td className="p-3">
                      <Link href={`/leads/${lead.id}`}>
                        <Button size="icon" variant="ghost" className="h-7 w-7"><Eye className="h-3.5 w-3.5" /></Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="text-sm text-muted-foreground">No leads found matching your filters.</div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
