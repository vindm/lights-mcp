import { useEffect, useState } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { useCheckout } from './useCheckout';

export const useShyCheckout = ({ enabled }: { enabled?: boolean }) => {
  const { checkoutURL, isLoadingCheckoutURL } = useCheckout({ enabled });
  const [shyLoading, setShyLoading] = useState(false);
  const analytics = useAnalytics();

  useEffect(() => {
    if (shyLoading && checkoutURL) {
      window.open(checkoutURL, '_self');
      setShyLoading(false);
    }
  }, [checkoutURL, shyLoading]);

  const handleClick = () => {
    analytics.track('upgrade.settings.checkout');
    if (isLoadingCheckoutURL) {
      setShyLoading(true);
    } else if (checkoutURL) {
      window.open(checkoutURL, '_self');
    }
  };

  return { shyLoading, handleClick };
};
