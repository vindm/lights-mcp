import { ArrowUpOnSquareIcon } from '@heroicons/react/24/outline';
import { CubeIcon } from '#/packages/ui/src/icons/CubeIcon';
import { ReportIcon } from '#/packages/ui/src/icons/ReportIcon';
import { SignalIcon } from '#/packages/ui/src/icons/SignalIcon';
import { PAYWALL_TYPE, SubscriberStatus, SubscriptionType } from '../types/Checkout';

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
  [SubscriptionType.COMMUNITY]: 'Free',
  [SubscriptionType.PROFESSIONAL]: 'Professional',
  [SubscriptionType.AGENCY]: 'Agency Partner'
};

export const PROFESSIONAL_PRICE_SCALE: {
  percentage: number;
  value: number;
  price: number | string | React.ReactNode;
}[] = [
  { percentage: 0, value: 0, price: 49 },
  { percentage: 8, value: 25000, price: 49 },
  { percentage: 20, value: 100000, price: 99 },
  { percentage: 31, value: 150000, price: 149 },
  { percentage: 43, value: 200000, price: 199 },
  { percentage: 56, value: 250000, price: 249 },
  { percentage: 68, value: 350000, price: 349 },
  { percentage: 80, value: 500000, price: 499 },
  { percentage: 92, value: 1000000, price: 799 },
  {
    percentage: 100,
    value: 1000000000000,
    price: (
      <span
        className='cursor-pointer font-medium hover:text-gray-600 transition-colors after:w-full after:h-full after:block after:absolute relative after:top-0 after:bg-[linear-gradient(currentColor,currentColor)] after:opacity-40 after:bg-[length:100%_1.3px] after:bg-bottom after:bg-no-repeat after:transition-[background] after:duration-300 hover:after:bg-[length:0%_1.3px] group-hover:after:bg-[length:0%_1.3px]'
        onClick={() => {
          Intercom(
            `showNewMessage`,
            `Hi! I'd like to talk about a subscription with a monthly ad spend higher than $1M.`
          );
        }}
      >
        Contact Us
      </span>
    )
  }
];

export const BREAKDOWN_LIMIT = 1;
export const TRIAL_DAYS = 14;

export const PAYWALL_DATA = (daysInDateRangeLimit: number) =>
  ({
    [PAYWALL_TYPE.TWO_MONTHS_LIMIT]: {
      subtitle: `Upgrade to view data beyond ${daysInDateRangeLimit} days and unlock all Superads premium features to enhance your creative and marketing performance.`
    },
    [PAYWALL_TYPE.MULTIPLE_DIMENSIONS]: {
      subtitle:
        'Upgrade to utilize secondary dimensions in your reports and unlock all Superads premium features to enhance your creative and marketing performance.'
    },
    [PAYWALL_TYPE.ADDITIONAL_WORKSPACE]: {
      subtitle:
        'Upgrade to create multiple workspaces and unlock all Superads premium features to enhance your creative and marketing performance.'
    }
  }) as Record<PAYWALL_TYPE, { subtitle: string }>;

export const limitsData = {
  current: {
    reports: 1,
    daysInDateRange: 30
  }
};

export const BOOK_A_DEMO_LOWEST_ADSPENT = 25000;
export const WHITE_LABEL_LOWEST_ADSPENT = 250000;

export const PRO_PLAN_FEATURES_FOR_MODAL = [
  {
    icon: ReportIcon,
    text: (
      <>
        Create and access <b>unlimited reports and boards</b>
      </>
    )
  },
  {
    icon: CubeIcon,
    text: (
      <>
        Get access to <b>AI-analyzed dimensions</b> like value propositions, emotional triggers,
        hooks, and creative approaches
      </>
    )
  },
  {
    icon: SignalIcon,
    text: (
      <>
        Gain a complete view of your marketing performance with{' '}
        <b>multi-channel and multi-account analysis</b>, all in one place
      </>
    )
  },
  {
    icon: ArrowUpOnSquareIcon,
    text: (
      <>
        Export results as <b>PDF</b>, <b>CSV</b> or <b>XLS</b>
      </>
    )
  }
];
