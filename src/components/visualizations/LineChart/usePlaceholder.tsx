import { useMemo } from 'react';
import type { Breakdown } from '#/src/types/Breakdown';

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

  console.log(placeholderMeasurements);

  const placeholderData: Record<string, any>[] = useMemo(
    () => getPlaceholderData(count, breakdown, placeholderMeasurements),
    [count, breakdown, placeholderMeasurements]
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
    new Date('01/07/2024')
  ].reduce(
    (acc, date, j, dates) => {
      const v = 0.1;

      return [
        ...acc,
        ...new Array(Math.min(count, 8)).fill('').map((_, i, datums) => ({
          [loadedBreakdown]: `placeholder${i}`,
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
