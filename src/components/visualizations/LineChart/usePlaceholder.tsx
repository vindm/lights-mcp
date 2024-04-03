import { useMemo } from 'react';
import type { AdBreakdownModel, AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import type { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';

export const usePlaceholder = (props: {
  count: number;
  breakdown: Breakdown;
  yAxisColumns?: string[];
}) => {
  const { count, breakdown, yAxisColumns } = props;

  const placeholderMeasurements = useMemo<string[]>(
    () => yAxisColumns || ['key-1'],
    [yAxisColumns]
  );

  const placeholderData: Record<string, any>[] = useMemo(
    () => getPlaceholderData(count, breakdown, placeholderMeasurements),
    [count, breakdown, placeholderMeasurements]
  );

  console.log(breakdown);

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
          [loadedBreakdown]: `placeholder${i}`,
          dateStart: date,
          [measurements[0]]:
            (i || 1) * 0.1 + (j || 1) * 0.1 + (j % 2 ? 1 : -1) * (i % 2 ? -1 : 1) * 0.1
        }))
      ];
    },
    [] as Record<string, any>[]
  );
};
