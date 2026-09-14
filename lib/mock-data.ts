import type {
  Company,
  Contact,
  Lead,
  Campaign,
  ContentItem,
  Conversation,
  Message,
  Deal,
  Task,
  AIAgent,
  Automation,
  AutomationJob,
  ConnectedAccount,
  AppNotification,
  ApprovalItem,
  AuditLogEntry,
  AnalyticsInsight,
  BrandKit,
} from '@/lib/types';

// ─── Companies ───────────────────────────────────────────────────

export const mockCompanies: Company[] = [
  { id: 'c1', name: 'ABC Hotels Group', website: 'abchotels.com', industry: 'Hospitality', country: 'USA', city: 'Miami, FL', size: '500-1000', revenue: '$50M-$100M', linkedinUrl: 'linkedin.com/company/abc-hotels', facebookUrl: 'facebook.com/abchotels', instagramUrl: 'instagram.com/abchotels', description: 'Boutique hotel chain with 15 properties across the US.', employees: 750, founded: 2008 },
  { id: 'c2', name: 'Grand Resort Co', website: 'grandresort.com', industry: 'Hospitality', country: 'USA', city: 'Los Angeles, CA', size: '1000-5000', revenue: '$100M-$500M', linkedinUrl: 'linkedin.com/company/grand-resort', description: 'Luxury resort operator with 30+ properties.', employees: 2500, founded: 1995 },
  { id: 'c3', name: 'Coastal Inns', website: 'coastalinns.com', industry: 'Hospitality', country: 'USA', city: 'Boston, MA', size: '200-500', revenue: '$20M-$50M', linkedinUrl: 'linkedin.com/company/coastal-inns', description: 'Mid-scale inn chain along the East Coast.', employees: 350, founded: 2012 },
  { id: 'c4', name: 'Skyline Hotels', website: 'skylinehotels.com', industry: 'Hospitality', country: 'USA', city: 'Chicago, IL', size: '500-1000', revenue: '$50M-$100M', linkedinUrl: 'linkedin.com/company/skyline-hotels', description: 'Urban hotel brand in major US cities.', employees: 800, founded: 2005 },
  { id: 'c5', name: 'Pacific Resorts', website: 'pacificresorts.com', industry: 'Hospitality', country: 'USA', city: 'San Diego, CA', size: '1000-5000', revenue: '$100M-$500M', linkedinUrl: 'linkedin.com/company/pacific-resorts', description: 'Beachfront resort chain.', employees: 1800, founded: 1998 },
  { id: 'c6', name: 'Metro Suites', website: 'metrosuites.com', industry: 'Hospitality', country: 'USA', city: 'New York, NY', size: '200-500', revenue: '$20M-$50M', linkedinUrl: 'linkedin.com/company/metro-suites', description: 'Extended-stay hotel brand.', employees: 280, founded: 2015 },
  { id: 'c7', name: 'Heritage Inns', website: 'heritageinns.com', industry: 'Hospitality', country: 'USA', city: 'Austin, TX', size: '50-200', revenue: '$5M-$20M', linkedinUrl: 'linkedin.com/company/heritage-inns', description: 'Historic inn collection.', employees: 120, founded: 2010 },
  { id: 'c8', name: 'Sunrise Hospitality', website: 'sunrisehospitality.com', industry: 'Hospitality', country: 'USA', city: 'Phoenix, AZ', size: '500-1000', revenue: '$50M-$100M', linkedinUrl: 'linkedin.com/company/sunrise-hospitality', description: 'Desert resort operator.', employees: 600, founded: 2003 },
  { id: 'c9', name: 'BlueOcean Hotels', website: 'blueoceanhotels.com', industry: 'Hospitality', country: 'USA', city: 'Seattle, WA', size: '200-500', revenue: '$20M-$50M', linkedinUrl: 'linkedin.com/company/blueocean-hotels', description: 'Waterfront hotel chain.', employees: 400, founded: 2011 },
  { id: 'c10', name: 'Mountain Lodge Co', website: 'mountainlodge.com', industry: 'Hospitality', country: 'USA', city: 'Denver, CO', size: '50-200', revenue: '$5M-$20M', linkedinUrl: 'linkedin.com/company/mountain-lodge', description: 'Ski resort and mountain lodge operator.', employees: 150, founded: 2007 },
  { id: 'c11', name: 'Urban Stay Group', website: 'urbanstay.com', industry: 'Hospitality', country: 'USA', city: 'Atlanta, GA', size: '500-1000', revenue: '$50M-$100M', linkedinUrl: 'linkedin.com/company/urban-stay', description: 'Modern urban hotel brand.', employees: 700, founded: 2014 },
  { id: 'c12', name: 'Riverside Resorts', website: 'riversideresorts.com', industry: 'Hospitality', country: 'USA', city: 'Portland, OR', size: '200-500', revenue: '$20M-$50M', linkedinUrl: 'linkedin.com/company/riverside-resorts', description: 'Riverside resort chain.', employees: 320, founded: 2009 },
  { id: 'c13', name: 'Elite Hotels Intl', website: 'elitehotels.com', industry: 'Hospitality', country: 'USA', city: 'Las Vegas, NV', size: '1000-5000', revenue: '$100M-$500M', linkedinUrl: 'linkedin.com/company/elite-hotels', description: 'International luxury hotel group.', employees: 3000, founded: 1990 },
  { id: 'c14', name: 'Comfort Stay Inc', website: 'comfortstay.com', industry: 'Hospitality', country: 'USA', city: 'Dallas, TX', size: '500-1000', revenue: '$50M-$100M', linkedinUrl: 'linkedin.com/company/comfort-stay', description: 'Budget-friendly hotel chain.', employees: 650, founded: 2006 },
  { id: 'c15', name: 'Boutique Living', website: 'boutiqueliving.com', industry: 'Hospitality', country: 'USA', city: 'San Francisco, CA', size: '50-200', revenue: '$5M-$20M', linkedinUrl: 'linkedin.com/company/boutique-living', description: 'Boutique apartment hotel brand.', employees: 90, founded: 2016 },
  { id: 'c16', name: 'GreenLeaf Hotels', website: 'greenleafhotels.com', industry: 'Hospitality', country: 'USA', city: 'Portland, ME', size: '200-500', revenue: '$20M-$50M', linkedinUrl: 'linkedin.com/company/greenleaf-hotels', description: 'Eco-friendly hotel chain.', employees: 250, founded: 2013 },
  { id: 'c17', name: 'Royal Crown Hotels', website: 'royalcrownhotels.com', industry: 'Hospitality', country: 'USA', city: 'Washington, DC', size: '1000-5000', revenue: '$100M-$500M', linkedinUrl: 'linkedin.com/company/royal-crown', description: 'Premium hotel brand.', employees: 2200, founded: 1992 },
  { id: 'c18', name: 'Lakeside Lodging', website: 'lakesidelodging.com', industry: 'Hospitality', country: 'USA', city: 'Minneapolis, MN', size: '50-200', revenue: '$5M-$20M', linkedinUrl: 'linkedin.com/company/lakeside-lodging', description: 'Lakeside resort and lodging.', employees: 110, founded: 2008 },
  { id: 'c19', name: 'Voyage Hotels', website: 'voyagehotels.com', industry: 'Hospitality', country: 'USA', city: 'Orlando, FL', size: '500-1000', revenue: '$50M-$100M', linkedinUrl: 'linkedin.com/company/voyage-hotels', description: 'Travel-focused hotel brand.', employees: 550, founded: 2011 },
  { id: 'c20', name: 'Summit Stays', website: 'summitstays.com', industry: 'Hospitality', country: 'USA', city: 'Salt Lake City, UT', size: '200-500', revenue: '$20M-$50M', linkedinUrl: 'linkedin.com/company/summit-stays', description: 'Mountain and adventure hotel brand.', employees: 300, founded: 2014 },
  { id: 'c21', name: 'Harbor Point Hotels', website: 'harborpoint.com', industry: 'Hospitality', country: 'USA', city: 'Tampa, FL', size: '200-500', revenue: '$20M-$50M', linkedinUrl: 'linkedin.com/company/harbor-point', description: 'Harbor-side hotel chain.', employees: 380, founded: 2010 },
  { id: 'c22', name: 'Platinum Resorts', website: 'platinumresorts.com', industry: 'Hospitality', country: 'USA', city: 'Miami Beach, FL', size: '1000-5000', revenue: '$100M-$500M', linkedinUrl: 'linkedin.com/company/platinum-resorts', description: 'Ultra-luxury resort brand.', employees: 1500, founded: 1996 },
  { id: 'c23', name: 'City Lights Hotels', website: 'citylightshotels.com', industry: 'Hospitality', country: 'USA', city: 'Nashville, TN', size: '200-500', revenue: '$20M-$50M', linkedinUrl: 'linkedin.com/company/city-lights', description: 'Downtown music city hotels.', employees: 270, founded: 2013 },
  { id: 'c24', name: 'Maple Grove Inns', website: 'maplegroveinns.com', industry: 'Hospitality', country: 'USA', city: 'Burlington, VT', size: '50-200', revenue: '$5M-$20M', linkedinUrl: 'linkedin.com/company/maple-grove', description: 'Cozy New England inn collection.', employees: 85, founded: 2009 },
  { id: 'c25', name: 'Desert Sands Resorts', website: 'desertsands.com', industry: 'Hospitality', country: 'USA', city: 'Tucson, AZ', size: '200-500', revenue: '$20M-$50M', linkedinUrl: 'linkedin.com/company/desert-sands', description: 'Desert luxury resorts.', employees: 340, founded: 2007 },
  { id: 'c26', name: 'Ocean Breeze Hotels', website: 'oceanbreeze.com', industry: 'Hospitality', country: 'USA', city: 'Myrtle Beach, SC', size: '500-1000', revenue: '$50M-$100M', linkedinUrl: 'linkedin.com/company/ocean-breeze', description: 'Beachfront family hotels.', employees: 620, founded: 2004 },
  { id: 'c27', name: 'Capital City Hotels', website: 'capitalcityhotels.com', industry: 'Hospitality', country: 'USA', city: 'Raleigh, NC', size: '200-500', revenue: '$20M-$50M', linkedinUrl: 'linkedin.com/company/capital-city', description: 'State capital hotel chain.', employees: 290, founded: 2012 },
  { id: 'c28', name: 'Golden Gate Hospitality', website: 'gg Hospitality.com', industry: 'Hospitality', country: 'USA', city: 'Oakland, CA', size: '500-1000', revenue: '$50M-$100M', linkedinUrl: 'linkedin.com/company/gg-hospitality', description: 'Bay area hotel group.', employees: 580, founded: 2005 },
  { id: 'c29', name: 'Southern Charm Inns', website: 'southerncharminns.com', industry: 'Hospitality', country: 'USA', city: 'Charleston, SC', size: '50-200', revenue: '$5M-$20M', linkedinUrl: 'linkedin.com/company/southern-charm', description: 'Historic Southern inns.', employees: 95, founded: 2011 },
  { id: 'c30', name: 'Northern Lights Hotels', website: 'northernlights.com', industry: 'Hospitality', country: 'USA', city: 'Anchorage, AK', size: '50-200', revenue: '$5M-$20M', linkedinUrl: 'linkedin.com/company/northern-lights', description: 'Alaskan adventure hotels.', employees: 75, founded: 2015 },
];

