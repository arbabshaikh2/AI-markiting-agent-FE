// Core domain types for the AI Sales & Marketing OS

export type ID = string;

// ─── Enums / Unions ──────────────────────────────────────────────

export type LeadStage =
  | 'New'
  | 'Contacted'
  | 'Replied'
  | 'Interested'
  | 'Qualified'
  | 'Meeting'
  | 'Proposal'
  | 'Won'
  | 'Lost';

export type LeadTemperature = 'Hot' | 'Warm' | 'Cold' | 'Unqualified';

export type MessageChannel = 'Email' | 'Facebook' | 'Instagram' | 'LinkedIn' | 'WhatsApp';

export type CampaignStatus = 'Draft' | 'Active' | 'Paused' | 'Completed' | 'Failed';

export type ContentStatus =
  | 'Draft'
  | 'AI Generated'
  | 'Needs Approval'
  | 'Approved'
  | 'Scheduled'
  | 'Published'
  | 'Failed';

export type ContentType =
  | 'Facebook Post'
  | 'Instagram Post'
  | 'Instagram Reel'
  | 'LinkedIn Post'
  | 'X Post'
  | 'Blog'
  | 'Ad Copy'
  | 'Product Description'
  | 'Email'
  | 'Cold Email'
  | 'WhatsApp Message'
  | 'Video Script';

export type AutomationStatus = 'Active' | 'Paused' | 'Completed' | 'Failed';

export type ApprovalStatus = 'Pending' | 'Approved' | 'Rejected';

export type AgentStatus = 'Active' | 'Idle' | 'Running' | 'Error' | 'Disabled';

export type ConnectionStatus = 'Connected' | 'Disconnected' | 'Needs Attention';

export type TaskPriority = 'Low' | 'Medium' | 'High' | 'Urgent';

export type TaskStatus = 'Today' | 'Upcoming' | 'Overdue' | 'Completed';

export type PlanStepStatus = 'Pending' | 'Running' | 'Complete' | 'Failed' | 'Requires Approval';

// ─── User / Workspace ────────────────────────────────────────────

export interface User {
  id: ID;
  name: string;
  email: string;
  avatarUrl?: string;
  role: 'Admin' | 'Manager' | 'Agent' | 'Viewer';
}

export interface Workspace {
  id: ID;
  name: string;
  logoUrl?: string;
  plan: 'Free' | 'Pro' | 'Enterprise';
}

// ─── Company ────────────────────────────────────────────────────

export interface Company {
  id: ID;
  name: string;
  website?: string;
  industry: string;
  country: string;
  city?: string;
  size: string;
  revenue?: string;
  linkedinUrl?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  description?: string;
  logoUrl?: string;
  employees?: number;
  founded?: number;
}

// ─── Contact ─────────────────────────────────────────────────────

export interface Contact {
  id: ID;
  name: string;
  email?: string;
  phone?: string;
  whatsapp?: string;
  jobTitle?: string;
  companyId?: ID;
  companyName?: string;
  linkedinUrl?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  avatarUrl?: string;
}

// ─── Lead ────────────────────────────────────────────────────────

export interface LeadScore {
  total: number;
  industryFit: number;
  location: number;
  role: number;
  companySize: number;
  engagement: number;
  explanation: string;
}

export interface Lead {
  id: ID;
  contactId: ID;
  contactName: string;
  companyName: string;
  jobTitle: string;
  email?: string;
  phone?: string;
  whatsapp?: string;
  website?: string;
  country: string;
  city?: string;
  industry: string;
  score: LeadScore;
  temperature: LeadTemperature;
  stage: LeadStage;
  source: string;
  tags: string[];
  ownerId?: string;
  ownerName?: string;
  createdAt: string;
  lastActivityAt: string;
  facebookUrl?: string;
  instagramUrl?: string;
  linkedinUrl?: string;
  painPoints?: string[];
  potentialNeeds?: string[];
  recommendedOffer?: string;
  recommendedChannel?: MessageChannel;
  aiReasoning?: string;
  timeline?: LeadTimelineEvent[];
}

export interface LeadTimelineEvent {
  id: ID;
  type: string;
  description: string;
  timestamp: string;
  channel?: MessageChannel;
}

// ─── Campaign ────────────────────────────────────────────────────

export interface CampaignStep {
  id: ID;
  day: number;
  channel: MessageChannel;
  subject?: string;
  message: string;
  delay: string;
  condition?: string;
  requiresApproval: boolean;
  status: 'Draft' | 'Ready' | 'Sent' | 'Failed';
}

export interface Campaign {
  id: ID;
  name: string;
  objective: string;
  status: CampaignStatus;
  channels: MessageChannel[];
  audience: string;
  leadCount: number;
  steps: CampaignStep[];
  sent: number;
  opened: number;
  replied: number;
  bounced: number;
  meetings: number;
  deals: number;
  createdAt: string;
  ownerId?: string;
  ownerName?: string;
}

// ─── Content ─────────────────────────────────────────────────────

