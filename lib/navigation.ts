import {
  LayoutDashboard,
  Sparkles,
  FileText,
  CalendarDays,
  Image,
  Users,
  Building2,
  UserCircle,
  KanbanSquare,
  Megaphone,
  Inbox,
  Mail,
  Share2,
  MessageCircle,
  Zap,
  Bot,
  CheckSquare,
  BarChart3,
  FileBarChart,
  Plug,
  Palette,
  Settings,
  ShieldCheck,
  ScrollText,
  ClipboardList,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const navGroups: NavGroup[] = [
  {
    label: 'Overview',
    items: [
      { label: 'Dashboard', href: '/', icon: LayoutDashboard },
      { label: 'AI Command Center', href: '/command-center', icon: Sparkles },
      { label: 'AI Agents', href: '/agents', icon: Bot },
    ],
  },
  {
    label: 'Content',
    items: [
      { label: 'Content Studio', href: '/content', icon: FileText },
      { label: 'Content Calendar', href: '/calendar', icon: CalendarDays },
      { label: 'Creative Studio', href: '/creative', icon: Image },
      { label: 'Social Media', href: '/social', icon: Share2 },
    ],
  },
  {
    label: 'Sales',
    items: [
      { label: 'Lead Finder', href: '/leads/finder', icon: Users },
      { label: 'Companies', href: '/companies', icon: Building2 },
      { label: 'Contacts', href: '/contacts', icon: UserCircle },
      { label: 'CRM Pipeline', href: '/pipeline', icon: KanbanSquare },
      { label: 'Campaigns', href: '/campaigns', icon: Megaphone },
    ],
  },
  {
    label: 'Communication',
    items: [
      { label: 'Unified Inbox', href: '/inbox', icon: Inbox, badge: '5' },
      { label: 'Email Center', href: '/email', icon: Mail },
      { label: 'WhatsApp', href: '/whatsapp', icon: MessageCircle },
    ],
  },
  {
    label: 'Automation',
    items: [
      { label: 'Automations', href: '/automations', icon: Zap },
      { label: 'Tasks', href: '/tasks', icon: CheckSquare, badge: '4' },
      { label: 'Approval Center', href: '/approvals', icon: ShieldCheck, badge: '3' },
    ],
  },
  {
    label: 'Insights',
    items: [
      { label: 'Analytics', href: '/analytics', icon: BarChart3 },
      { label: 'Reports', href: '/reports', icon: FileBarChart },
      { label: 'Audit Logs', href: '/audit-logs', icon: ScrollText },
    ],
  },
  {
    label: 'System',
    items: [
      { label: 'Connected Accounts', href: '/connections', icon: Plug },
      { label: 'Brand Kit', href: '/brand-kit', icon: Palette },
      { label: 'Implementation Status', href: '/status', icon: ClipboardList },
      { label: 'Settings', href: '/settings', icon: Settings },
    ],
  },
];