// ─── Contacts ─────────────────────────────────────────────────────

const contactNames = [
  'John Smith', 'Sarah Johnson', 'Michael Chen', 'Emily Davis', 'Robert Wilson',
  'Jessica Brown', 'David Martinez', 'Lisa Anderson', 'James Taylor', 'Maria Garcia',
  'Thomas Lee', 'Patricia Moore', 'Christopher Hill', 'Jennifer White', 'Daniel Harris',
  'Susan Clark', 'Matthew Lewis', 'Nancy Walker', 'Anthony Young', 'Betty Hall',
  'Kevin Allen', 'Margaret Wright', 'Jason Scott', 'Sandra Green', 'Ronald Adams',
  'Donna Baker', 'Mark Gonzalez', 'Carol Nelson', 'Steven Carter', 'Rachel Mitchell',
  'Brian Roberts', 'Sharon Phillips', 'Edward Evans', 'Melissa Turner', 'Joshua Torres',
  'Laura Parker', 'Stephen Collins', 'Nicole Edwards', 'George Stewart', 'Samantha Morris',
  'Andrew Reed', 'Rachel Bailey', 'Frank Rivera', 'Christine Cook', 'Raymond Bell',
  'Catherine Murphy', 'Eric Rogers', 'Virginia Gray', 'Stephen Price', 'Deborah Wood',
];

const jobTitles = [
  'Procurement Manager', 'Purchasing Manager', 'Director of Operations', 'VP of Supply Chain',
  'General Manager', 'Chief Operating Officer', 'Head of Procurement', 'Operations Manager',
  'Supply Chain Director', 'Procurement Specialist', 'Director of Purchasing', 'VP Operations',
];

export const mockContacts: Contact[] = contactNames.slice(0, 50).map((name, i) => {
  const company = mockCompanies[i % mockCompanies.length];
  const email = name.toLowerCase().replace(' ', '.') + '@' + (company.website?.split('.')[0] || 'example') + '.com';
  return {
    id: `ct${i + 1}`,
    name,
    email,
    phone: `+1 (${200 + (i % 700)}) ${100 + i % 900}-${1000 + i % 9000}`,
    whatsapp: i % 3 === 0 ? `+1 (${200 + (i % 700)}) ${100 + i % 900}-${1000 + i % 9000}` : undefined,
    jobTitle: jobTitles[i % jobTitles.length],
    companyId: company.id,
    companyName: company.name,
    linkedinUrl: i % 2 === 0 ? `linkedin.com/in/${name.toLowerCase().replace(' ', '-')}` : undefined,
    facebookUrl: i % 4 === 0 ? `facebook.com/${name.toLowerCase().replace(' ', '.')}` : undefined,
    instagramUrl: i % 5 === 0 ? `instagram.com/${name.toLowerCase().replace(' ', '.')}` : undefined,
  };
});

// ─── Leads ───────────────────────────────────────────────────────

const leadSources = ['LinkedIn', 'Web Search', 'Referral', 'Cold Email', 'Social Media', 'Industry Event', 'Website Form'];
const leadTags = ['Hotel', 'Hospitality', 'Towels', 'Linen', 'Procurement', 'Decision Maker', 'US Market', 'Enterprise', 'Resort', 'Boutique'];

function makeScore(i: number) {
  const industryFit = 14 + (i * 3) % 7;
  const location = 16 + (i * 5) % 5;
  const role = 15 + (i * 7) % 6;
  const companySize = 12 + (i * 4) % 9;
  const engagement = 10 + (i * 6) % 11;
  const total = industryFit + location + role + companySize + engagement;
  const temp: Lead['temperature'] = total >= 85 ? 'Hot' : total >= 70 ? 'Warm' : total >= 50 ? 'Cold' : 'Unqualified';
  return {
    total,
    industryFit,
    location,
    role,
    companySize,
    engagement,
    explanation: `Strong prospect because ${mockCompanies[i % mockCompanies.length].name} matches the target hospitality industry and the contact is a decision maker in procurement.`,
    temperature: temp,
  };
}

const stages: Lead['stage'][] = ['New', 'Contacted', 'Replied', 'Interested', 'Qualified', 'Meeting', 'Proposal', 'Won', 'Lost'];

export const mockLeads: Lead[] = mockContacts.slice(0, 50).map((contact, i) => {
  const company = mockCompanies[i % mockCompanies.length];
  const score = makeScore(i);
  const stage = stages[i % stages.length];
  return {
    id: `l${i + 1}`,
    contactId: contact.id,
    contactName: contact.name,
    companyName: company.name,
    jobTitle: contact.jobTitle || 'Procurement Manager',
    email: contact.email,
    phone: contact.phone,
    whatsapp: contact.whatsapp,
    website: company.website,
    country: company.country,
    city: company.city,
    industry: company.industry,
    score: { total: score.total, industryFit: score.industryFit, location: score.location, role: score.role, companySize: score.companySize, engagement: score.engagement, explanation: score.explanation },
    temperature: score.temperature,
    stage,
    source: leadSources[i % leadSources.length],
    tags: [leadTags[i % leadTags.length], leadTags[(i + 3) % leadTags.length]],
    ownerName: i % 3 === 0 ? 'John Doe' : i % 3 === 1 ? 'Sarah Lee' : 'Mike Chen',
    createdAt: new Date(2026, 8, 1 + (i % 10)).toISOString(),
    lastActivityAt: new Date(2026, 8, 5 + (i % 5)).toISOString(),
    facebookUrl: contact.facebookUrl,
    instagramUrl: contact.instagramUrl,
    linkedinUrl: contact.linkedinUrl,
    painPoints: i % 2 === 0 ? ['High linen replacement costs', 'Inconsistent supplier quality'] : ['Slow procurement process', 'Limited vendor options'],
    potentialNeeds: i % 2 === 0 ? ['Bulk towel supply', 'Quality linen sourcing'] : ['Reliable supply chain', 'Cost-effective procurement'],
    recommendedOffer: i % 2 === 0 ? 'Premium Hotel Towel Bundle — Bulk Pricing' : 'Linen Supply Contract — Annual Agreement',
    recommendedChannel: i % 5 === 0 ? 'Email' : i % 5 === 1 ? 'LinkedIn' : i % 5 === 2 ? 'WhatsApp' : i % 5 === 3 ? 'Email' : 'Email',
    aiReasoning: `Based on company size (${company.size}), industry fit, and the contact's decision-making role, this lead has a ${score.total}/100 score. The company operates in the hospitality sector with active procurement needs.`,
    timeline: [
      { id: `t${i}1`, type: 'discovery', description: 'Lead discovered via ' + leadSources[i % leadSources.length], timestamp: new Date(2026, 8, 1 + (i % 5)).toISOString() },
      { id: `t${i}2`, type: 'research', description: 'AI research completed', timestamp: new Date(2026, 8, 2 + (i % 5)).toISOString() },
      ...(stage !== 'New' ? [{ id: `t${i}3`, type: 'email', description: 'Email sent', timestamp: new Date(2026, 8, 3 + (i % 5)).toISOString(), channel: 'Email' as const }] : []),
      ...(stage === 'Replied' || stage === 'Interested' || stage === 'Qualified' || stage === 'Meeting' || stage === 'Proposal' || stage === 'Won' ? [{ id: `t${i}4`, type: 'reply', description: 'Reply received', timestamp: new Date(2026, 8, 4 + (i % 5)).toISOString(), channel: 'Email' as const }] : []),
      ...(stage === 'Meeting' || stage === 'Proposal' || stage === 'Won' ? [{ id: `t${i}5`, type: 'meeting', description: 'Meeting scheduled', timestamp: new Date(2026, 8, 5 + (i % 5)).toISOString() }] : []),
    ],
  };
});

// ─── Campaigns ────────────────────────────────────────────────────

