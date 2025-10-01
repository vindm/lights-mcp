import { useEffect } from 'react';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { initChurnkeyFailedPayment } from './initChurnkeyFailedPayment';

export const useChurnkeyFailedPayment = () => {
  const { subscription, isLoading } = useSubscription();

  useEffect(() => {
    if (subscription?.stripeCustomerId && !isLoading) {
      initChurnkeyFailedPayment(subscription?.stripeCustomerId);
    }
  }, [subscription?.stripeCustomerId, isLoading]);
};
