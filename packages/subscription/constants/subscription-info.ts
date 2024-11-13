import { SubscriberStatus, SubscriptionType } from '../types/Checkout';

export const SUBSCRIPTION_BADGES: Record<
  SubscriberStatus,
  { color: 'callout' | 'primary' | 'neutral'; title: string }
> = {
  [SubscriberStatus.FREE]: { color: 'neutral', title: 'Active plan' },
  [SubscriberStatus.ACTIVE]: { color: 'primary', title: 'Active plan' },
  [SubscriberStatus.TRIALING]: { color: 'neutral', title: 'Free trial' },
  [SubscriberStatus.CANCELLED]: { color: 'callout', title: 'Cancelled' },
  [SubscriberStatus.UNKNOWN]: { color: 'callout', title: 'Something went wrong' }
};

export const SUBSCRIPTION_TYPE_TITLE = {
  [SubscriptionType.COMMUNITY]: 'Community',
  [SubscriptionType.PROFESSIONAL]: 'Professional',
  [SubscriptionType.AGENCY]: 'Agency Partner'
};

export const PROFESSIONAL_PRICE_SCALE: {
  percentage: number;
  value: number;
  price: number | string;
}[] = [
  { percentage: 0, value: 0, price: 49 },
  { percentage: 18, value: 50000, price: 49 },
  { percentage: 38, value: 250000, price: 249 },
  { percentage: 60, value: 500000, price: 499 },
  { percentage: 80, value: 1000000, price: 799 },
  { percentage: 100, value: Infinity, price: 'Custom price' }
];

export const REPORTS_LIMIT = 10;