export const mockCampaigns: Campaign[] = [
  {
    id: 'cam1', name: 'US Hotel Buyers Outreach', objective: 'Generate meetings with hotel procurement managers', status: 'Active',
    channels: ['Email', 'LinkedIn', 'WhatsApp'], audience: 'US Hotels — Procurement Managers', leadCount: 120,
    steps: [
      { id: 's1', day: 1, channel: 'Email', subject: 'Premium hotel towels for {{company}}', message: 'Hi {{first_name}}, I noticed {{company}} operates several properties...', delay: 'Day 1', requiresApproval: true, status: 'Sent' },
      { id: 's2', day: 2, channel: 'LinkedIn', message: 'Hi {{first_name}}, I would love to connect...', delay: 'Day 2', requiresApproval: false, status: 'Sent' },
      { id: 's3', day: 4, channel: 'Email', subject: 'Following up — {{company}} linen supply', message: 'Hi {{first_name}}, just following up on my previous email...', delay: 'Day 4', requiresApproval: false, status: 'Sent' },
      { id: 's4', day: 7, channel: 'WhatsApp', message: 'Hi {{first_name}}, this is a quick follow-up...', delay: 'Day 7', requiresApproval: true, status: 'Ready' },
      { id: 's5', day: 10, channel: 'Email', subject: 'Final follow-up — special pricing for {{company}}', message: 'Hi {{first_name}}, I wanted to reach out one last time...', delay: 'Day 10', requiresApproval: true, status: 'Draft' },
    ],
    sent: 480, opened: 312, replied: 48, bounced: 12, meetings: 8, deals: 2,
    createdAt: '2026-09-01T10:00:00Z', ownerName: 'John Doe',
  },
  {
    id: 'cam2', name: 'Resort Chain Linen Campaign', objective: 'Sell linen contracts to resort chains', status: 'Active',
    channels: ['Email', 'Instagram'], audience: 'US Resorts — Operations Directors', leadCount: 80,
    steps: [
      { id: 's1', day: 1, channel: 'Email', subject: 'Linen supply for {{company}}', message: 'Hi {{first_name}}...', delay: 'Day 1', requiresApproval: true, status: 'Sent' },
      { id: 's2', day: 3, channel: 'Instagram', message: 'Hi {{first_name}}, saw your resort page...', delay: 'Day 3', requiresApproval: false, status: 'Sent' },
      { id: 's3', day: 6, channel: 'Email', subject: 'Follow-up — {{company}}', message: 'Hi {{first_name}}, following up...', delay: 'Day 6', requiresApproval: false, status: 'Ready' },
    ],
    sent: 240, opened: 168, replied: 24, bounced: 6, meetings: 4, deals: 1,
    createdAt: '2026-09-03T10:00:00Z', ownerName: 'Sarah Lee',
  },
  {
    id: 'cam3', name: 'Boutique Hotel Towel Push', objective: 'Introduce premium towel line to boutique hotels', status: 'Paused',
    channels: ['Email', 'Facebook'], audience: 'Boutique Hotels — General Managers', leadCount: 60,
    steps: [
      { id: 's1', day: 1, channel: 'Email', subject: 'Premium towels for {{company}}', message: 'Hi {{first_name}}...', delay: 'Day 1', requiresApproval: true, status: 'Draft' },
      { id: 's2', day: 4, channel: 'Facebook', message: 'Hi {{first_name}}...', delay: 'Day 4', requiresApproval: false, status: 'Draft' },
    ],
    sent: 60, opened: 30, replied: 5, bounced: 3, meetings: 1, deals: 0,
    createdAt: '2026-09-05T10:00:00Z', ownerName: 'Mike Chen',
  },
  {
    id: 'cam4', name: 'Eco Hotel Supply Campaign', objective: 'Sell eco-friendly supplies to green hotels', status: 'Draft',
    channels: ['Email', 'LinkedIn'], audience: 'Eco Hotels — Sustainability Managers', leadCount: 40,
    steps: [
      { id: 's1', day: 1, channel: 'Email', subject: 'Eco supplies for {{company}}', message: 'Hi {{first_name}}...', delay: 'Day 1', requiresApproval: true, status: 'Draft' },
    ],
    sent: 0, opened: 0, replied: 0, bounced: 0, meetings: 0, deals: 0,
    createdAt: '2026-09-08T10:00:00Z', ownerName: 'John Doe',
  },
  {
    id: 'cam5', name: 'Q4 Holiday Resort Outreach', objective: 'Secure Q4 supply contracts with resorts', status: 'Completed',
    channels: ['Email', 'WhatsApp', 'Instagram'], audience: 'US Resorts — Procurement', leadCount: 100,
    steps: [
      { id: 's1', day: 1, channel: 'Email', subject: 'Q4 supply for {{company}}', message: 'Hi {{first_name}}...', delay: 'Day 1', requiresApproval: true, status: 'Sent' },
      { id: 's2', day: 3, channel: 'WhatsApp', message: 'Hi {{first_name}}...', delay: 'Day 3', requiresApproval: true, status: 'Sent' },
      { id: 's3', day: 7, channel: 'Instagram', message: 'Hi {{first_name}}...', delay: 'Day 7', requiresApproval: false, status: 'Sent' },
    ],
    sent: 300, opened: 210, replied: 35, bounced: 8, meetings: 12, deals: 5,
    createdAt: '2026-08-15T10:00:00Z', ownerName: 'Sarah Lee',
  },
  {
    id: 'cam6', name: 'Luxury Hotel Premium Supply', objective: 'Premium supplies for luxury hotels', status: 'Active',
    channels: ['Email', 'LinkedIn'], audience: 'Luxury Hotels — VP Operations', leadCount: 50,
    steps: [
      { id: 's1', day: 1, channel: 'Email', subject: 'Premium supply for {{company}}', message: 'Hi {{first_name}}...', delay: 'Day 1', requiresApproval: true, status: 'Sent' },
      { id: 's2', day: 5, channel: 'LinkedIn', message: 'Hi {{first_name}}...', delay: 'Day 5', requiresApproval: false, status: 'Ready' },
    ],
    sent: 100, opened: 65, replied: 12, bounced: 2, meetings: 3, deals: 1,
    createdAt: '2026-09-06T10:00:00Z', ownerName: 'Mike Chen',
  },
  {
    id: 'cam7', name: 'East Coast Hotel Campaign', objective: 'Target East Coast hotel chains', status: 'Active',
    channels: ['Email', 'Facebook'], audience: 'East Coast Hotels — Procurement', leadCount: 70,
    steps: [
      { id: 's1', day: 1, channel: 'Email', subject: 'Supply solutions for {{company}}', message: 'Hi {{first_name}}...', delay: 'Day 1', requiresApproval: true, status: 'Sent' },
    ],
    sent: 70, opened: 42, replied: 8, bounced: 1, meetings: 2, deals: 0,
    createdAt: '2026-09-07T10:00:00Z', ownerName: 'John Doe',
  },
  {
    id: 'cam8', name: 'West Coast Resort Initiative', objective: 'Target West Coast resort operators', status: 'Draft',
    channels: ['Email', 'Instagram', 'WhatsApp'], audience: 'West Coast Resorts — Operations', leadCount: 55,
    steps: [
      { id: 's1', day: 1, channel: 'Email', subject: 'Resort supply for {{company}}', message: 'Hi {{first_name}}...', delay: 'Day 1', requiresApproval: true, status: 'Draft' },
    ],
    sent: 0, opened: 0, replied: 0, bounced: 0, meetings: 0, deals: 0,
    createdAt: '2026-09-09T10:00:00Z', ownerName: 'Sarah Lee',
  },
  {
    id: 'cam9', name: 'Mid-Scale Hotel Outreach', objective: 'Target mid-scale hotel brands', status: 'Active',
    channels: ['Email'], audience: 'Mid-Scale Hotels — GM', leadCount: 90,
    steps: [
      { id: 's1', day: 1, channel: 'Email', subject: 'Cost-effective supply for {{company}}', message: 'Hi {{first_name}}...', delay: 'Day 1', requiresApproval: false, status: 'Sent' },
      { id: 's2', day: 5, channel: 'Email', subject: 'Follow-up — {{company}}', message: 'Hi {{first_name}}...', delay: 'Day 5', requiresApproval: false, status: 'Ready' },
    ],
    sent: 180, opened: 108, replied: 15, bounced: 4, meetings: 5, deals: 2,
    createdAt: '2026-09-04T10:00:00Z', ownerName: 'Mike Chen',
  },
  {
    id: 'cam10', name: 'Extended Stay Hotel Campaign', objective: 'Target extended-stay hotel brands', status: 'Failed',
    channels: ['Email'], audience: 'Extended Stay Hotels — Procurement', leadCount: 30,
    steps: [
      { id: 's1', day: 1, channel: 'Email', subject: 'Supply for {{company}}', message: 'Hi {{first_name}}...', delay: 'Day 1', requiresApproval: true, status: 'Failed' },
    ],
    sent: 30, opened: 5, replied: 0, bounced: 20, meetings: 0, deals: 0,
    createdAt: '2026-09-02T10:00:00Z', ownerName: 'John Doe',
  },
];

// ─── Content Items ────────────────────────────────────────────────

