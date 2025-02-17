import { useMemo } from 'react';
import type { Breakdown } from '#/packages/model-field/types/Breakdown';

export const usePlaceholder = (props: {
  count: number;
  xKeys: Breakdown[];
  yAxisColumns?: string[];
}) => {
  const { count, xKeys, yAxisColumns } = props;

  const placeholderKeys = useMemo(() => yAxisColumns || ['key-1', 'key-2'], [yAxisColumns]);

  const placeholderData = useMemo(
    () => getPlaceholderData(count, xKeys, placeholderKeys),
    [count, xKeys, placeholderKeys]
  );

  return {
    data: placeholderData,
    keys: placeholderKeys
  };
};

const getPlaceholderData = (count: number, xKeys: Breakdown[], keys: string[]) => {
  if (!Number.isFinite(count)) {
    count = 10;
  }
  return new Array(count)
    .fill('')
    .map((_, i) =>
      xKeys.map((xKey) => ({
        [xKey]: 'placeholder' + i + xKey,
        ...keys.reduce((acc, key, j) => {
          return {
            ...acc,
            [key]: Math.max(
              (count * (i + j + 1)) / (j % 2 ? 2 : 1) / (i % 2 ? 2 : 3) - (i + j) + 1,
              0.1
            )
          };
        }, {})
      }))
    )
    .flat();
};
