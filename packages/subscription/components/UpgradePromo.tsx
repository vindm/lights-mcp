'use client';

import { useAnalytics } from '#/packages/analytics';
import { useContentItemsActionsContext } from '#/packages/content-item/components/ContentItemActionsProvider';
import { Button, Skeleton } from '#/packages/ui';
import { NavButton } from '#/src/components/NavButton';
import { useSubscription } from '../hooks/useSubscription';
import { PAYWALL_TYPE, SubscriberStatus, SubscriptionType } from '../types/Checkout';

export const UpgradePromo = () => {
  const analytics = useAnalytics();
  const { subscription, isLoading } = useSubscription();
  const { paywallTrigger } = useContentItemsActionsContext();

  if (isLoading) {
    return (
      <div className={'flex flex-col gap-1.5 text-xs px-4 pb-4 pt-0 relative'}>
        <Skeleton active width={'70%'} height={'18px'} />
        <Skeleton active wFull height={'48px'} />
        <Skeleton active width={'50%'} height={'24px'} />
      </div>
    );
  }

  if (subscription?.paid) {
    return null;
  }

  return (
    <div className={'flex flex-col gap-1 text-xs px-4 pb-4 pt-0 relative'}>
      <div className={'sticky z-50 top-0 overflow-y-visible h-1'}>
        <div
          className={
            'h-4 w-full bg-gradient-to-t from-transparent via-secondary-100 to-secondary-100 via-75%'
          }
        />
      </div>
      <b>Upgrade to Professional</b>
      <span>
        Get unlimited reports, multi-account insights, AI breakdowns, and priority support
        {subscription?.status === SubscriberStatus.CANCELLED ? '.' : ', free for 30 days.'}
      </span>
      <Button
        color={'primary'}
        weight={'solid'}
        size={'xs'}
        className={'w-fit mt-2'}
        data-testid={'upgrade-learn-more'}
        onClick={() => {
          paywallTrigger(PAYWALL_TYPE.GENERAL);
          analytics.track('upgrade.learn-more.sidebar-promo', {
            currentSubscription: subscription?.type
          });
        }}
      >
        {subscription?.status === SubscriberStatus.CANCELLED ? 'Upgrade now' : 'Start free trial'}
      </Button>
    </div>
  );
};
