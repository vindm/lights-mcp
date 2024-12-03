import { useCallback, useState } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { useSubscription } from './useSubscription';

export const useUpgradeToAgency = () => {
  const [openModal, setOpenModal] = useState(false);
  const analytics = useAnalytics();
  const { subscription } = useSubscription();

  const upgradeToAgency = useCallback(() => {
    try {
      analytics.track('upgrade.agency-partner.open', {
        currentSubscription: subscription?.type
      });
      Intercom(`showNewMessage`, `Hi! I'd like to upgrade my subscription to Agency partner.`);
      Intercom('onHide', function () {
        analytics.track('upgrade.agency-partner.hidden', {
          currentSubscription: subscription?.type
        });
      });
    } catch (error) {
      setOpenModal(true);
    }
  }, [analytics, subscription?.type]);

  return { upgradeToAgency, setOpenModal, openModal };
};
