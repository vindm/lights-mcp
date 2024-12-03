import { useEffect, useState } from 'react';
import { useSubscription } from './useSubscription';
import { getScaledValue, getValueFromPercentage } from '../utils/getScaledValue';

export const usePriceRange = () => {
  const { subscription, isLoading } = useSubscription();
  const sum = subscription?.currentAdsSpent;
  const scaledSum = getScaledValue(sum || 0);
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (scaledSum.percentage) {
      setValue(scaledSum.percentage);
    }
  }, [scaledSum.percentage]);

  const rangeData = getValueFromPercentage(value);
  const monthlyAdSpend = rangeData.adSpend;

  return {
    value,
    setValue,
    price: rangeData.price,
    monthlyAdSpend: monthlyAdSpend >= 3500000 ? 'More than $3.5M' : monthlyAdSpend,
    isLoading,
    sum,
    scaledSum: scaledSum.percentage
  };
};
