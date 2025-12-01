export type CheckoutRequest = {
  successUrl: string;
  cancelUrl: string;
  workspaceUuid: string;
};

export type CheckoutResponse = {
  url: string;
  success: boolean;
};

export enum SubscriberStatus {
  FREE = 'FREE',
  TRIALING = 'TRIALING',
  PAST_DUE = 'PAST_DUE',
  ACTIVE = 'ACTIVE',
  CANCELLED = 'CANCELLED',
  UNKNOWN = 'UNKNOWN'
}

export enum SubscriptionType {
  COMMUNITY = 'COMMUNITY',
  PROFESSIONAL = 'PROFESSIONAL',
  AGENCY = 'AGENCY'
}

export interface Flags {
  contentItemReportsLeft: number;
  aiDimension: boolean;
  multiAccount: boolean;
  contentItemsCreation: boolean;
}

export type Subscriber = {
  id: string;
  workspaceUuid: string;
  status: SubscriberStatus;
  type: SubscriptionType;
  flags: Flags;
  invoiceDateStart: string;
  invoiceDateEnd: string;
  currentAdsSpent: number;
  cancelAtPeriodEnd?: boolean;
  subscriptionOwnerId: string;
  stripeCustomerId: string;
  stripeSubscriptionId: string;
};

export enum PAYWALL_TYPE {
  GENERAL = 'general',
  CONTENT_ITEMS_LIMIT = 'content-items-limit',
  MULTI_ACCOUNT = 'multi-account',
  AI_DIMENSION = 'ai-dimension',
  PDF = 'pdf',
  CSV = 'csv',
  XLSX = 'xlsx',
  COMPARE = 'compare',
  TWO_MONTHS_LIMIT = 'two-months-limit',
  MULTIPLE_DIMENSIONS = 'multiple-dimensions',
  AI_BREAKDOWN_SUGGESTIONS = 'ai-breakdown-suggestions',
  INITIAL_AFTER_AD_ACCOUNT_SYNC = 'initial-after-ad-account-sync',
  CATEGORIZATION_REPORT = 'categorization-report',
  ADDITIONAL_WORKSPACE = 'additional-workspace'
}
