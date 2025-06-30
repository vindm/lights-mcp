import { useEffect, useState } from 'react';
import { useCheckoutMutation } from '../queries/useCheckoutMutation';
import { CheckoutResponse } from '../types/Checkout';

export const useCheckout = ({ enabled }: { enabled?: boolean }) => {
  const [checkoutResponse, setCheckoutResponse] = useState<CheckoutResponse>();
  const { mutate: checkoutMutate, isPending } = useCheckoutMutation({
    onSuccess: (checkout) => {
      setCheckoutResponse(checkout);
    }
  });

  useEffect(() => {
    if (enabled) {
      checkoutMutate();
    }
  }, [enabled]);

  const isLoadingCheckoutURL = checkoutResponse?.success === undefined || isPending;

  return { checkoutURL: checkoutResponse?.url, isLoadingCheckoutURL };
};