export const mockContent: ContentItem[] = [
  { id: 'co1', type: 'LinkedIn Post', title: 'Why Hotel Linen Quality Matters', body: 'Did you know that linen quality is the #1 factor in guest satisfaction? At Nexus, we source premium hotel-grade linen that lasts 3x longer...', platform: 'LinkedIn', status: 'Published', campaignName: 'US Hotel Buyers Outreach', scheduledAt: '2026-09-08T10:00:00Z', publishedAt: '2026-09-08T10:00:00Z', hashtags: ['#Hospitality', '#HotelManagement', '#LinenSupply'], keywords: ['hotel linen', 'guest satisfaction', 'procurement'], aiScore: 87, authorName: 'John Doe', createdAt: '2026-09-07T10:00:00Z' },
  { id: 'co2', type: 'Instagram Post', title: 'Premium Towel Showcase', body: 'Meet our premium hotel towel collection — 100% Egyptian cotton, GSM 600, built for luxury and durability.', platform: 'Instagram', status: 'Scheduled', campaignName: 'Resort Chain Linen Campaign', scheduledAt: '2026-09-12T14:00:00Z', hashtags: ['#HotelTowels', '#LuxuryHotel', '#HospitalityDesign'], keywords: ['hotel towels', 'egyptian cotton', 'luxury'], aiScore: 92, authorName: 'Sarah Lee', createdAt: '2026-09-09T10:00:00Z' },
  { id: 'co3', type: 'Facebook Post', title: 'Bulk Supply Discounts for Hotels', body: 'Looking to reduce your hotel supply costs? We offer bulk pricing on premium towels and linen for hotels of all sizes.', platform: 'Facebook', status: 'Needs Approval', campaignName: 'Boutique Hotel Towel Push', hashtags: ['#HotelSupply', '#BulkPricing', '#Hospitality'], keywords: ['hotel supply', 'bulk pricing', 'cost savings'], aiScore: 78, authorName: 'Mike Chen', createdAt: '2026-09-09T10:00:00Z' },
  { id: 'co4', type: 'Cold Email', title: 'Outreach to ABC Hotels', body: 'Hi John, I noticed ABC Hotels Group operates 15 properties across the US. We help hotel chains like yours reduce linen replacement costs by 30%...', status: 'Approved', campaignName: 'US Hotel Buyers Outreach', hashtags: [], keywords: ['cold email', 'hotel outreach'], aiScore: 85, authorName: 'John Doe', createdAt: '2026-09-05T10:00:00Z' },
  { id: 'co5', type: 'Blog', title: 'The Ultimate Guide to Hotel Linen Procurement', body: 'In this comprehensive guide, we cover everything you need to know about sourcing hotel linen, from choosing the right GSM to negotiating bulk contracts...', status: 'Draft', hashtags: [], keywords: ['hotel linen', 'procurement guide', 'bulk contracts'], aiScore: 90, authorName: 'Sarah Lee', createdAt: '2026-09-10T10:00:00Z' },
  { id: 'co6', type: 'Instagram Reel', title: 'Behind the Scenes: Towel Manufacturing', body: 'Watch how our premium hotel towels are made — from cotton to finished product.', platform: 'Instagram', status: 'AI Generated', hashtags: ['#BehindTheScenes', '#HotelTowels', '#Manufacturing'], keywords: ['hotel towels', 'manufacturing', 'quality'], aiScore: 88, authorName: 'AI Content Agent', createdAt: '2026-09-10T10:00:00Z' },
  { id: 'co7', type: 'LinkedIn Post', title: '5 Signs Your Hotel Needs a New Linen Supplier', body: '1. Frequent guest complaints about towel quality\n2. Linen wearing out within 3 months\n3. Inconsistent supply deliveries...', platform: 'LinkedIn', status: 'Approved', campaignName: 'US Hotel Buyers Outreach', hashtags: ['#HotelManagement', '#LinenSupply', '#ProcurementTips'], keywords: ['hotel linen', 'supplier signs', 'procurement'], aiScore: 84, authorName: 'John Doe', createdAt: '2026-09-06T10:00:00Z' },
  { id: 'co8', type: 'X Post', title: 'Hotel supply tip', body: 'Hotels that switch to premium-grade linen save 30% on replacement costs over 2 years. #Hospitality #HotelManagement', platform: 'X', status: 'Published', publishedAt: '2026-09-07T12:00:00Z', hashtags: ['#Hospitality', '#HotelManagement'], keywords: ['hotel linen', 'cost savings'], aiScore: 80, authorName: 'Sarah Lee', createdAt: '2026-09-07T10:00:00Z' },
  { id: 'co9', type: 'Ad Copy', title: 'Google Ads — Hotel Towels', body: 'Premium Hotel Towels — 600 GSM Egyptian Cotton | Bulk Pricing Available | Order Now & Save 20%', status: 'Needs Approval', campaignName: 'Boutique Hotel Towel Push', hashtags: [], keywords: ['hotel towels', 'egyptian cotton', 'bulk pricing'], aiScore: 76, authorName: 'AI Content Agent', createdAt: '2026-09-10T10:00:00Z' },
  { id: 'co10', type: 'Video Script', title: 'Hotel Linen Quality — 60s Promo', body: '[Scene 1: Hotel room, pristine bed with white linen]\nVO: Quality linen is the first thing your guests touch.\n[Scene 2: Close-up of towel texture]\nVO: Our 600 GSM Egyptian cotton towels...', status: 'Draft', hashtags: [], keywords: ['video script', 'hotel linen', 'promo'], aiScore: 82, authorName: 'Mike Chen', createdAt: '2026-09-10T10:00:00Z' },
  { id: 'co11', type: 'WhatsApp Message', title: 'WhatsApp Follow-up Template', body: 'Hi {{first_name}}, this is {{sender_name}} from Nexus Supply. I wanted to follow up on the pricing I sent for {{company}}. Would you be available for a quick call this week?', status: 'Approved', campaignName: 'US Hotel Buyers Outreach', hashtags: [], keywords: ['whatsapp', 'follow-up', 'template'], aiScore: 79, authorName: 'John Doe', createdAt: '2026-09-04T10:00:00Z' },
  { id: 'co12', type: 'Email', title: 'Monthly Newsletter — September', body: 'This month: New premium towel collection, bulk pricing updates, and a guide to sustainable hotel supplies.', status: 'Scheduled', scheduledAt: '2026-09-15T09:00:00Z', hashtags: [], keywords: ['newsletter', 'hotel supply', 'september'], aiScore: 75, authorName: 'Sarah Lee', createdAt: '2026-09-09T10:00:00Z' },
  { id: 'co13', type: 'Instagram Post', title: 'Eco-Friendly Hotel Supplies', body: 'Going green? Our eco-friendly hotel supply line uses organic cotton and sustainable packaging.', platform: 'Instagram', status: 'AI Generated', campaignName: 'Eco Hotel Supply Campaign', hashtags: ['#EcoHotel', '#SustainableHospitality', '#GreenHotel'], keywords: ['eco hotel', 'sustainable', 'organic cotton'], aiScore: 86, authorName: 'AI Content Agent', createdAt: '2026-09-10T10:00:00Z' },
  { id: 'co14', type: 'Product Description', title: 'Premium Bath Towel — 600 GSM', body: 'Luxury 600 GSM Egyptian cotton bath towel. Ultra-absorbent, quick-drying, and built to withstand 300+ commercial wash cycles.', status: 'Approved', hashtags: [], keywords: ['bath towel', '600 gsm', 'egyptian cotton'], aiScore: 91, authorName: 'Mike Chen', createdAt: '2026-09-08T10:00:00Z' },
  { id: 'co15', type: 'Cold Email', title: 'Follow-up — ABC Hotels', body: 'Hi John, just following up on my previous email. We have a special Q4 pricing program that could save ABC Hotels up to 25% on linen supply.', status: 'Needs Approval', campaignName: 'US Hotel Buyers Outreach', hashtags: [], keywords: ['follow-up', 'hotel outreach', 'q4 pricing'], aiScore: 83, authorName: 'John Doe', createdAt: '2026-09-10T10:00:00Z' },
  { id: 'co16', type: 'LinkedIn Post', title: 'The Cost of Cheap Hotel Linen', body: 'Cheap linen costs more in the long run. Here is why investing in premium-grade hotel linen pays off within 6 months.', platform: 'LinkedIn', status: 'Published', publishedAt: '2026-09-06T15:00:00Z', hashtags: ['#HotelManagement', '#Procurement', '#LinenQuality'], keywords: ['hotel linen', 'cost analysis', 'quality'], aiScore: 89, authorName: 'Sarah Lee', createdAt: '2026-09-05T10:00:00Z' },
  { id: 'co17', type: 'Instagram Reel', title: 'How to Check Towel Quality', body: 'Quick tips for hotel procurement managers: how to check towel quality in 3 simple steps.', platform: 'Instagram', status: 'Scheduled', scheduledAt: '2026-09-14T11:00:00Z', hashtags: ['#HotelTips', '#Procurement', '#QualityCheck'], keywords: ['towel quality', 'procurement tips', 'hotel'], aiScore: 81, authorName: 'AI Content Agent', createdAt: '2026-09-10T10:00:00Z' },
  { id: 'co18', type: 'Facebook Post', title: 'Hotel Supply Success Story', body: 'How Grand Resort Co saved 30% on linen costs by switching to Nexus Supply. Read the full case study.', platform: 'Facebook', status: 'Draft', hashtags: ['#CaseStudy', '#HotelSupply', '#SuccessStory'], keywords: ['case study', 'hotel supply', 'cost savings'], aiScore: 77, authorName: 'Mike Chen', createdAt: '2026-09-10T10:00:00Z' },
  { id: 'co19', type: 'Blog', title: 'Sustainable Hotel Supplies: A 2026 Guide', body: 'Sustainability is no longer optional in hospitality. Here is how to build a sustainable hotel supply chain.', status: 'AI Generated', hashtags: [], keywords: ['sustainable', 'hotel supply', '2026 guide'], aiScore: 85, authorName: 'AI Content Agent', createdAt: '2026-09-10T10:00:00Z' },
  { id: 'co20', type: 'Ad Copy', title: 'Facebook Ad — Hotel Linen', body: 'Upgrade Your Hotel Linen Today | Premium 600 GSM Egyptian Cotton | Free Samples for Hotels | Limited Time Offer', status: 'Needs Approval', campaignName: 'Boutique Hotel Towel Push', hashtags: [], keywords: ['hotel linen', 'facebook ad', 'free samples'], aiScore: 74, authorName: 'Sarah Lee', createdAt: '2026-09-10T10:00:00Z' },
];

// ─── Conversations ────────────────────────────────────────────────