export interface ContentItem {
  id: ID;
  type: ContentType;
  title: string;
  body: string;
  platform?: string;
  status: ContentStatus;
  campaignId?: ID;
  campaignName?: string;
  scheduledAt?: string;
  publishedAt?: string;
  hashtags: string[];
  keywords: string[];
  aiScore?: number;
  authorId?: string;
  authorName?: string;
  createdAt: string;
}

// ─── Conversation / Message ──────────────────────────────────────

export interface Message {
  id: ID;
  conversationId: ID;
  channel: MessageChannel;
  sender: 'lead' | 'agent' | 'user';
  text: string;
  timestamp: string;
  isAI?: boolean;
  status?: 'sent' | 'delivered' | 'read' | 'failed';
}

export interface Conversation {
  id: ID;
  leadId?: ID;
  leadName: string;
  companyName?: string;
  channel: MessageChannel;
  lastMessage: string;
  lastMessageAt: string;
  unread: number;
  priority: 'High' | 'Medium' | 'Low';
  leadScore?: number;
  avatarUrl?: string;
  messages: Message[];
  aiSummary?: string;
  aiIntent?: string;
  aiSentiment?: string;
  aiInterest?: string;
  aiObjections?: string[];
  aiRecommendedAction?: string;
}

// ─── Deal ─────────────────────────────────────────────────────────

export interface Deal {
  id: ID;
  leadId: ID;
  leadName: string;
  companyName: string;
  value: number;
  stage: LeadStage;
  lastContact: string;
  nextAction: string;
  ownerId?: string;
  ownerName?: string;
  score: number;
  createdAt: string;
  expectedClose?: string;
}

// ─── Task ─────────────────────────────────────────────────────────

export interface Task {
  id: ID;
  title: string;
  leadId?: ID;
  leadName?: string;
  companyName?: string;
  dueDate: string;
  priority: TaskPriority;
  status: TaskStatus;
  assignedTo?: string;
  campaignId?: ID;
  campaignName?: string;
  isAI: boolean;
  completed: boolean;
}

// ─── AI Agent ─────────────────────────────────────────────────────

export interface AIAgent {
  id: ID;
  name: string;
  type: string;
  description: string;
  capabilities: string[];
  tools: string[];
  status: AgentStatus;
  successRate: number;
  lastRun: string;
  tasksCompleted: number;
  enabled: boolean;
  icon: string;
}

// ─── Automation ──────────────────────────────────────────────────

export interface AutomationStep {
  id: ID;
  type: 'Trigger' | 'Condition' | 'AI Action' | 'Channel Action' | 'Wait' | 'Follow-up';
  label: string;
  detail?: string;
}

export interface Automation {
  id: ID;
  name: string;
  description: string;
  status: AutomationStatus;
  steps: AutomationStep[];
  triggered: number;
  successRate: number;
  lastRun?: string;
  createdAt: string;
}

export interface AutomationJob {
  id: ID;
  automationId: ID;
  automationName: string;
  leadName: string;
  companyName: string;
  currentStep: string;
  progress: number;
  startedAt: string;
  nextAction: string;
  status: 'Running' | 'Paused' | 'Completed' | 'Failed' | 'Waiting';
  logs: AutomationLogEntry[];
}

export interface AutomationLogEntry {
  id: ID;
  step: string;
  status: 'Complete' | 'Running' | 'Failed' | 'Waiting';
  timestamp: string;
  detail?: string;
}

// ─── Connected Account ────────────────────────────────────────────

export interface ConnectedAccount {
  id: ID;
  platform: string;
  accountName: string;
  status: ConnectionStatus;
  permissions: string[];
  lastSync?: string;
  icon: string;
  supportedActions: string[];
  unsupportedActions: string[];
}

// ─── Notification ─────────────────────────────────────────────────

export interface AppNotification {
  id: ID;
  type: 'hot_lead' | 'reply' | 'bounce' | 'campaign_complete' | 'integration' | 'content_approval' | 'post_published' | 'ai_task';
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
}

// ─── Analytics ────────────────────────────────────────────────────

export interface AnalyticsDataPoint {
  label: string;
  value: number;
  secondaryValue?: number;
}

export interface AnalyticsInsight {
  category: string;
  what: string;
  why: string;
  recommendation: string;
}

// ─── Approval ─────────────────────────────────────────────────────

export interface ApprovalItem {
  id: ID;
  type: 'Content' | 'Email' | 'Social Message' | 'WhatsApp' | 'Campaign' | 'AI Action';
  title: string;
  preview: string;
  recipient?: string;
  channel?: MessageChannel;
  aiReasoning?: string;
  risk: 'Low' | 'Medium' | 'High';
  status: ApprovalStatus;
  createdAt: string;
}

// ─── Audit Log ────────────────────────────────────────────────────

export interface AuditLogEntry {
  id: ID;
  actor: string;
  actorType: 'User' | 'AI Agent' | 'System';
  action: string;
  resource: string;
  channel?: MessageChannel;
  status: 'Success' | 'Failed' | 'Warning';
  timestamp: string;
}

// ─── Brand Kit ────────────────────────────────────────────────────

export interface BrandKit {
  brandName: string;
  logoUrl?: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  font: string;
  website?: string;
  industry: string;
  targetAudience: string;
  toneOfVoice: string;
  ctaStyle: string;
  businessDescription: string;
}
