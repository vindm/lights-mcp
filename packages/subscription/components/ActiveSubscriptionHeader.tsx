import React from 'react';
import { SubscriptionBadge } from './SubscriptionBadge';
import { SUBSCRIPTION_TYPE_TITLE } from '../constants/subscription-info';
import { SubscriberStatus, SubscriptionType } from '../types/Checkout';

export const ActiveSubscriptionHeader: React.FC<{
  status: SubscriberStatus;
  type: SubscriptionType;
}> = ({ status, type }) => {
  const title = SUBSCRIPTION_TYPE_TITLE[type];

  return (
    <>
      <h2 className='font-medium'>{title}</h2>

      <SubscriptionBadge status={status} />
    </>
  );
};