export const mockConversations: Conversation[] = [
  {
    id: 'conv1', leadName: 'John Smith', companyName: 'ABC Hotels Group', channel: 'Email',
    lastMessage: 'Can you send me the pricing for your premium towel bundle?', lastMessageAt: '2026-09-10T09:30:00Z',
    unread: 2, priority: 'High', leadScore: 92, avatarUrl: '',
    messages: [
      { id: 'm1', conversationId: 'conv1', channel: 'Email', sender: 'agent', text: 'Hi John, I noticed ABC Hotels Group operates several properties across the US. We help hotel chains reduce linen replacement costs by 30%. Would you be interested in a quick call?', timestamp: '2026-09-08T10:00:00Z', isAI: true, status: 'read' },
      { id: 'm2', conversationId: 'conv1', channel: 'Email', sender: 'lead', text: 'Hi, thanks for reaching out. We are actually looking at our linen supply for Q4. Can you send me more info?', timestamp: '2026-09-09T14:00:00Z', status: 'read' },
      { id: 'm3', conversationId: 'conv1', channel: 'Email', sender: 'agent', text: 'Absolutely! I will send over our premium towel bundle catalog and pricing. What volume are you looking at?', timestamp: '2026-09-09T15:00:00Z', isAI: true, status: 'read' },
      { id: 'm4', conversationId: 'conv1', channel: 'Email', sender: 'lead', text: 'Can you send me the pricing for your premium towel bundle?', timestamp: '2026-09-10T09:30:00Z', status: 'delivered' },
    ],
    aiSummary: 'John Smith from ABC Hotels Group is actively requesting pricing for premium towel bundles. High intent, decision maker, ready for sales engagement.',
    aiIntent: 'Pricing Request', aiSentiment: 'Positive', aiInterest: 'High',
    aiObjections: ['Price'], aiRecommendedAction: 'Send pricing + catalog and schedule a call',
  },
  {
    id: 'conv2', leadName: 'Sarah Johnson', companyName: 'Grand Resort Co', channel: 'WhatsApp',
    lastMessage: 'Yes, that works for me. Send me the details.', lastMessageAt: '2026-09-10T08:15:00Z',
    unread: 1, priority: 'High', leadScore: 94, avatarUrl: '',
    messages: [
      { id: 'm1', conversationId: 'conv2', channel: 'WhatsApp', sender: 'agent', text: 'Hi Sarah! This is Mike from Nexus Supply. We work with luxury resorts like Grand Resort Co on premium linen programs.', timestamp: '2026-09-07T10:00:00Z', isAI: true, status: 'read' },
      { id: 'm2', conversationId: 'conv2', channel: 'WhatsApp', sender: 'lead', text: 'Hi Mike, yes we are reviewing our suppliers for next year.', timestamp: '2026-09-08T12:00:00Z', status: 'read' },
      { id: 'm3', conversationId: 'conv2', channel: 'WhatsApp', sender: 'agent', text: 'Great timing! We have a Q4 program with bulk pricing. Would Thursday work for a 15-min call?', timestamp: '2026-09-09T09:00:00Z', isAI: true, status: 'read' },
      { id: 'm4', conversationId: 'conv2', channel: 'WhatsApp', sender: 'lead', text: 'Yes, that works for me. Send me the details.', timestamp: '2026-09-10T08:15:00Z', status: 'delivered' },
    ],
    aiSummary: 'Sarah Johnson agreed to a call on Thursday. She is reviewing suppliers for next year and is very receptive.',
    aiIntent: 'Meeting Request', aiSentiment: 'Positive', aiInterest: 'High',
    aiObjections: [], aiRecommendedAction: 'Send calendar invite and prep materials',
  },
  {
    id: 'conv3', leadName: 'Michael Chen', companyName: 'Coastal Inns', channel: 'LinkedIn',
    lastMessage: 'Thanks for the connection. What kind of supplies do you offer?', lastMessageAt: '2026-09-09T16:00:00Z',
    unread: 0, priority: 'Medium', leadScore: 78, avatarUrl: '',
    messages: [
      { id: 'm1', conversationId: 'conv3', channel: 'LinkedIn', sender: 'agent', text: 'Hi Michael, I saw your profile and thought Nexus Supply could be a great fit for Coastal Inns. We specialize in premium hotel supplies.', timestamp: '2026-09-08T10:00:00Z', isAI: true, status: 'read' },
      { id: 'm2', conversationId: 'conv3', channel: 'LinkedIn', sender: 'lead', text: 'Thanks for the connection. What kind of supplies do you offer?', timestamp: '6:00 PM', status: 'read' },
    ],
    aiSummary: 'Michael Chen is curious about the product offering. Early stage, needs nurturing.',
    aiIntent: 'Information Request', aiSentiment: 'Neutral', aiInterest: 'Medium',
    aiObjections: [], aiRecommendedAction: 'Send product overview and case study',
  },
  {
    id: 'conv4', leadName: 'Emily Davis', companyName: 'Skyline Hotels', channel: 'Email',
    lastMessage: 'The pricing seems a bit high compared to our current supplier.', lastMessageAt: '2026-09-09T11:00:00Z',
    unread: 1, priority: 'Medium', leadScore: 71, avatarUrl: '',
    messages: [
      { id: 'm1', conversationId: 'conv4', channel: 'Email', sender: 'agent', text: 'Hi Emily, we would love to help Skyline Hotels with premium linen supply. Here is our pricing for the 600 GSM Egyptian cotton towel bundle.', timestamp: '2026-09-07T10:00:00Z', isAI: true, status: 'read' },
      { id: 'm2', conversationId: 'conv4', channel: 'Email', sender: 'lead', text: 'The pricing seems a bit high compared to our current supplier.', timestamp: '2026-09-09T11:00:00Z', status: 'read' },
    ],
    aiSummary: 'Emily Davis has a price objection. Needs value-based selling and ROI comparison.',
    aiIntent: 'Objection', aiSentiment: 'Neutral', aiInterest: 'Medium',
    aiObjections: ['Price'], aiRecommendedAction: 'Send ROI comparison and offer sample',
  },
  {
    id: 'conv5', leadName: 'Robert Wilson', companyName: 'Pacific Resorts', channel: 'Instagram',
    lastMessage: 'Looks great! Can you send samples to our LA property?', lastMessageAt: '2026-09-10T07:00:00Z',
    unread: 2, priority: 'High', leadScore: 88, avatarUrl: '',
    messages: [
      { id: 'm1', conversationId: 'conv5', channel: 'Instagram', sender: 'agent', text: 'Hi Robert! Love what Pacific Resorts is doing. We just launched a new premium towel line perfect for beachfront resorts.', timestamp: '2026-09-08T10:00:00Z', isAI: true, status: 'read' },
      { id: 'm2', conversationId: 'conv5', channel: 'Instagram', sender: 'lead', text: 'Looks great! Can you send samples to our LA property?', timestamp: '2026-09-10T07:00:00Z', status: 'delivered' },
    ],
    aiSummary: 'Robert Wilson is requesting samples. Strong buying signal. Needs immediate follow-up.',
    aiIntent: 'Sample Request', aiSentiment: 'Positive', aiInterest: 'High',
    aiObjections: [], aiRecommendedAction: 'Send samples and schedule property visit',
  },
  {
    id: 'conv6', leadName: 'Jessica Brown', companyName: 'Metro Suites', channel: 'Email',
    lastMessage: 'I will discuss this with our team and get back to you.', lastMessageAt: '2026-09-08T15:00:00Z',
    unread: 0, priority: 'Low', leadScore: 65, avatarUrl: '',
    messages: [
      { id: 'm1', conversationId: 'conv6', channel: 'Email', sender: 'agent', text: 'Hi Jessica, we help extended-stay hotels like Metro Suites optimize their supply chain.', timestamp: '2026-09-06T10:00:00Z', isAI: true, status: 'read' },
      { id: 'm2', conversationId: 'conv6', channel: 'Email', sender: 'lead', text: 'I will discuss this with our team and get back to you.', timestamp: '2026-09-08T15:00:00Z', status: 'read' },
    ],
    aiSummary: 'Jessica Brown is deferring to her team. Low urgency, needs a gentle follow-up in 1 week.',
    aiIntent: 'Delay', aiSentiment: 'Neutral', aiInterest: 'Low',
    aiObjections: ['Internal approval needed'], aiRecommendedAction: 'Follow up in 7 days with team-focused materials',
  },
  {
    id: 'conv7', leadName: 'David Martinez', companyName: 'Heritage Inns', channel: 'Facebook',
    lastMessage: 'Do you have a catalog I can look at?', lastMessageAt: '2026-09-09T13:00:00Z',
    unread: 1, priority: 'Medium', leadScore: 73, avatarUrl: '',
    messages: [
      { id: 'm1', conversationId: 'conv7', channel: 'Facebook', sender: 'agent', text: 'Hi David, we supply premium hotel products to boutique inns like Heritage Inns. Would love to share our catalog!', timestamp: '2026-09-08T10:00:00Z', isAI: true, status: 'read' },
      { id: 'm2', conversationId: 'conv7', channel: 'Facebook', sender: 'lead', text: 'Do you have a catalog I can look at?', timestamp: '2026-09-09T13:00:00Z', status: 'delivered' },
    ],
    aiSummary: 'David Martinez is requesting a catalog. Mid-funnel, needs product materials.',
    aiIntent: 'Information Request', aiSentiment: 'Positive', aiInterest: 'Medium',
    aiObjections: [], aiRecommendedAction: 'Send digital catalog and follow up in 3 days',
  },
  {
    id: 'conv8', leadName: 'Lisa Anderson', companyName: 'Sunrise Hospitality', channel: 'Email',
    lastMessage: 'We are interested. Can we schedule a demo?', lastMessageAt: '2026-09-10T10:00:00Z',
    unread: 3, priority: 'High', leadScore: 90, avatarUrl: '',
    messages: [
      { id: 'm1', conversationId: 'conv8', channel: 'Email', sender: 'agent', text: 'Hi Lisa, we would love to show you how our supply program works for desert resorts like Sunrise Hospitality.', timestamp: '2026-09-07T10:00:00Z', isAI: true, status: 'read' },
      { id: 'm2', conversationId: 'conv8', channel: 'Email', sender: 'lead', text: 'We are interested. Can we schedule a demo?', timestamp: '2026-09-10T10:00:00Z', status: 'delivered' },
    ],
    aiSummary: 'Lisa Anderson is requesting a demo. Very high intent, should be prioritized immediately.',
    aiIntent: 'Demo Request', aiSentiment: 'Positive', aiInterest: 'High',
    aiObjections: [], aiRecommendedAction: 'Schedule demo immediately and send prep materials',
  },
];

