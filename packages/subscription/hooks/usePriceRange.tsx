import { useEffect, useState } from 'react';
import { useLastMonthSpend } from './useLastMonthSpend';
import { getScaledValue, getValueFromPercentage } from '../utils/getScaledValue';

export const usePriceRange = () => {
  const { sum, isLoading } = useLastMonthSpend();
  const scaledSum = getScaledValue(sum);
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (scaledSum.percentage) {
      setValue(scaledSum.percentage);
    }
  }, [scaledSum.percentage]);

  const rangeData = getValueFromPercentage(value);
  const adSpend = rangeData.adSpend;
  const monthlyAdSpend = Math.round(adSpend / 10000) * 10000;

  return {
    value,
    setValue,
    price: rangeData.price,
    monthlyAdSpend: monthlyAdSpend >= 1000000 ? 'More than $1M' : monthlyAdSpend,
    isLoading,
    sum,
    scaledSum: scaledSum.percentage
  };
};
