'use client';

import { ExclamationCircleIcon } from '@heroicons/react/24/outline';
import { useAnalytics } from '#/packages/analytics';
import { Alert } from '#/packages/ui';
import { NavButton } from '#/src/components/NavButton';
import { REPORTS_LIMIT } from '../constants/subscription-info';
import { useSubscription } from '../hooks/useSubscription';

export const UpgradeAlert: React.FC = () => {
  const analytics = useAnalytics();
  const { subscription } = useSubscription();

  return subscription && !subscription?.flags.contentItemsCreation ? (
    <Alert symbol={ExclamationCircleIcon}>
      <div className='w-full flex flex-col md:flex-row md:items-center gap-2'>
        <span className='leading-relaxed'>
          You've reached the {REPORTS_LIMIT} reports limit in Superads Community plan. Upgrade to
          create unlimited reports and unlock additional features for your workspace.
        </span>

        <NavButton
          to={'/settings/upgrade'}
          color={'secondary'}
          weight={'solid'}
          size={'xs'}
          className={'w-fit h-fit my-0 md:mr-0 md:ml-auto'}
          data-testid={'upgrade-explore-plans'}
          onClick={() => {
            analytics.track('upgrade.explore-plans.homepage-warning', {
              currentSubscription: subscription?.type
            });
          }}
        >
          Explore plans
        </NavButton>
      </div>
    </Alert>
  ) : null;
};