// ─── Deals ────────────────────────────────────────────────────────

export const mockDeals: Deal[] = [
  { id: 'd1', leadId: 'l1', leadName: 'John Smith', companyName: 'ABC Hotels Group', value: 45000, stage: 'Proposal', lastContact: '2026-09-10', nextAction: 'Send final proposal', ownerName: 'John Doe', score: 92, createdAt: '2026-09-01', expectedClose: '2026-09-30' },
  { id: 'd2', leadId: 'l2', leadName: 'Sarah Johnson', companyName: 'Grand Resort Co', value: 120000, stage: 'Meeting', lastContact: '2026-09-10', nextAction: 'Thursday call', ownerName: 'Sarah Lee', score: 94, createdAt: '2026-09-02', expectedClose: '2026-10-15' },
  { id: 'd3', leadId: 'l5', leadName: 'Robert Wilson', companyName: 'Pacific Resorts', value: 80000, stage: 'Qualified', lastContact: '2026-09-10', nextAction: 'Send samples', ownerName: 'Mike Chen', score: 88, createdAt: '2026-09-03', expectedClose: '2026-10-20' },
  { id: 'd4', leadId: 'l8', leadName: 'Lisa Anderson', companyName: 'Sunrise Hospitality', value: 65000, stage: 'Interested', lastContact: '2026-09-10', nextAction: 'Schedule demo', ownerName: 'John Doe', score: 90, createdAt: '2026-09-04', expectedClose: '2026-10-10' },
  { id: 'd5', leadId: 'l3', leadName: 'Michael Chen', companyName: 'Coastal Inns', value: 25000, stage: 'Contacted', lastContact: '2026-09-09', nextAction: 'Send product overview', ownerName: 'Sarah Lee', score: 78, createdAt: '2026-09-05', expectedClose: '2026-11-01' },
  { id: 'd6', leadId: 'l4', leadName: 'Emily Davis', companyName: 'Skyline Hotels', value: 55000, stage: 'Replied', lastContact: '2026-09-09', nextAction: 'Send ROI comparison', ownerName: 'Mike Chen', score: 71, createdAt: '2026-09-05', expectedClose: '2026-10-25' },
  { id: 'd7', leadId: 'l6', leadName: 'Jessica Brown', companyName: 'Metro Suites', value: 30000, stage: 'Contacted', lastContact: '2026-09-08', nextAction: 'Follow up in 7 days', ownerName: 'John Doe', score: 65, createdAt: '2026-09-06', expectedClose: '2026-11-15' },
  { id: 'd8', leadId: 'l7', leadName: 'David Martinez', companyName: 'Heritage Inns', value: 18000, stage: 'New', lastContact: '2026-09-09', nextAction: 'Send catalog', ownerName: 'Sarah Lee', score: 73, createdAt: '2026-09-07', expectedClose: '2026-11-01' },
  { id: 'd9', leadId: 'l9', leadName: 'James Taylor', companyName: 'BlueOcean Hotels', value: 42000, stage: 'Won', lastContact: '2026-09-05', nextAction: 'Onboarding', ownerName: 'Mike Chen', score: 85, createdAt: '2026-08-20', expectedClose: '2026-09-05' },
  { id: 'd10', leadId: 'l10', leadName: 'Maria Garcia', companyName: 'Mountain Lodge Co', value: 15000, stage: 'Lost', lastContact: '2026-09-03', nextAction: 'Re-engage in Q1', ownerName: 'John Doe', score: 60, createdAt: '2026-08-15', expectedClose: '2026-09-10' },
];

// ─── Tasks ────────────────────────────────────────────────────────

export const mockTasks: Task[] = [
  { id: 't1', title: 'Follow up with John Smith', leadName: 'John Smith', companyName: 'ABC Hotels Group', dueDate: '2026-09-10', priority: 'High', status: 'Today', assignedTo: 'John Doe', campaignName: 'US Hotel Buyers Outreach', isAI: true, completed: false },
  { id: 't2', title: 'Approve 3 LinkedIn posts', dueDate: '2026-09-10', priority: 'Medium', status: 'Today', assignedTo: 'Sarah Lee', isAI: false, completed: false },
  { id: 't3', title: 'Review 5 hot leads', dueDate: '2026-09-10', priority: 'High', status: 'Today', assignedTo: 'John Doe', isAI: true, completed: false },
  { id: 't4', title: 'Send proposal to ABC Hotels', leadName: 'John Smith', companyName: 'ABC Hotels Group', dueDate: '2026-09-10', priority: 'Urgent', status: 'Today', assignedTo: 'John Doe', campaignName: 'US Hotel Buyers Outreach', isAI: false, completed: false },
  { id: 't5', title: 'Schedule demo with Lisa Anderson', leadName: 'Lisa Anderson', companyName: 'Sunrise Hospitality', dueDate: '2026-09-11', priority: 'High', status: 'Upcoming', assignedTo: 'John Doe', isAI: true, completed: false },
  { id: 't6', title: 'Send samples to Pacific Resorts', leadName: 'Robert Wilson', companyName: 'Pacific Resorts', dueDate: '2026-09-12', priority: 'Medium', status: 'Upcoming', assignedTo: 'Mike Chen', isAI: false, completed: false },
  { id: 't7', title: 'Prepare Q4 pricing for Grand Resort Co', leadName: 'Sarah Johnson', companyName: 'Grand Resort Co', dueDate: '2026-09-13', priority: 'High', status: 'Upcoming', assignedTo: 'Sarah Lee', isAI: true, completed: false },
  { id: 't8', title: 'Send ROI comparison to Skyline Hotels', leadName: 'Emily Davis', companyName: 'Skyline Hotels', dueDate: '2026-09-08', priority: 'High', status: 'Overdue', assignedTo: 'Mike Chen', isAI: true, completed: false },
  { id: 't9', title: 'Re-engage Metro Suites team', leadName: 'Jessica Brown', companyName: 'Metro Suites', dueDate: '2026-09-07', priority: 'Medium', status: 'Overdue', assignedTo: 'John Doe', isAI: true, completed: false },
  { id: 't10', title: 'Onboard BlueOcean Hotels', leadName: 'James Taylor', companyName: 'BlueOcean Hotels', dueDate: '2026-09-05', priority: 'Medium', status: 'Completed', assignedTo: 'Mike Chen', isAI: false, completed: true },
];

// ─── AI Agents ────────────────────────────────────────────────────

export const mockAgents: AIAgent[] = [
  { id: 'a1', name: 'Marketing Manager', type: 'Orchestrator', description: 'Coordinates all marketing activities and delegates to specialized agents.', capabilities: ['Campaign planning', 'Strategy', 'Delegation', 'Reporting'], tools: ['Campaign Builder', 'Analytics', 'Content Studio'], status: 'Active', successRate: 94, lastRun: '2026-09-10T08:00:00Z', tasksCompleted: 156, enabled: true, icon: 'LayoutDashboard' },
  { id: 'a2', name: 'Research Agent', type: 'Research', description: 'Conducts market research and gathers prospect intelligence.', capabilities: ['Market research', 'Company research', 'Industry analysis', 'Competitor analysis'], tools: ['Web Search', 'LinkedIn API', 'Company Database'], status: 'Running', successRate: 91, lastRun: '2026-09-10T09:00:00Z', tasksCompleted: 203, enabled: true, icon: 'Search' },
  { id: 'a3', name: 'Lead Generation Agent', type: 'Lead Gen', description: 'Finds and qualifies new leads based on target criteria.', capabilities: ['Lead discovery', 'Lead scoring', 'Lead enrichment', 'CRM sync'], tools: ['Lead Finder', 'Lead Scorer', 'CRM'], status: 'Active', successRate: 89, lastRun: '2026-09-10T07:30:00Z', tasksCompleted: 312, enabled: true, icon: 'Users' },
  { id: 'a4', name: 'Content Agent', type: 'Content', description: 'Generates written content for all channels and platforms.', capabilities: ['Copywriting', 'Blog writing', 'Email copy', 'Social posts', 'SEO optimization'], tools: ['Content Studio', 'Keyword Tool', 'Hashtag Generator'], status: 'Active', successRate: 92, lastRun: '2026-09-10T09:15:00Z', tasksCompleted: 178, enabled: true, icon: 'FileText' },
  { id: 'a5', name: 'Creative Agent', type: 'Creative', description: 'Generates visual content including images, carousels, and video concepts.', capabilities: ['Image generation', 'Carousel design', 'Video concepts', 'Brand matching'], tools: ['Creative Studio', 'Image AI', 'Video AI'], status: 'Idle', successRate: 87, lastRun: '2026-09-09T16:00:00Z', tasksCompleted: 94, enabled: true, icon: 'Image' },
  { id: 'a6', name: 'Sales Agent', type: 'Sales', description: 'Manages the sales pipeline and executes outreach strategies.', capabilities: ['Pipeline management', 'Outreach strategy', 'Deal tracking', 'Follow-ups'], tools: ['CRM', 'Pipeline', 'Campaign Builder'], status: 'Active', successRate: 88, lastRun: '2026-09-10T08:45:00Z', tasksCompleted: 134, enabled: true, icon: 'TrendingUp' },
  { id: 'a7', name: 'Email Agent', type: 'Email', description: 'Handles email composition, personalization, and campaign execution.', capabilities: ['Email writing', 'Personalization', 'Follow-up sequences', 'A/B testing'], tools: ['Email Center', 'Template Engine', 'Campaign Builder'], status: 'Active', successRate: 90, lastRun: '2026-09-10T09:00:00Z', tasksCompleted: 245, enabled: true, icon: 'Mail' },
  { id: 'a8', name: 'Social Media Agent', type: 'Social', description: 'Manages social media publishing, scheduling, and engagement.', capabilities: ['Post scheduling', 'Platform publishing', 'Engagement tracking', 'Content calendar'], tools: ['Social Manager', 'Content Calendar', 'Scheduler'], status: 'Idle', successRate: 85, lastRun: '2026-09-09T18:00:00Z', tasksCompleted: 112, enabled: true, icon: 'Share2' },
  { id: 'a9', name: 'Conversation Agent', type: 'Conversation', description: 'Analyzes conversations, suggests replies, and updates CRM context.', capabilities: ['Conversation analysis', 'Reply suggestions', 'Sentiment analysis', 'Intent detection'], tools: ['Unified Inbox', 'CRM', 'AI Reply Engine'], status: 'Running', successRate: 93, lastRun: '2026-09-10T09:30:00Z', tasksCompleted: 198, enabled: true, icon: 'MessageSquare' },
  { id: 'a10', name: 'Analytics Agent', type: 'Analytics', description: 'Tracks performance metrics and generates insights and recommendations.', capabilities: ['Performance tracking', 'Insight generation', 'Report creation', 'Trend analysis'], tools: ['Analytics Dashboard', 'Reports', 'Charts'], status: 'Active', successRate: 95, lastRun: '2026-09-10T06:00:00Z', tasksCompleted: 87, enabled: true, icon: 'BarChart3' },
];

