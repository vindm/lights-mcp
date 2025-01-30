import { useEffect, useState } from 'react';
import { useCheckout } from './useCheckout';

export const useShyCheckout = () => {
  const { checkoutURL, isLoadingCheckoutURL } = useCheckout();
  const [shyLoading, setShyLoading] = useState(false);

  useEffect(() => {
    if (shyLoading && checkoutURL) {
      window.open(checkoutURL, '_self');
      setShyLoading(false);
    }
  }, [checkoutURL, shyLoading]);

  const handleClick = () => {
    if (isLoadingCheckoutURL) {
      setShyLoading(true);
    } else if (checkoutURL) {
      window.open(checkoutURL, '_self');
    }
  };

  return { shyLoading, handleClick };
};
