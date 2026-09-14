'use client';

import { useState, useMemo } from 'react';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { mockCompanies, mockContacts, mockLeads } from '@/lib/mock-data';
import { Building2, Search, Globe, MapPin, Users, Plus, TrendingUp } from 'lucide-react';

export default function CompaniesPage() {
  const [search, setSearch] = useState('');
  const [industryFilter, setIndustryFilter] = useState('all');

  const filtered = useMemo(() => {
    return mockCompanies.filter((c) => {
      const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase());
      const matchIndustry = industryFilter === 'all' || c.industry === industryFilter;
      return matchSearch && matchIndustry;
    });
  }, [search, industryFilter]);

  return (
    <div className="animate-fade-in">
      <PageHeader title="Companies" description="Organizations in your CRM — track industry, size, and revenue.">
        <Button size="sm" className="gap-2"><Plus className="h-3.5 w-3.5" />Add Company</Button>
      </PageHeader>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search companies..." className="pl-9" />
        </div>
        <Select value={industryFilter} onValueChange={setIndustryFilter}>
          <SelectTrigger className="w-[160px]"><SelectValue placeholder="Industry" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Industries</SelectItem>
            <SelectItem value="Hospitality">Hospitality</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((company) => {
          const contacts = mockContacts.filter((c) => c.companyId === company.id).length;
          const leads = mockLeads.filter((l) => l.companyName === company.name).length;
          return (
            <Card key={company.id} className="transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{company.name}</CardTitle>
                      <div className="text-xs text-muted-foreground">{company.industry}</div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground line-clamp-2">{company.description}</p>
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center gap-2 text-muted-foreground"><Globe className="h-3.5 w-3.5" />{company.website}</div>
                  <div className="flex items-center gap-2 text-muted-foreground"><MapPin className="h-3.5 w-3.5" />{company.city}, {company.country}</div>
                  <div className="flex items-center gap-2 text-muted-foreground"><Users className="h-3.5 w-3.5" />{company.employees} employees</div>
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <Badge variant="secondary" className="text-[10px]">{company.size}</Badge>
                  <Badge variant="outline" className="text-[10px]">{company.revenue}</Badge>
                  <div className="ml-auto flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{contacts} contacts</span>
                    <span className="flex items-center gap-0.5"><TrendingUp className="h-3 w-3" />{leads} leads</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
