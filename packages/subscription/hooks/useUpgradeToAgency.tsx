import { useCallback } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { useSubscription } from './useSubscription';

export const useUpgradeToAgency = () => {
  const analytics = useAnalytics();
  const { subscription } = useSubscription();

  const upgradeToAgency = useCallback(() => {
    analytics.track('upgrade.agency-partner.open', {
      currentSubscription: subscription?.type
    });
    Intercom(`showNewMessage`, `Hi! I'd like to upgrade my subscription to Agency partner.`);
    Intercom('onHide', function () {
      analytics.track('upgrade.agency-partner.hidden', {
        currentSubscription: subscription?.type
      });
    });
  }, [analytics, subscription?.type]);

  return { upgradeToAgency };
};
