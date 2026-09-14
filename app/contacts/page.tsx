'use client';

import { useState, useMemo } from 'react';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { mockContacts, mockCompanies } from '@/lib/mock-data';
import { Search, Plus, Mail, Phone, Linkedin, Facebook, Instagram } from 'lucide-react';

export default function ContactsPage() {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return mockContacts.filter((c) =>
      !search || c.name.toLowerCase().includes(search.toLowerCase()) || (c.companyName || '').toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className="animate-fade-in">
      <PageHeader title="Contacts" description="People you have relationships with — leads, customers, and partners.">
        <Button size="sm" className="gap-2"><Plus className="h-3.5 w-3.5" />Add Contact</Button>
      </PageHeader>

      <div className="mb-4 relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search contacts..." className="pl-9" />
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="p-3 text-left font-medium">Name</th>
                  <th className="p-3 text-left font-medium">Company</th>
                  <th className="p-3 text-left font-medium">Job Title</th>
                  <th className="p-3 text-left font-medium">Email</th>
                  <th className="p-3 text-left font-medium">Phone</th>
                  <th className="p-3 text-left font-medium">Social</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((contact) => (
                  <tr key={contact.id} className="border-b border-border/50 transition-colors hover:bg-secondary/30">
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8"><AvatarFallback className="text-xs bg-primary/10 text-primary">{contact.name.split(' ').map(n => n[0]).join('')}</AvatarFallback></Avatar>
                        <span className="font-medium">{contact.name}</span>
                      </div>
                    </td>
                    <td className="p-3 text-muted-foreground">{contact.companyName}</td>
                    <td className="p-3 text-muted-foreground">{contact.jobTitle}</td>
                    <td className="p-3">
                      {contact.email ? <span className="flex items-center gap-1 text-xs"><Mail className="h-3 w-3 text-muted-foreground" />{contact.email}</span> : <span className="text-muted-foreground/50 text-xs">N/A</span>}
                    </td>
                    <td className="p-3">
                      {contact.phone ? <span className="flex items-center gap-1 text-xs"><Phone className="h-3 w-3 text-muted-foreground" />{contact.phone}</span> : <span className="text-muted-foreground/50 text-xs">N/A</span>}
                    </td>
                    <td className="p-3">
                      <div className="flex items-center gap-1.5">
                        {contact.linkedinUrl && <Linkedin className="h-3.5 w-3.5 text-muted-foreground" />}
                        {contact.facebookUrl && <Facebook className="h-3.5 w-3.5 text-muted-foreground" />}
                        {contact.instagramUrl && <Instagram className="h-3.5 w-3.5 text-muted-foreground" />}
                        {!contact.linkedinUrl && !contact.facebookUrl && !contact.instagramUrl && <span className="text-xs text-muted-foreground/50">None</span>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
