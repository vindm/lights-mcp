import { useEffect, useState } from 'react';
import { useCheckoutMutation } from '../queries/useCheckoutMutation';

export const useCheckout = () => {
  const [checkoutURL, setCheckoutURL] = useState<string>();
  const { mutate: checkoutMutate, isPending } = useCheckoutMutation({
    onSuccess: (checkout) => {
      setCheckoutURL(checkout?.url);
    }
  });

  useEffect(() => {
    checkoutMutate();
  }, []);

  const isLoadingCheckoutURL = !checkoutURL || isPending;

  return { checkoutURL, isLoadingCheckoutURL };
};
