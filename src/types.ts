export type PlatformName = 'Meta (FB/IG)' | 'Google Ads' | 'TikTok' | 'LinkedIn' | 'Snapchat';

export interface Lead {
  id: string;
  customerName: string;
  email?: string;
  phone: string;
  platform: PlatformName;
  assignedSalesId?: string | null;
  assignedSalesName?: string | null;
  status: string;
  dateAdded?: string;
  remark?: string;
  campaignName?: string;
  campaignId?: string;
  adSet?: string;
  adSetId?: string;
}

export interface DailySpendLog {
  id: string;
  date: string;
  platform: PlatformName;
  campaignName?: string;
  campaignId?: string;
  spendAmount: number;
  clicks: number;
  cpc: number;
  results?: number;
}

export interface SalesRep {
  id: string;
  name: string;
  email: string;
  phone?: string;
  password?: string;
  role?: 'admin' | 'sales_executive';
  status?: 'Active' | 'Inactive';
}

export interface Campaign {
  id: string;
  name: string;
  platform: PlatformName;
  metaCampaignId?: string;
  status: 'ACTIVE' | 'PAUSED';
}

export interface AdSet {
  id: string;
  campaignId: string;
  name: string;
  metaAdSetId?: string;
  status: 'ACTIVE' | 'PAUSED';
}

export interface CampaignTarget {
  id: string;
  campaignName: string;
  targetLeads: number;
  maxDailySpend?: number;
  platform?: PlatformName;
  targetBudget?: number;
}

export interface PlatformReport {
  platform: PlatformName;
  totalLeads: number;
  totalSpend: number;
  totalClicks?: number;
  targetBudget?: number;
  avgCPC?: number;
  costPerLead?: number;
  balanceToSpend?: number;
  budgetSpentPercent?: number;
}