// ─── Automations ──────────────────────────────────────────────────

export const mockAutomations: Automation[] = [
  { id: 'au1', name: 'New Lead → Score → Campaign', description: 'When a new lead is added, score it and add to the appropriate campaign.', status: 'Active', steps: [
    { id: 'as1', type: 'Trigger', label: 'New lead added' },
    { id: 'as2', type: 'AI Action', label: 'Score lead', detail: 'AI Lead Scoring' },
    { id: 'as3', type: 'Condition', label: 'If score > 80', detail: 'Hot lead threshold' },
    { id: 'as4', type: 'Channel Action', label: 'Add to campaign', detail: 'US Hotel Buyers Outreach' },
    { id: 'as5', type: 'AI Action', label: 'Generate email', detail: 'AI Email Agent' },
    { id: 'as6', type: 'Condition', label: 'Request approval' },
    { id: 'as7', type: 'Channel Action', label: 'Send email' },
    { id: 'as8', type: 'Wait', label: 'Monitor reply', detail: '48 hours' },
    { id: 'as9', type: 'Follow-up', label: 'Stop on response' },
  ], triggered: 156, successRate: 91, lastRun: '2026-09-10T08:00:00Z', createdAt: '2026-09-01' },
  { id: 'au2', name: 'Reply → Analyze → Update CRM', description: 'When a lead replies, analyze the conversation and update CRM.', status: 'Active', steps: [
    { id: 'as1', type: 'Trigger', label: 'Reply received' },
    { id: 'as2', type: 'AI Action', label: 'Analyze conversation', detail: 'AI Conversation Agent' },
    { id: 'as3', type: 'AI Action', label: 'Suggest reply', detail: 'AI Reply Engine' },
    { id: 'as4', type: 'Condition', label: 'If intent = pricing' },
    { id: 'as5', type: 'AI Action', label: 'Create task', detail: 'Send pricing' },
    { id: 'as6', type: 'Channel Action', label: 'Update CRM' },
  ], triggered: 89, successRate: 94, lastRun: '2026-09-10T09:30:00Z', createdAt: '2026-09-02' },
  { id: 'au3', name: 'Content Approval → Publish', description: 'When content is approved, schedule and publish automatically.', status: 'Active', steps: [
    { id: 'as1', type: 'Trigger', label: 'Content approved' },
    { id: 'as2', type: 'Condition', label: 'If platform = LinkedIn' },
    { id: 'as3', type: 'Channel Action', label: 'Schedule post', detail: 'Optimal time' },
    { id: 'as4', type: 'Wait', label: 'Wait until scheduled time' },
    { id: 'as5', type: 'Channel Action', label: 'Publish post' },
    { id: 'as6', type: 'Follow-up', label: 'Track engagement' },
  ], triggered: 45, successRate: 88, lastRun: '2026-09-09T18:00:00Z', createdAt: '2026-09-03' },
  { id: 'au4', name: 'Hot Lead → Instant Alert', description: 'When a lead is scored above 90, alert the sales team immediately.', status: 'Paused', steps: [
    { id: 'as1', type: 'Trigger', label: 'Lead scored > 90' },
    { id: 'as2', type: 'Channel Action', label: 'Send notification', detail: 'Sales team' },
    { id: 'as3', type: 'AI Action', label: 'Create task', detail: 'Priority: Urgent' },
  ], triggered: 23, successRate: 100, lastRun: '2026-09-08T14:00:00Z', createdAt: '2026-09-04' },
  { id: 'au5', name: 'Email Bounce → Update Status', description: 'When an email bounces, update lead status and notify owner.', status: 'Completed', steps: [
    { id: 'as1', type: 'Trigger', label: 'Email bounced' },
    { id: 'as2', type: 'AI Action', label: 'Verify email', detail: 'Email verification' },
    { id: 'as3', type: 'Condition', label: 'If invalid' },
    { id: 'as4', type: 'Channel Action', label: 'Update lead status', detail: 'Email Invalid' },
    { id: 'as5', type: 'Channel Action', label: 'Notify owner' },
  ], triggered: 12, successRate: 100, lastRun: '2026-09-07T10:00:00Z', createdAt: '2026-09-05' },
  { id: 'au6', name: 'Weekly Report → Generate', description: 'Generate a weekly marketing and sales report every Monday.', status: 'Active', steps: [
    { id: 'as1', type: 'Trigger', label: 'Every Monday 9 AM' },
    { id: 'as2', type: 'AI Action', label: 'Gather metrics', detail: 'Analytics Agent' },
    { id: 'as3', type: 'AI Action', label: 'Generate report', detail: 'AI summary' },
    { id: 'as4', type: 'Channel Action', label: 'Send to team' },
  ], triggered: 4, successRate: 100, lastRun: '2026-09-09T09:00:00Z', createdAt: '2026-08-15' },
];

export const mockAutomationJobs: AutomationJob[] = [
  { id: 'job1', automationId: 'au1', automationName: 'New Lead → Score → Campaign', leadName: 'Lisa Anderson', companyName: 'Sunrise Hospitality', currentStep: 'Email sent — waiting for reply', progress: 75, startedAt: '2026-09-10T08:00:00Z', nextAction: 'Monitor reply', status: 'Waiting', logs: [
    { id: 'log1', step: 'Lead found', status: 'Complete', timestamp: '2026-09-10T08:00:00Z' },
    { id: 'log2', step: 'Lead enriched', status: 'Complete', timestamp: '2026-09-10T08:05:00Z' },
    { id: 'log3', step: 'Score generated', status: 'Complete', timestamp: '2026-09-10T08:10:00Z', detail: 'Score: 90/100' },
    { id: 'log4', step: 'Email generated', status: 'Complete', timestamp: '2026-09-10T08:15:00Z' },
    { id: 'log5', step: 'Approval completed', status: 'Complete', timestamp: '2026-09-10T08:20:00Z' },
    { id: 'log6', step: 'Email sent', status: 'Complete', timestamp: '2026-09-10T08:25:00Z' },
    { id: 'log7', step: 'Waiting for response', status: 'Waiting', timestamp: '2026-09-10T08:25:00Z' },
  ]},
  { id: 'job2', automationId: 'au2', automationName: 'Reply → Analyze → Update CRM', leadName: 'John Smith', companyName: 'ABC Hotels Group', currentStep: 'Analyzing conversation', progress: 40, startedAt: '2026-09-10T09:30:00Z', nextAction: 'Suggest reply', status: 'Running', logs: [
    { id: 'log1', step: 'Reply received', status: 'Complete', timestamp: '2026-09-10T09:30:00Z' },
    { id: 'log2', step: 'Analyzing conversation', status: 'Running', timestamp: '2026-09-10T09:31:00Z' },
  ]},
  { id: 'job3', automationId: 'au1', automationName: 'New Lead → Score → Campaign', leadName: 'Robert Wilson', companyName: 'Pacific Resorts', currentStep: 'Completed', progress: 100, startedAt: '2026-09-09T14:00:00Z', nextAction: 'None', status: 'Completed', logs: [
    { id: 'log1', step: 'Lead found', status: 'Complete', timestamp: '2026-09-09T14:00:00Z' },
    { id: 'log2', step: 'Lead enriched', status: 'Complete', timestamp: '2026-09-09T14:05:00Z' },
    { id: 'log3', step: 'Score generated', status: 'Complete', timestamp: '2026-09-09T14:10:00Z', detail: 'Score: 88/100' },
    { id: 'log4', step: 'Email generated', status: 'Complete', timestamp: '2026-09-09T14:15:00Z' },
    { id: 'log5', step: 'Approval completed', status: 'Complete', timestamp: '2026-09-09T14:20:00Z' },
    { id: 'log6', step: 'Email sent', status: 'Complete', timestamp: '2026-09-09T14:25:00Z' },
    { id: 'log7', step: 'Reply received', status: 'Complete', timestamp: '2026-09-10T07:00:00Z' },
  ]},
];

// ─── Connected Accounts ────────────────────────────────────────────

