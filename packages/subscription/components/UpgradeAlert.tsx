'use client';

import { useAnalytics } from '#/packages/analytics';
import { useContentItemsActionsContext } from '#/packages/content-item/components/ContentItemActionsProvider';
import { Alert, Button } from '#/packages/ui';
import { ExclamationPhosphorIcon } from '#/packages/ui/src/icons/ExclamationPhosphorIcon';
import { TRIAL_DAYS } from '../constants/subscription-info';
import { useSubscription } from '../hooks/useSubscription';
import { PAYWALL_TYPE, SubscriberStatus } from '../types/Checkout';

export const UpgradeAlert: React.FC = () => {
  const analytics = useAnalytics();
  const { subscription } = useSubscription();
  const { paywallTrigger } = useContentItemsActionsContext();

  return subscription && !subscription?.flags.contentItemsCreation ? (
    <Alert symbol={ExclamationPhosphorIcon}>
      <div className='w-full flex flex-col md:flex-row md:items-center gap-2'>
        <span className='leading-relaxed'>
          You've reached the {subscription?.limits.reports} reports limit in free plan. Upgrade to
          create unlimited reports, get multi-account and multi-channel insights, AI breakdowns and
          priority support.
        </span>

        <Button
          color={'primary'}
          weight={'solid'}
          size={'xs'}
          className={'w-fit h-fit my-0 md:mr-0 md:ml-auto'}
          data-testid={'start-free-trial'}
          onClick={() => {
            paywallTrigger(PAYWALL_TYPE.GENERAL);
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
            : `Start ${TRIAL_DAYS}-day free trial`}
        </Button>
      </div>
    </Alert>
  ) : null;
};
