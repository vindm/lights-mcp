'use client';

import { ArrowUpCircleIcon, CreditCardIcon } from '@heroicons/react/24/outline';
import { usePathname } from 'next/navigation';
import React from 'react';
import { Skeleton } from '#/packages/ui';
import MenuItem from '#/src/components/Page/MenuItem';
import { useSubscription } from '../hooks/useSubscription';

export const SubscriptionMenuItems = () => {
  const pathname = usePathname();
  const { subscription, isLoading } = useSubscription();

  if (isLoading && pathname !== '/settings/upgrade') {
    return <Skeleton active wFull height={'32px'} className='!my-0' />;
  }

  if (!subscription?.paid && !isLoading) {
    return (
      <MenuItem
        icon={ArrowUpCircleIcon}
        name={'Upgrade'}
        href={'/settings/upgrade'}
        data-testid={'upgrade-menu-item'}
      />
    );
  }

  if (subscription?.paid && subscription?.subscriptionOwnerIsMe) {
    return (
      <MenuItem
        icon={CreditCardIcon}
        name={'Subscription'}
        href={'/settings/subscription'}
        data-testid={'subscription-menu-item'}
      />
    );
  }

  return null;
};