export const mockConnectedAccounts: ConnectedAccount[] = [
  { id: 'ca1', platform: 'Email', accountName: 'john.doe@nexus.com', status: 'Connected', permissions: ['Send', 'Read', 'Track'], lastSync: '2026-09-10T09:00:00Z', icon: 'Mail', supportedActions: ['Send email', 'Track opens', 'Track replies', 'Bounce detection'], unsupportedActions: [] },
  { id: 'ca2', platform: 'Facebook', accountName: 'Nexus Supply Page', status: 'Connected', permissions: ['Read', 'Publish', 'Messages'], lastSync: '2026-09-10T08:00:00Z', icon: 'Facebook', supportedActions: ['Page publishing', 'Read messages', 'Schedule posts'], unsupportedActions: ['Automated DM sending (requires approved integration)'] },
  { id: 'ca3', platform: 'Instagram', accountName: '@nexussupply', status: 'Connected', permissions: ['Read', 'Publish'], lastSync: '2026-09-10T08:00:00Z', icon: 'Instagram', supportedActions: ['Feed post', 'Story post', 'Schedule'], unsupportedActions: ['Automated DM (requires Instagram Messaging API approval)'] },
  { id: 'ca4', platform: 'LinkedIn', accountName: 'Nexus Supply Co', status: 'Connected', permissions: ['Read', 'Publish', 'Profile'], lastSync: '2026-09-10T07:00:00Z', icon: 'Linkedin', supportedActions: ['Page posting', 'Profile research', 'Connection requests (manual)'], unsupportedActions: ['Automated messaging (requires LinkedIn API compliance)'] },
  { id: 'ca5', platform: 'WhatsApp', accountName: 'Not connected', status: 'Disconnected', permissions: [], icon: 'MessageCircle', supportedActions: ['Template messages (when connected)', 'Conversation history (when connected)'], unsupportedActions: ['All actions — connect WhatsApp Business to enable'] },
  { id: 'ca6', platform: 'AI Provider', accountName: 'OpenAI GPT-4', status: 'Connected', permissions: ['Generate', 'Analyze', 'Personalize'], lastSync: '2026-09-10T09:30:00Z', icon: 'Sparkles', supportedActions: ['Content generation', 'Conversation analysis', 'Lead scoring', 'Personalization'], unsupportedActions: [] },
];

// ─── Notifications ─────────────────────────────────────────────────

export const mockNotifications: AppNotification[] = [
  { id: 'n1', type: 'hot_lead', title: 'New hot lead discovered', description: 'Sarah Johnson scored 94/100', timestamp: '2026-09-10T09:30:00Z', read: false },
  { id: 'n2', type: 'reply', title: 'Lead replied', description: 'John Smith responded to your email', timestamp: '2026-09-10T09:00:00Z', read: false },
  { id: 'n3', type: 'content_approval', title: 'Content needs approval', description: '3 LinkedIn posts awaiting review', timestamp: '2026-09-10T08:30:00Z', read: false },
  { id: 'n4', type: 'campaign_complete', title: 'Campaign completed', description: 'Q4 Holiday Resort Outreach finished with 5 deals won', timestamp: '2026-09-09T18:00:00Z', read: true },
  { id: 'n5', type: 'bounce', title: 'Email bounced', description: 'Email to Maria Garcia bounced — invalid address', timestamp: '2026-09-09T15:00:00Z', read: true },
  { id: 'n6', type: 'ai_task', title: 'AI task completed', description: 'Content Agent generated 5 LinkedIn posts', timestamp: '2026-09-10T07:00:00Z', read: true },
];

// ─── Approval Items ───────────────────────────────────────────────

export const mockApprovals: ApprovalItem[] = [
  { id: 'ap1', type: 'Content', title: 'Facebook Post — Bulk Supply Discounts', preview: 'Looking to reduce your hotel supply costs? We offer bulk pricing on premium towels and linen for hotels of all sizes...', channel: 'Facebook', aiReasoning: 'Generated by Content Agent for the Boutique Hotel Towel Push campaign. Optimized for Facebook audience engagement.', risk: 'Low', status: 'Pending', createdAt: '2026-09-10T10:00:00Z' },
  { id: 'ap2', type: 'Email', title: 'Follow-up — ABC Hotels', preview: 'Hi John, just following up on my previous email. We have a special Q4 pricing program that could save ABC Hotels up to 25% on linen supply.', recipient: 'john.smith@abchotels.com', channel: 'Email', aiReasoning: 'AI Email Agent generated follow-up based on previous conversation. Personalized with company name and Q4 context.', risk: 'Low', status: 'Pending', createdAt: '2026-09-10T09:00:00Z' },
  { id: 'ap3', type: 'WhatsApp', title: 'WhatsApp Follow-up — John Smith', preview: 'Hi John, this is John from Nexus Supply. I wanted to follow up on the pricing I sent for ABC Hotels Group. Would you be available for a quick call this week?', recipient: '+1 (202) 555-0100', channel: 'WhatsApp', aiReasoning: 'WhatsApp template message personalized for John Smith. Requires opt-in verification before sending.', risk: 'Medium', status: 'Pending', createdAt: '2026-09-10T08:00:00Z' },
  { id: 'ap4', type: 'Content', title: 'Ad Copy — Facebook Ad — Hotel Linen', preview: 'Upgrade Your Hotel Linen Today | Premium 600 GSM Egyptian Cotton | Free Samples for Hotels | Limited Time Offer', channel: 'Facebook', aiReasoning: 'AI generated ad copy for Facebook. A/B variant ready for testing.', risk: 'Low', status: 'Pending', createdAt: '2026-09-10T07:00:00Z' },
  { id: 'ap5', type: 'Campaign', title: 'Launch: West Coast Resort Initiative', preview: 'Campaign targeting 55 West Coast resort operators via Email, Instagram, and WhatsApp.', aiReasoning: 'Marketing Manager Agent prepared this campaign. 55 leads identified. 3-step sequence ready.', risk: 'Medium', status: 'Pending', createdAt: '2026-09-09T16:00:00Z' },
];

// ─── Audit Logs ────────────────────────────────────────────────────

export const mockAuditLogs: AuditLogEntry[] = [
  { id: 'al1', actor: 'AI Sales Agent', actorType: 'AI Agent', action: 'Generated email', resource: 'Email to John Smith', channel: 'Email', status: 'Success', timestamp: '2026-09-10T09:42:00Z' },
  { id: 'al2', actor: 'John Doe', actorType: 'User', action: 'Approved email', resource: 'Email to John Smith', channel: 'Email', status: 'Success', timestamp: '2026-09-10T09:43:00Z' },
  { id: 'al3', actor: 'System', actorType: 'System', action: 'Sent email', resource: 'Email to John Smith', channel: 'Email', status: 'Success', timestamp: '2026-09-10T09:44:00Z' },
  { id: 'al4', actor: 'System', actorType: 'System', action: 'Reply detected', resource: 'John Smith conversation', channel: 'Email', status: 'Success', timestamp: '2026-09-10T09:45:00Z' },
  { id: 'al5', actor: 'Automation Engine', actorType: 'System', action: 'Stopped automation', resource: 'Reply → Analyze → Update CRM', status: 'Success', timestamp: '2026-09-10T09:45:00Z' },
  { id: 'al6', actor: 'AI Lead Agent', actorType: 'AI Agent', action: 'Discovered lead', resource: 'Lisa Anderson — Sunrise Hospitality', status: 'Success', timestamp: '2026-09-10T08:00:00Z' },
  { id: 'al7', actor: 'AI Lead Agent', actorType: 'AI Agent', action: 'Scored lead', resource: 'Lisa Anderson — Score: 90/100', status: 'Success', timestamp: '2026-09-10T08:10:00Z' },
  { id: 'al8', actor: 'AI Content Agent', actorType: 'AI Agent', action: 'Generated content', resource: '5 LinkedIn posts for Hotel Buyers campaign', status: 'Success', timestamp: '2026-09-10T07:00:00Z' },
  { id: 'al9', actor: 'Sarah Lee', actorType: 'User', action: 'Approved content', resource: 'Instagram Post — Premium Towel Showcase', channel: 'Instagram', status: 'Success', timestamp: '2026-09-09T17:00:00Z' },
  { id: 'al10', actor: 'System', actorType: 'System', action: 'Published post', resource: 'LinkedIn Post — Why Hotel Linen Quality Matters', channel: 'LinkedIn', status: 'Success', timestamp: '2026-09-08T10:00:00Z' },
  { id: 'al11', actor: 'System', actorType: 'System', action: 'Email bounced', resource: 'Email to Maria Garcia', channel: 'Email', status: 'Failed', timestamp: '2026-09-09T15:00:00Z' },
  { id: 'al12', actor: 'AI Conversation Agent', actorType: 'AI Agent', action: 'Analyzed conversation', resource: 'John Smith — intent: Pricing Request', channel: 'Email', status: 'Success', timestamp: '2026-09-10T09:46:00Z' },
];

// ─── Analytics Insights ───────────────────────────────────────────

export const mockAnalyticsInsights: AnalyticsInsight[] = [
  { category: 'Leads', what: '7 leads need follow-up', why: 'These leads were contacted 5+ days ago with no response.', recommendation: 'Send a personalized follow-up via a different channel.' },
  { category: 'Social', what: 'Instagram response rate increased 18%', why: 'Your Instagram content engagement spiked after the Premium Towel Showcase post.', recommendation: 'Post more visual product content on Instagram.' },
  { category: 'Sales', what: '3 hot leads requested pricing', why: 'John Smith, Sarah Johnson, and Lisa Anderson all asked for pricing in the last 48 hours.', recommendation: 'Send pricing immediately and schedule calls.' },
  { category: 'Content', what: 'Your best-performing content was "Why Hotel Linen Quality Matters"', why: 'This LinkedIn post got 3x more engagement than average.', recommendation: 'Create a series on hotel quality topics.' },
];

// ─── Brand Kit ────────────────────────────────────────────────────

export const mockBrandKit: BrandKit = {
  brandName: 'Nexus Supply Co',
  primaryColor: '#0EA5E9',
  secondaryColor: '#10B981',
  accentColor: '#F59E0B',
  font: 'Inter',
  website: 'nexussupply.com',
  industry: 'Hospitality Supply',
  targetAudience: 'Hotel and resort procurement managers in the US',
  toneOfVoice: 'Professional, helpful, and concise',
  ctaStyle: 'Clear and action-oriented',
  businessDescription: 'Nexus Supply Co provides premium hotel linen and towel products to hotels and resorts across the US. We specialize in bulk supply contracts with a focus on quality, durability, and cost savings.',
};
