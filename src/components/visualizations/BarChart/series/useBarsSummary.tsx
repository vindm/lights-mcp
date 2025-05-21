import { useCallback, useMemo } from 'react';
import { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import { BarGroupSummary } from '#/src/components/visualizations/BarChart/series/types';
import { buildDataAxisKey } from '#/src/components/visualizations/utils';

export const useBarsSummary = (props: {
  data: AdBreakdownResult['result'];
  xKeys: string[];
  keyGroups: string[][];
  keys?: string[];
}) => {
  const { data, keys, xKeys, keyGroups } = props;

  const store = useMemo(() => {
    const totals: Record<string, number> = {};
    const totalsByGroup: Record<string, number[]> = {};
    const averages: Record<string, number> = {};

    data.forEach((d) => {
      keys?.forEach((key) => {
        totals[key] = (totals[key] || 0) + d[key];
        averages[key] = totals[key] / data.length;
      });
      totalsByGroup[buildDataAxisKey(d, xKeys)] = keyGroups.map((group) =>
        group.reduce((acc, key) => acc + d[key], 0)
      );
    });

    return {
      totals,
      totalsByGroup,
      averages
    };
  }, [data, keys, keyGroups, xKeys]);

  const getSummary = useCallback(
    (datum: AdBreakdownResult['result'][number]): BarGroupSummary => ({
      totals: (keys || []).reduce<Record<string, number>>(
        (acc, key) => ({ ...acc, [key]: store.totals[key] ? datum[key] / store.totals[key] : 0 }),
        {}
      ),
      totalsByGroup: (keys || []).reduce<Record<string, number>>((acc, key) => {
        const groupIndex = keyGroups.findIndex((group) => group.includes(key));
        return {
          ...acc,
          [key]: store.totalsByGroup[buildDataAxisKey(datum, xKeys)]?.[groupIndex]
            ? datum[key] / store.totalsByGroup[buildDataAxisKey(datum, xKeys)][groupIndex]
            : 0
        };
      }, {}),
      averages: (keys || []).reduce<Record<string, number>>((acc, key) => {
        return {
          ...acc,
          [key]:
            store.averages[key] && datum[key]
              ? (datum[key] - store.averages[key]) / store.averages[key]
              : 0
        };
      }, {})
    }),
    [store, xKeys, keys, keyGroups]
  );

  return {
    getSummary
  };
};
