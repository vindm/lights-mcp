import { useMemo } from 'react';
import type { Breakdown } from '#/packages/model-field/types/Breakdown';

export const usePlaceholder = (props: {
  count: number;
  breakdown: Breakdown;
  yAxisColumns?: string[];
}) => {
  const { count, breakdown, yAxisColumns } = props;

  const placeholderKeys = useMemo(() => yAxisColumns || ['key-1', 'key-2'], [yAxisColumns]);

  const placeholderData = useMemo(
    () => getPlaceholderData(count, breakdown, placeholderKeys),
    [count, breakdown, placeholderKeys]
  );

  return {
    data: placeholderData,
    keys: placeholderKeys
  };
};

const getPlaceholderData = (count: number, breakdown: Breakdown, keys: string[]) => {
  if (!Number.isFinite(count)) {
    count = 10;
  }
  return new Array(count).fill('').map((_, i) => ({
    [breakdown]: 'placeholder' + i,
    ...keys.reduce((acc, key, j) => {
      return {
        ...acc,
        [key]: Math.max(
          (count * (i + j + 1)) / (j % 2 ? 2 : 1) / (i % 2 ? 2 : 3) - (i + j) + 1,
          0.1
        )
      };
    }, {})
  }));
};
