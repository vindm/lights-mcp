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

  const placeholderMeasurements = useMemo(
    () =>
      model
        ? model.getAxisColumns(AxisAssignment.Y, ChartType.LINE).map((it) => it.propertyName)
        : ['key-1'],
    [model?.getAxisColumns, breakdown]
  );

  const placeholderData: Record<string, any>[] = useMemo(
    () => getPlaceholderData(count, breakdown, placeholderMeasurements),
    [placeholderMeasurements, count, breakdown]
  );
  const placeholderKeys = useMemo(
    () => Array.from(new Set(placeholderData.map((p) => p[breakdown]))),
    [placeholderData, breakdown]
  );

  return {
    measurements: placeholderMeasurements,
    data: placeholderData,
    keys: placeholderKeys
  };
};

const getPlaceholderData = (count: number, loadedBreakdown: Breakdown, measurements: string[]) => {
  return [
    new Date('01/04/2024'),
    new Date('01/05/2024'),
    new Date('01/06/2024'),
    new Date('01/07/2024'),
    new Date('01/08/2024')
  ].reduce(
    (acc, date, j) => {
      return [
        ...acc,
        ...new Array(count).fill('').map((_, i) => ({
          [loadedBreakdown]: 'placeholder' + i,
          dateStart: date,
          [measurements[0]]:
            (i || 1) * 0.1 + (j || 1) * 0.1 + (j % 2 ? 1 : -1) * (i % 2 ? -1 : 1) * 0.1
        }))
      ];
    },
    [] as Record<string, any>[]
  );
};
