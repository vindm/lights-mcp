import { useCallback, useMemo } from 'react';
import { BarGroupSummary } from '#/src/components/visualizations/BarChart/series/types';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';

export const useBarsSummary = (props: {
  data: AdBreakdownResult['result'];
  keys: string[];
  xKey: string;
}) => {
  const { data, keys, xKey } = props;

  const totals = useMemo(
    () =>
      data.reduce<Record<string, number>>((acc, d) => {
        keys.forEach((key) => {
          acc[key] = (acc[key] || 0) + d[key];
        });

        return acc;
      }, {}),
    [data, keys]
  );
  const totalsByXKey = useMemo(
    () =>
      data.reduce<Record<string, number>>((acc, d) => {
        keys.forEach((key) => {
          acc[xKey] = (acc[xKey] || 0) + d[key];
        });

        return acc;
      }, {}),
    [data, keys, xKey]
  );

  const averages = useMemo<Record<string, number>>(
    () =>
      keys.reduce<Record<string, number>>(
        (acc, key) => ({
          ...acc,
          [key]: totals[key] / data.length
        }),
        {} as Record<string, number>
      ),
    [keys, totals, data.length]
  );

  const getSummary = useCallback(
    (datum: AdBreakdownResult['result'][number]): BarGroupSummary => ({
      totals: keys.reduce<Record<string, number>>(
        (acc, key) => ({ ...acc, [key]: totals[key] ? datum[key] / totals[key] : 0 }),
        {}
      ),
      totalsBySeries: keys.reduce<Record<string, number>>(
        (acc, key) => ({
          ...acc,
          [key]: totalsByXKey[xKey] ? datum[key] / totalsByXKey[xKey] : 0
        }),
        {}
      ),
      averages: keys.reduce<Record<string, number>>((acc, key) => {
        return {
          ...acc,
          [key]: averages[key] && datum[key] ? (datum[key] - averages[key]) / averages[key] : 0
        };
      }, {})
    }),
    [averages, totals, totalsByXKey]
  );

  return {
    getSummary
  };
};
