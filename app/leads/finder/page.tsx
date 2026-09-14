'use client';

import { useState, useMemo } from 'react';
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
import {
  Search, Filter, Download, Plus, UserPlus, Megaphone, Eye,
  Mail, Phone, Globe, Facebook, Instagram, Linkedin, Users, Loader2,
} from 'lucide-react';
import Link from 'next/link';

const channelIcons: Record<string, typeof Mail> = {
  Email: Mail,
  Facebook,
  Instagram,
  LinkedIn: Linkedin,
};

export default function LeadFinderPage() {
  const [searching, setSearching] = useState(false);
  const [searched, setSearched] = useState(false);
  const [selectedLeads, setSelectedLeads] = useState<string[]>([]);
  const [filters, setFilters] = useState({
    industry: 'Hospitality',
    country: 'USA',
    jobTitle: 'Procurement Manager',
    keywords: 'Hotel Hospitality Towels Linen',
  });

  const results = useMemo(() => mockLeads.slice(0, 25), []);

  const handleSearch = () => {
    setSearching(true);
    setSearched(false);
    setTimeout(() => {
      setSearching(false);
      setSearched(true);
    }, 2000);
  };

  const toggleLead = (id: string) => {
    setSelectedLeads((prev) =>
      prev.includes(id) ? prev.filter((l) => l !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (selectedLeads.length === results.length) {
      setSelectedLeads([]);
    } else {
      setSelectedLeads(results.map((l) => l.id));
    }
  };

  return (
    <div className="animate-fade-in">
      <PageHeader title="Find Prospects" description="Search for qualified leads using industry, location, role, and keyword filters.">
        <Button variant="outline" size="sm" className="gap-2">
          <Download className="h-3.5 w-3.5" />
          Export
        </Button>
      </PageHeader>

      {/* Filter Panel */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Industry</label>
              <Select value={filters.industry} onValueChange={(v) => setFilters({ ...filters, industry: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Hospitality">Hospitality</SelectItem>
                  <SelectItem value="Healthcare">Healthcare</SelectItem>
                  <SelectItem value="Real Estate">Real Estate</SelectItem>
                  <SelectItem value="Retail">Retail</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Country</label>
              <Select value={filters.country} onValueChange={(v) => setFilters({ ...filters, country: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="USA">USA</SelectItem>
                  <SelectItem value="Canada">Canada</SelectItem>
                  <SelectItem value="UK">UK</SelectItem>
                  <SelectItem value="Australia">Australia</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Job Title</label>
              <Select value={filters.jobTitle} onValueChange={(v) => setFilters({ ...filters, jobTitle: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Procurement Manager">Procurement Manager</SelectItem>
                  <SelectItem value="Purchasing Manager">Purchasing Manager</SelectItem>
                  <SelectItem value="Operations Manager">Operations Manager</SelectItem>
                  <SelectItem value="General Manager">General Manager</SelectItem>
                  <SelectItem value="VP Operations">VP Operations</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Keywords</label>
              <Input
                value={filters.keywords}
                onChange={(e) => setFilters({ ...filters, keywords: e.target.value })}
                placeholder="Hotel, Hospitality, Towels..."
              />
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Filter className="h-3.5 w-3.5" />
              <span>Data sources: Public business records, company websites, LinkedIn (public profiles)</span>
            </div>
            <Button onClick={handleSearch} disabled={searching} className="gap-2">
              {searching ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
              {searching ? 'Searching...' : 'Find Leads'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Searching state */}
      {searching && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
            <div className="text-sm font-medium">AI is researching prospects...</div>
            <div className="mt-1 text-xs text-muted-foreground">Scanning public business records and company databases</div>
          </CardContent>
        </Card>
      )}

      {/* Results */}
      {!searching && searched && (
        <Card>
          <CardContent className="p-0">
            {/* Bulk actions bar */}
            <div className="flex items-center justify-between border-b border-border p-4">
              <div className="flex items-center gap-3">
                <Checkbox checked={selectedLeads.length === results.length} onCheckedChange={toggleAll} />
                <span className="text-sm text-muted-foreground">
                  {selectedLeads.length > 0 ? `${selectedLeads.length} selected` : `${results.length} leads found`}
                </span>
              </div>
              {selectedLeads.length > 0 && (
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="gap-1.5"><UserPlus className="h-3.5 w-3.5" />Add to CRM</Button>
                  <Button size="sm" variant="outline" className="gap-1.5"><Megaphone className="h-3.5 w-3.5" />Add to Campaign</Button>
                  <Button size="sm" variant="outline" className="gap-1.5"><Download className="h-3.5 w-3.5" />Export</Button>
                </div>
              )}
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-xs text-muted-foreground">
                    <th className="p-3 text-left font-medium"><Checkbox checked={selectedLeads.length === results.length && results.length > 0} onCheckedChange={toggleAll} /></th>
                    <th className="p-3 text-left font-medium">Company</th>
                    <th className="p-3 text-left font-medium">Contact</th>
                    <th className="p-3 text-left font-medium">Job Title</th>
                    <th className="p-3 text-left font-medium">Email</th>
                    <th className="p-3 text-left font-medium">Phone</th>
                    <th className="p-3 text-left font-medium">Country</th>
                    <th className="p-3 text-left font-medium">Score</th>
                    <th className="p-3 text-left font-medium">Status</th>
                    <th className="p-3 text-left font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((lead) => (
                    <tr key={lead.id} className="border-b border-border/50 transition-colors hover:bg-secondary/30">
                      <td className="p-3"><Checkbox checked={selectedLeads.includes(lead.id)} onCheckedChange={() => toggleLead(lead.id)} /></td>
                      <td className="p-3">
                        <div className="font-medium">{lead.companyName}</div>
                        <div className="text-xs text-muted-foreground">{lead.industry}</div>
                      </td>
                      <td className="p-3 font-medium">{lead.contactName}</td>
                      <td className="p-3 text-muted-foreground">{lead.jobTitle}</td>
                      <td className="p-3">
                        {lead.email ? (
                          <span className="flex items-center gap-1 text-xs">
                            <Mail className="h-3 w-3 text-muted-foreground" />{lead.email}
                          </span>
                        ) : <span className="text-xs text-muted-foreground/50">N/A</span>}
                      </td>
                      <td className="p-3">
                        {lead.phone ? (
                          <span className="flex items-center gap-1 text-xs">
                            <Phone className="h-3 w-3 text-muted-foreground" />{lead.phone}
                          </span>
                        ) : <span className="text-xs text-muted-foreground/50">N/A</span>}
                      </td>
                      <td className="p-3 text-xs">{lead.country}</td>
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <div className={cn(
                            'flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold',
                            lead.score.total >= 85 ? 'bg-red-500/15 text-red-400' : lead.score.total >= 70 ? 'bg-amber-500/15 text-amber-400' : 'bg-blue-500/15 text-blue-400'
                          )}>
                            {lead.score.total}
                          </div>
                          <AIBadge />
                        </div>
                      </td>
                      <td className="p-3"><TemperatureBadge temperature={lead.temperature} /></td>
                      <td className="p-3">
                        <div className="flex items-center gap-1">
                          <Link href={`/leads/${lead.id}`}>
                            <Button size="icon" variant="ghost" className="h-7 w-7"><Eye className="h-3.5 w-3.5" /></Button>
                          </Link>
                          <Button size="icon" variant="ghost" className="h-7 w-7"><UserPlus className="h-3.5 w-3.5" /></Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Empty state before search */}
      {!searching && !searched && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
              <Users className="h-8 w-8" />
            </div>
            <div className="text-lg font-semibold">Start by finding prospects</div>
            <div className="mt-1 text-sm text-muted-foreground">Set your filters above and click "Find Leads" to discover qualified prospects.</div>
            <Button onClick={handleSearch} className="mt-4 gap-2">
              <Search className="h-4 w-4" />
              Find Leads
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
