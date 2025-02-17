import { useMemo } from 'react';
import type { Breakdown } from '#/packages/model-field/types/Breakdown';
import { getLimitedVisualizationConfigColumns } from '#/src/hooks/AdBreakdownModel/visualization/columns/getVisualizationAxisColumns';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const usePlaceholder = (props: {
  count: number;
  breakdowns: Breakdown[];
  model: AdBreakdownModel;
}) => {
  const { count, breakdowns, model } = props;

  const placeholderKeys = useMemo(
    () =>
      model
        ? getLimitedVisualizationConfigColumns(
            model.modelData,
            AxisAssignment.Y,
            ChartType.GALLERY
          ).map((it) => it.propertyName)
        : ['key-1', 'key-2'],
    [model.modelData, breakdowns]
  );

  const placeholderData = useMemo(
    () =>
      getPlaceholderData(count, breakdowns, placeholderKeys, model.modelData.config.selectedRows),
    [count, breakdowns, placeholderKeys, model.modelData.config.selectedRows]
  );

  return {
    data: placeholderData,
    keys: placeholderKeys
  };
};

const getPlaceholderData = (
  count: number,
  breakdowns: Breakdown[],
  keys: string[],
  visualizedItems?: string[]
) => {
  if (!Number.isFinite(count)) {
    count = 10;
  }
  return new Array(count).fill('').map((_, i) => ({
    ...breakdowns.reduce(
      (acc, breakdown) => ({
        ...acc,
        [breakdown]: visualizedItems?.[i] || `placeholder-${breakdown}-${i}`
      }),
      {}
    ),
    ...keys.reduce(
      (acc, key, j) => ({
        ...acc,
        [key]: new Array(4 + (j % 3) * 2).fill(' ').join('-')
      }),
      {}
    )
  }));
};
