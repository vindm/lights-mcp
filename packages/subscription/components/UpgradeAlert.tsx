'use client';

import { useAnalytics } from '#/packages/analytics';
import { Alert } from '#/packages/ui';
import { ExclamationPhosphorIcon } from '#/packages/ui/src/icons/ExclamationPhosphorIcon';
import { NavButton } from '#/src/components/NavButton';
import { REPORTS_LIMIT } from '../constants/subscription-info';
import { useSubscription } from '../hooks/useSubscription';
import { SubscriberStatus } from '../types/Checkout';

export const UpgradeAlert: React.FC = () => {
  const analytics = useAnalytics();
  const { subscription } = useSubscription();

  return subscription && !subscription?.flags.contentItemsCreation ? (
    <Alert symbol={ExclamationPhosphorIcon}>
      <div className='w-full flex flex-col md:flex-row md:items-center gap-2'>
        <span className='leading-relaxed'>
          You've reached the {REPORTS_LIMIT} reports limit in free plan. Upgrade to create unlimited
          reports, get multi-account and multi-channel insights, AI breakdowns and priority support.
        </span>

        <NavButton
          to={'/settings/upgrade'}
          color={'primary'}
          weight={'solid'}
          size={'xs'}
          className={'w-fit h-fit my-0 md:mr-0 md:ml-auto'}
          data-testid={'start-free-trial'}
          onClick={() => {
            analytics.track(
              `upgrade.${subscription.status === SubscriberStatus.CANCELLED ? 'upgrade-now' : 'start-free-trial'}.homepage-warning`,
              {
                currentSubscription: subscription?.type
              }
            );
          }}
        >
          {subscription.status === SubscriberStatus.CANCELLED
            ? 'Upgrade now'
            : 'Start 30-day free trial'}
        </NavButton>
      </div>
    </Alert>
  ) : null;
};
