import { useMemo } from 'react';
import type { Breakdown } from '#/packages/model-field/types/Breakdown';
import { buildDataAxisKey } from '#/src/components/visualizations/utils';

export const usePlaceholder = (props: {
  count: number;
  breakdowns: Breakdown[];
  yAxisColumns?: string[];
}) => {
  const { count, breakdowns, yAxisColumns } = props;

  const placeholderMeasurements = useMemo<string[]>(
    () => yAxisColumns || ['key-1'],
    [yAxisColumns]
  );

  const placeholderData: Record<string, any>[] = useMemo(
    () => getPlaceholderData(count, breakdowns, placeholderMeasurements),
    [count, breakdowns, placeholderMeasurements]
  );

  const placeholderKeys = useMemo(
    () => Array.from(new Set(placeholderData.map((p) => buildDataAxisKey(p, breakdowns)))),
    [placeholderData, breakdowns]
  );

  return {
    measurements: placeholderMeasurements,
    data: placeholderData,
    keys: placeholderKeys
  };
};

const getPlaceholderData = (
  count: number,
  loadedBreakdowns: Breakdown[],
  measurements: string[]
) => {
  return [
    new Date('01/04/2024'),
    new Date('01/05/2024'),
    new Date('01/06/2024'),
    new Date('01/07/2024')
  ].reduce(
    (acc, date, j, dates) => {
      const v = 0.1;

      return [
        ...acc,
        ...new Array(Math.min(count, 8)).fill('').map((_, i, datums) => ({
          ...loadedBreakdowns.reduce(
            (acc, loadedBreakdown) => ({
              ...acc,
              [loadedBreakdown]: `placeholder_${loadedBreakdown}_${i}`
            }),
            {}
          ),
          dateStart: date,
          [measurements[0]]:
            (j === 0
              ? 0
              : j === dates.length - 1
                ? datums.length + 1
                : i + j + (j % 2 ? 0.5 : -i * 1.2)) * v
        }))
      ];
    },
    [] as Record<string, any>[]
  );
};
