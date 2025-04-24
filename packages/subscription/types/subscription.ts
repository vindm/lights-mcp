import { Subscriber } from './Checkout';

export type Subscription =
  | (Subscriber & {
      paid: boolean;
      subscriptionCost: string | number;
      subscriptionCostLimit: number | undefined;
      subscriptionOwnerIsMe: boolean | undefined;
      limits: {
        reports: number;
        daysInDateRange: number;
      };
    })
  | undefined;
