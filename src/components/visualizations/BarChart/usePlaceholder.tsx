import { useMemo } from 'react';
import type { Breakdown } from '#/src/types/Breakdown';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const usePlaceholder = (props: {
  count: number;
  breakdown: Breakdown;
  model: AdBreakdownModel;
}) => {
  const { count, breakdown, model } = props;

  const placeholderKeys = useMemo(
    () =>
      model
        ? model.getAxisColumns(AxisAssignment.Y, ChartType.BAR).map((it) => it.propertyName)
        : ['key-1', 'key-2'],
    [model?.getAxisColumns, breakdown]
  );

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
  return new Array(count).fill('').map((_, i) => ({
    [breakdown]: 'placeholder' + i,
    ...keys.reduce((acc, key, j) => {
      console.log(i, j, (count * (i + j + 1)) / (j % 2 ? 2 : 1) / (i % 2 ? 2 : 3) - (i + j) + 1);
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
